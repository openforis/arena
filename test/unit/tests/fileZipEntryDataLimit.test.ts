import JSZip from 'jszip'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

import FileZip from '@server/utils/file/fileZip'

const centralDirectoryHeaderSignature = 0x02014b50
const entrySize = 10 * 1024 * 1024

const writeZip = async (content: Buffer, forgedSize: number | null = null): Promise<string> => {
  const zip = new JSZip()
  zip.file('entry.bin', content)
  const data = await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' })
  if (forgedSize !== null) {
    // uncompressed size field of the (only) central directory header
    const headerOffset = data.lastIndexOf(Buffer.from([0x50, 0x4b, 0x01, 0x02]))
    expect(data.readUInt32LE(headerOffset)).toBe(centralDirectoryHeaderSignature)
    data.writeUInt32LE(forgedSize, headerOffset + 24)
  }
  const filePath = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'fileZip-')), 'test.zip')
  fs.writeFileSync(filePath, data)
  return filePath
}

const readEntry = async (filePath: string): Promise<Buffer | null> => {
  const fileZip = new FileZip(filePath)
  await fileZip.init()
  try {
    return fileZip.getEntryData('entry.bin')
  } finally {
    fileZip.close()
  }
}

describe('FileZip.getEntryData', () => {
  it('reads a deflated entry', async () => {
    const content = Buffer.alloc(entrySize, 'a')
    const data = await readEntry(await writeZip(content))
    expect(data?.equals(content)).toBe(true)
  })

  it('stops inflating at the declared size when the header is forged', async () => {
    const filePath = await writeZip(Buffer.alloc(entrySize), 1024)
    // zlib refuses to produce more than the declared size, instead of inflating everything and then checking the size
    await expect(readEntry(filePath)).rejects.toThrow(/larger than 1024 bytes/)
  })

  it('returns null for a missing entry', async () => {
    const fileZip = new FileZip(await writeZip(Buffer.from('x')))
    await fileZip.init()
    expect(fileZip.getEntryData('missing')).toBeNull()
    fileZip.close()
  })
})
