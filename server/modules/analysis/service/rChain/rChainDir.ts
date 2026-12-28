import path from 'node:path'

import type { ArenaUuid } from '@openforis/arena-core'

import * as StringUtils from '@core/stringUtils'
import * as Validation from '@core/validation/validation'
import * as Validator from '@core/validation/validator'

// labels differing only in characters dropped from the name would otherwise share the same folder
const chainUuidPartLength = 8

const isNameValid = (name?: string | null): name is string =>
  StringUtils.isNotBlank(name) && !Validator.validateName(Validation.messageKeys.nameInvalid)('name', { name })

/**
 * Builds the R project folder name of a chain: its name (unique in the survey) or, when not valid, its label
 * reduced to lowercase letters, digits and underscores, followed by the first characters of its uuid.
 * @param params.chainLabel - The chain label in the survey default language.
 */
export const getChainDirName = ({
  chainName,
  chainLabel,
  chainUuid,
}: {
  chainName?: string | null
  chainLabel?: string | null
  chainUuid: ArenaUuid
}): string => {
  if (isNameValid(chainName)) return chainName
  const labelPart = StringUtils.normalizeName(typeof chainLabel === 'string' ? chainLabel : '')
    .split('_')
    .filter(Boolean)
    .join('_')
  const uuidPart = chainUuid.slice(0, chainUuidPartLength)
  return labelPart ? `${labelPart}_${uuidPart}` : uuidPart
}

/**
 * Checks whether a path is strictly inside a folder (the folder itself excluded).
 * @param params - The parameters.
 * @param params.dir - The folder path.
 * @param params.filePath - The path to check.
 * @returns True if the path is inside the folder, false otherwise.
 */
export const isPathInsideDir = ({ dir, filePath }: { dir: string; filePath: string }): boolean => {
  const relativePath = path.relative(path.resolve(dir), path.resolve(filePath))
  return (
    relativePath !== '' &&
    relativePath !== '..' &&
    !relativePath.startsWith(`..${path.sep}`) &&
    !path.isAbsolute(relativePath)
  )
}

/**
 * Returns the absolute path of the R project folder of a chain, inside the analysis output folder.
 * The folder is deleted and recreated on every script generation, so it must never be outside the output folder.
 * @param params - The parameters.
 * @param params.outputDir - The analysis output folder (ANALYSIS_OUTPUT_DIR).
 * @param params.chainLabel - The chain label in the survey default language.
 * @returns The folder path.
 */
export const getChainDirPath = ({
  outputDir,
  surveyName,
  chainName,
  chainLabel,
  chainUuid,
}: {
  outputDir?: string
  surveyName: string
  chainName?: string | null
  chainLabel?: string | null
  chainUuid: ArenaUuid
}): string => {
  if (!StringUtils.isNotBlank(outputDir)) {
    throw new Error('ANALYSIS_OUTPUT_DIR environment variable not set')
  }
  const dirPath = path.resolve(outputDir, surveyName, getChainDirName({ chainName, chainLabel, chainUuid }))
  if (!isPathInsideDir({ dir: outputDir, filePath: dirPath })) {
    throw new Error('R project folder must be inside the analysis output folder')
  }
  return dirPath
}
