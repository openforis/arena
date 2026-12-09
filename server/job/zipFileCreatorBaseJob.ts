import { ZipArchive } from 'archiver'

import type { ArenaJobContext } from '@openforis/arena-core'

import * as ProcessUtils from '@core/processUtils'
import Job from '@server/job/job'
import * as FileUtils from '@server/utils/file/fileUtils'

export interface ZipFileCreatorJobContext extends ArenaJobContext {
  archive?: ZipArchive
  outputFileName?: string
  filePath?: string
}

export default class ZipFileCreatorBaseJob<C extends ZipFileCreatorJobContext = any> extends Job<C> {
  private outputFileClosed: Promise<unknown> = Promise.resolve()

  async onStart(): Promise<void> {
    await super.onStart()
    const { outputFileName: outputFileNameParam = null, surveyId } = this.context

    // generate output file name if not specified in params
    const outputFileName = outputFileNameParam || `export_${surveyId}_${Date.now()}.zip`

    const outputFilePath = FileUtils.join(ProcessUtils.ENV.tempFolder, outputFileName)

    this.logDebug(`using output file: ${outputFilePath}`)

    const outputFileStream = FileUtils.createWriteStream(outputFilePath)

    // resolved when the zip file has been completely written
    this.outputFileClosed = new Promise((resolve, reject) => {
      outputFileStream.on('close', resolve).on('error', reject)
    })
    // avoid unhandled rejections when the job fails before awaiting it
    this.outputFileClosed.catch(() => null)

    const archive = new ZipArchive()
    archive.pipe(outputFileStream)

    this.setContext({ archive, outputFileName, filePath: outputFilePath } as Partial<C>)
    this.registerOutputFile(outputFileName)
  }

  async beforeSuccess(): Promise<void> {
    await super.beforeSuccess()
    const { archive } = this.context
    await archive?.finalize()
    await this.outputFileClosed
  }

  async generateResult(): Promise<Record<string, unknown>> {
    const result = await super.generateResult()
    const { outputFileName } = this.context
    return {
      ...result,
      outputFileName,
    }
  }
}
