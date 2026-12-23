import type { ArenaUuid } from '@openforis/arena-core'

import * as Survey from '@core/survey/survey'
import * as SurveyAreaOfInterest from '@core/survey/surveyAreaOfInterest'
import * as SurveyBranding from '@core/survey/surveyBranding'
import * as SurveyFile from '@core/survey/surveyFile'

import * as ItemImageUtils from './itemImage'

export type MobilePackageFileSummary = { uuid: ArenaUuid; type: string; name?: string; size?: number }

const getPreloadedMapLayerFileSummaries = (surveyInfo: any): MobilePackageFileSummary[] => {
  if (!Survey.isPreloadedMapLayersEnabled(surveyInfo)) return []
  return (Survey.getPreloadedMapLayers(surveyInfo) as any[])
    .filter((file: any) => !SurveyFile.isDeleted(file))
    .map((file: any) => ({
      uuid: SurveyFile.getUuid(file),
      type: SurveyFile.SurveyFileType.preloadedMapLayer,
      name: SurveyFile.getName(file),
      size: SurveyFile.getSize(file),
    }))
}

const getBrandingFileSummaries = (surveyInfo: any): MobilePackageFileSummary[] =>
  SurveyBranding.getBrandingFileSummaries(SurveyBranding.getBranding(surveyInfo)).map(({ uuid, props }) => ({
    uuid,
    type: props.type,
    name: props.name,
    size: props.size,
  }))

// read by Arena Mobile to evaluate the geoDistanceToAOIBoundary function offline
const getAreaOfInterestFileSummaries = (surveyInfo: any): MobilePackageFileSummary[] =>
  SurveyAreaOfInterest.getAreaOfInterestFileSummaries(surveyInfo).map(({ uuid, props }) => ({
    uuid,
    type: props.type,
    name: props.name,
    size: props.size,
  }))

const toItemImageFileSummaries = (items: unknown[], type: string): MobilePackageFileSummary[] =>
  items.flatMap((item) =>
    ItemImageUtils.getImages(item).map((image) => ({
      uuid: image.fileUuid,
      type,
      name: image.name,
      size: image.size,
    }))
  )

// images of the category items and taxa in the survey ref data
const getItemImageFileSummaries = (survey: any): MobilePackageFileSummary[] => {
  const refData = survey?.refData
  if (!refData) return []
  return [
    ...toItemImageFileSummaries(
      Object.values(refData.categoryItemIndex ?? {}),
      SurveyFile.SurveyFileType.categoryItemImage
    ),
    ...toItemImageFileSummaries(Object.values(refData.taxonIndex ?? {}), SurveyFile.SurveyFileType.taxonImage),
  ]
}

/**
 * Returns the survey files to include in the Arena Mobile survey package (the ones referenced by the survey info).
 *
 */
const getFileSummaries = (surveyInfo: any): MobilePackageFileSummary[] => [
  ...getPreloadedMapLayerFileSummaries(surveyInfo),
  ...getBrandingFileSummaries(surveyInfo),
  ...getAreaOfInterestFileSummaries(surveyInfo),
]

/**
 * Returns the survey files to include in the package: the ones referenced by the survey info and the images of the
 * category items and taxa (except the ones already on the device, in `excludedFileUuids`).
 */
const getAllFileSummaries = (
  survey: any,
  { excludedFileUuids = [] }: { excludedFileUuids?: ArenaUuid[] } = {}
): MobilePackageFileSummary[] => {
  const excluded = new Set(excludedFileUuids)
  const surveyInfo = Survey.getSurveyInfo(survey)
  const itemImageSummaries = getItemImageFileSummaries(survey).filter(({ uuid }) => !excluded.has(uuid))
  const seen = new Set<string>()
  return [...getFileSummaries(surveyInfo), ...itemImageSummaries].filter(({ uuid }) => {
    if (seen.has(uuid)) return false
    seen.add(uuid)
    return true
  })
}

export const SurveyMobilePackage = { getFileSummaries, getAllFileSummaries, getItemImageFileSummaries }
