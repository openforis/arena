import { ArenaExportFile } from '@openforis/arena-core'

// entry names of the Arena format export, shared with Arena Mobile
export const ExportFile = {
  ...ArenaExportFile,
  // summaries of the category item and taxon image files (their metadata is in the items / taxa props)
  itemImageFilesSummaries: `${ArenaExportFile.surveyFilesDir}/itemImageFiles.json`,
}
