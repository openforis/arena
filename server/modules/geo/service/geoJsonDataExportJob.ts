import type { ArenaAnyNodeDef, ArenaSurvey } from '@openforis/arena-core'
import { Points } from '@openforis/arena-core'

import { DataQueryValueFormatter } from '@common/analysis/dataQueryValueFormatter'
import { Query } from '@common/model/query'
import { GeoJsonUtils } from '@core/geo/geoJsonUtils'
import i18nInstance from '@core/i18n/i18nFactory'
import * as NodeDef from '@core/survey/nodeDef'
import * as SamplingPolygon from '@core/survey/samplingPolygon'
import * as Survey from '@core/survey/survey'
import Job, { type JobParams } from '@server/job/job'
import * as SurveyManager from '@server/modules/survey/manager/surveyManager'
import * as SurveyRdbService from '@server/modules/surveyRdb/service/surveyRdbService'
import * as FileUtils from '@server/utils/file/fileUtils'

const generateLocationGeoJson = ({
  survey,
  longitude,
  latitude,
}: {
  survey: ArenaSurvey
  longitude: number
  latitude: number
}) => {
  const surveyInfo = Survey.getSurveyInfo(survey)
  if (Survey.isSampleBasedImageInterpretationEnabled(surveyInfo)) {
    const samplingPolygon = Survey.getSamplingPolygon(surveyInfo)
    const isCircle = SamplingPolygon.isCircle(samplingPolygon)
    if (isCircle) {
      const radius = SamplingPolygon.getRadius(samplingPolygon)
      return GeoJsonUtils.circle({ longitude, latitude, radius })
    } else {
      return GeoJsonUtils.rectangle({ latitude, longitude, ...samplingPolygon })
    }
  } else {
    // default 100mx100m square
    return GeoJsonUtils.rectangle({ latitude, longitude })
  }
}

const extractKeys = ({
  survey,
  ancestorKeyDefs,
  dataItem,
}: {
  survey: ArenaSurvey
  ancestorKeyDefs: ArenaAnyNodeDef[]
  dataItem: Record<string, unknown>
}) =>
  ancestorKeyDefs
    .map((ancestorDef) =>
      DataQueryValueFormatter.formatDataItemKey({ i18n: i18nInstance, survey, nodeDef: ancestorDef, dataItem })
    )
    .join(' - ')

export class GeoJsonDataExportJob extends Job {
  static readonly type = 'GeoJsonDataExportJob'

  constructor(params?: Partial<JobParams>) {
    super(GeoJsonDataExportJob.type, params)
  }

  async onStart() {
    await super.onStart()

    const { context, tx } = this
    const { surveyId } = context

    const survey = await SurveyManager.fetchSurveyAndNodeDefsBySurveyId({ surveyId }, tx)
    this.setContext({ survey })
  }

  async execute() {
    const { context, user } = this
    const { attributeDefUuid, cycle, surveyId, survey } = context

    const srsIndex = Survey.getSRSIndex(survey)
    const attributeDef = Survey.getNodeDefByUuid(attributeDefUuid)(survey)
    const nodeDefParent = Survey.getNodeDefAncestorMultipleEntity(attributeDef)(survey)
    const ancestorKeyDefs = Survey.getNodeDefAncestorsKeyAttributes(attributeDef)(survey)

    const query = Query.create({
      entityDefUuid: NodeDef.getUuid(nodeDefParent),
      attributeDefUuids: [...ancestorKeyDefs.map((nd) => NodeDef.getUuid(nd)), attributeDefUuid],
    })

    const dataItems = await SurveyRdbService.fetchViewData({ user, surveyId, cycle, query })
    const features = []
    dataItems.forEach((dataItem) => {
      const pointStr = dataItem[NodeDef.getName(attributeDef)]
      const point = Points.parse(pointStr)
      const pointLatLng = Points.toLatLong(point, srsIndex)
      if (pointLatLng) {
        const { x: longitude, y: latitude } = pointLatLng
        const feature = generateLocationGeoJson({ survey, longitude, latitude })
        const name = extractKeys({ survey, ancestorKeyDefs, dataItem })
        GeoJsonUtils.setFeatureName({ feature, name })
        features.push(feature)
      }
    })
    const geoJson = GeoJsonUtils.featureCollection({ features })
    const tempFileName = FileUtils.newTempFileName()
    const tempFilePath = FileUtils.tempFilePath(tempFileName)
    await FileUtils.writeFile(tempFilePath, JSON.stringify(geoJson, null, 2))
    this.setContext({ tempFileName })
    this.registerOutputFile(tempFileName)
  }

  generateResult() {
    const { context } = this
    const { tempFileName } = context
    return Promise.resolve({ tempFileName })
  }
}
