import fs from 'node:fs'
import type { Readable } from 'node:stream'
import zlib from 'node:zlib'
import StreamZip from 'node-stream-zip'

import * as Log from '@server/log/log'
import * as FileUtils from '@server/utils/file/fileUtils'

const hiddenFilePaths = ['__MACOSX']

// entries read whole into memory: bigger ones (e.g. a zip bomb) are refused
const maxEntryDataSize = 500 * 1024 * 1024
const localFileHeaderSize = 30
const compressionMethods = { stored: 0, deflated: 8 }

/**
 * Reads the data of a zip entry like node-stream-zip entryDataSync, but inflating at most the declared size:
 * entryDataSync checks the size only after inflating everything, so a forged header can exhaust the memory.
 */
const readEntryDataSync = (file: string, entry: StreamZip.ZipEntry): Buffer => {
  const { name, offset, size, compressedSize, method, crc } = entry
  if (size > maxEntryDataSize || compressedSize > maxEntryDataSize) {
    throw new Error(`Zip entry ${name} is too big`)
  }
  if (entry.encrypted) throw new Error(`Zip entry ${name} is encrypted`)
  if (method !== compressionMethods.stored && method !== compressionMethods.deflated) {
    throw new Error(`Zip entry ${name} has an unsupported compression method: ${method}`)
  }
  const fd = fs.openSync(file, 'r')
  try {
    const header = Buffer.alloc(localFileHeaderSize)
    fs.readSync(fd, header, 0, localFileHeaderSize, offset)
    // the local header has its own file name and extra field lengths
    const dataOffset = offset + localFileHeaderSize + header.readUInt16LE(26) + header.readUInt16LE(28)
    const compressedData = Buffer.alloc(compressedSize)
    fs.readSync(fd, compressedData, 0, compressedSize, dataOffset)
    const data =
      method === compressionMethods.stored
        ? compressedData
        : zlib.inflateRawSync(compressedData, { maxOutputLength: Math.max(size, 1) })
    if (data.length !== size || zlib.crc32(data) !== crc) throw new Error(`Zip entry ${name} is corrupted`)
    return data
  } finally {
    fs.closeSync(fd)
  }
}

type EntryNamesParams = {
  // entries in this folder (path prefix removed from the names)
  path?: string
  excludeHiddenFiles?: boolean
  excludeDirectories?: boolean
  onlyFirstLevel?: boolean
}

export default class FileZip {
  readonly file: string
  private streamZip: StreamZip | null
  private readonly logger: Log.Logger

  constructor(file: string) {
    this.file = file
    this.streamZip = null // To be initialized in init method
    this.logger = Log.getLogger('FileZip')
  }

  async init(): Promise<void> {
    return new Promise<void>((resolve, reject) => {
      const streamZip = new StreamZip({
        file: this.file,
        storeEntries: true,
      })

      streamZip.on('ready', () => {
        resolve()
      })

      // Handle errors
      streamZip.on('error', (err) => {
        this.logger.error(`Error initializing stream: ${err}`)
        reject(err)
      })

      this.streamZip = streamZip
    })
  }

  extract(path: string): Promise<number | undefined> {
    return new Promise((resolve, reject) =>
      this.streamZip.extract(null, path, (err, count) => {
        return err ? reject(err) : resolve(count)
      })
    )
  }

  hasEntry(entryName: string): boolean {
    return Boolean(this.streamZip.entry(entryName))
  }

  getEntryData(entryName: string): Buffer | null {
    const entry = this.streamZip.entry(entryName)
    return entry ? readEntryDataSync(this.file, entry) : null
  }

  getEntryAsText(entryName: string): string | null {
    const data = this.getEntryData(entryName)
    return data ? data.toString('utf8') : null
  }

  async getEntryStream(entryName: string): Promise<Readable | null> {
    return this.hasEntry(entryName)
      ? new Promise<Readable>((resolve, reject) =>
          // node-stream-zip declares NodeJS.ReadableStream, but returns a Readable
          this.streamZip.stream(entryName, (err, stm) => (err ? reject(err) : resolve(stm as Readable)))
        )
      : null
  }

  getEntryNames({
    path = '',
    excludeHiddenFiles = true,
    excludeDirectories = true,
    onlyFirstLevel = true,
  }: EntryNamesParams = {}): string[] {
    const names: string[] = []
    for (const { name, isDirectory } of Object.values(this.streamZip.entries())) {
      const excluded =
        (excludeDirectories && isDirectory) ||
        (excludeHiddenFiles && hiddenFilePaths.some((hiddenFilePath) => name.startsWith(hiddenFilePath)))
      if (excluded) continue
      if (path) {
        if (name.startsWith(path)) {
          names.push(name.slice(path.length))
        }
      } else if (!onlyFirstLevel || name.split('/').length === 1) {
        names.push(name)
      }
    }
    return names
  }

  close(): void {
    this.streamZip?.close()
  }
}

export const extractZip = async (src: string, extractedPath: string): Promise<void> => {
  // clean and create the destination folder
  await FileUtils.rmdir(extractedPath)
  await FileUtils.mkdir(extractedPath)

  let fileZip: FileZip | null = null
  try {
    fileZip = new FileZip(src)
    await fileZip.init()
    await fileZip.extract(extractedPath)
  } finally {
    fileZip?.close()
  }
}
