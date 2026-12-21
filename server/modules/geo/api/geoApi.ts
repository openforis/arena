import axios from 'axios'
import type { Request as ExpressRequest, Router } from 'express'

import { Objects } from '@openforis/arena-core'

import { MapUtils } from '@core/map/mapUtils'
import * as JobUtils from '@server/job/jobUtils'
import * as Log from '@server/log/log'
import * as AuthMiddleware from '@server/modules/auth/authApiMiddleware'
import * as TempFileManager from '@server/modules/file/manager/tempFileManager'
import * as SrsManager from '@server/modules/geo/manager/srsManager'
import * as Request from '@server/utils/request'
import * as Response from '@server/utils/response'
import { GeoService } from '../service/geoService'
import { WhishDataProcessor } from '../service/whishDataProcessor'

import { PlanetApi } from './planetApi'

const logger = Log.getLogger('GeoApi')

const uriPrefix = '/survey/:surveyId/geo/'

// free elevation API urls
const elevationApiUrls = [
  ({ lat, lng }) => `https://api.opentopodata.org/v1/aster30m?locations=${lat},${lng}`,
  ({ lat, lng }) => `https://api.open-elevation.com/api/v1/lookup?locations=${lat},${lng}`,
]

const getMapTileForwardUrl = (req: ExpressRequest) => {
  const { provider, period, x, y, z, proc } = Request.getParams(req)
  const apiKey = MapUtils.mapApiKeyByProvider[provider]

  return MapUtils.getMapTileUrl({ provider, x, y, z, period, apiKey, proc })
}

export const init = (app: Router) => {
  // ==== READ
  app.get(`${uriPrefix}srs/find`, AuthMiddleware.requireSurveyViewPermission, async (req, res) => {
    const { codeOrName } = Request.getParams(req)

    const srss = await SrsManager.findSRSByCodeOrName(codeOrName)

    res.json({ srss })
  })

  app.get(
    `${uriPrefix}map/:provider/tile/:z/:y/:x`,
    AuthMiddleware.requireMapUsePermission,
    // createProxyMiddleware({ router: getForwardUrl, changeOrigin: true, secure: false })
    async (req, res) => {
      try {
        // cache the response for 1 year
        res.set('Cache-Control', 'private, max-age=31536000')
        const url = getMapTileForwardUrl(req)
        const { data: dataStream } = await axios.get(url, { responseType: 'stream' })
        Response.sendStream({ res, stream: dataStream })
      } catch {
        // remote service not reachable: return an empty result
        res.json({})
      }
    }
  )

  app.get(
    `${uriPrefix}map/:provider/available_montly_periods`,
    AuthMiddleware.requireMapUsePermission,
    async (req, res) => {
      const { provider } = Request.getParams(req)
      let periods = []
      if (provider === MapUtils.mapProviders.planet) {
        try {
          periods = await PlanetApi.fetchAvailableMonthlyMosaicsPeriods()
        } catch (error) {
          // no periods available: the map shows none
          logger.error(`error fetching the Planet monthly mosaics periods: ${error.message}`)
        }
      }
      res.json(periods)
    }
  )

  app.get(`${uriPrefix}map/elevation`, AuthMiddleware.requireMapUsePermission, async (req, res) => {
    const { lat, lng } = Request.getParams(req)
    let elevation = null
    for (const urlPattern of elevationApiUrls) {
      try {
        const url = urlPattern({ lat, lng })
        const { data } = await axios.get(url, { timeout: 10000 })
        elevation = data?.results?.[0]?.elevation
        if (!Objects.isEmpty(elevation)) {
          break
        }
      } catch {
        // elevation service not reachable: try the next one
      }
    }
    res.json(elevation)
  })

  app.post(`${uriPrefix}whisp/geojson/csv`, AuthMiddleware.requireMapUsePermission, async (req, res) => {
    try {
      const geojson = Request.getBody(req)
      const { token } = await WhishDataProcessor.generateData({ geojson })
      res.json(token)
    } catch (error) {
      Response.sendErr(res, error)
    }
  })

  app.post(`${uriPrefix}whisp/sampling-point-data/start`, AuthMiddleware.requireSurveyEditPermission, (req, res) => {
    const user = Request.getUser(req)
    const { surveyId } = Request.getParams(req)
    const job = GeoService.startSamplingPointDataWhispJob({ user, surveyId })
    res.json(JobUtils.jobToJSON(job))
  })

  app.post(
    `${uriPrefix}geojsondata/:attributeDefUuid/start-export`,
    AuthMiddleware.requireMapUsePermission,
    (req, res) => {
      const user = Request.getUser(req)
      const { surveyId, cycle, attributeDefUuid } = Request.getParams(req)
      const job = GeoService.startGeoJsonCoordinateFeaturesGenerationJob({ user, surveyId, cycle, attributeDefUuid })
      res.json(JobUtils.jobToJSON(job))
    }
  )

  app.get(`${uriPrefix}geojsondata/download/:tempFileName`, async (req, res) => {
    const { tempFileName } = Request.getParams(req)

    const filePath = await TempFileManager.getJobOutputFilePath({ fileName: tempFileName })

    Response.sendFile({ contentType: Response.contentTypes.json, path: filePath, res })
  })
}
