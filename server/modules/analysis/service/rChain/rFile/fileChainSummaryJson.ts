import type { ArenaUuid } from '@openforis/arena-core'

import * as AnalysisService from '@server/modules/analysis/service'
import * as FileUtils from '@server/utils/file/fileUtils'

const fileName = 'chain_summary.json'

const initFile = async ({
  dir,
  surveyId,
  chainUuid,
  cycle,
}: {
  dir: string
  surveyId: number
  chainUuid: ArenaUuid
  cycle: string
}) => {
  const chainSummary = await AnalysisService.generateChainSummary({ surveyId, chainUuid, cycle })
  const fileDest = FileUtils.join(dir, fileName)
  await FileUtils.writeFile(fileDest, JSON.stringify(chainSummary, null, 2))
  return fileDest
}

export const FileChainSummaryJson = {
  initFile,
}
