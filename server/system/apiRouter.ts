import { Router as expressRouter } from 'express'

import * as jobApi from '@server/job/jobApi'
import * as activityLogApi from '@server/modules/activityLog/api/activityLogApi'
import * as aiApi from '@server/modules/ai/api/aiApi'
import * as analysisApi from '@server/modules/analysis/api'
import * as arenaImportApi from '@server/modules/arenaImport/api/arenaImportApi'
import * as authProviderApi from '@server/modules/authProvider/api/authProviderApi'
import * as categoryApi from '@server/modules/category/api/categoryApi'
import * as collectImportApi from '@server/modules/collectImport/api/collectImportApi'
import * as dataExportApi from '@server/modules/dataExport/api/dataExportApi'
import * as dataImportApi from '@server/modules/dataImport/api/dataImportApi'
import * as expressionApi from '@server/modules/expression/api/expressionApi'
import * as fileDownloadApi from '@server/modules/fileDownload/api/fileDownloadApi'
import * as geoApi from '@server/modules/geo/api/geoApi'
import * as mapCustomLayersApi from '@server/modules/geo/api/mapCustomLayersApi'
import * as messageApi from '@server/modules/message/api'
import * as mobileApi from '@server/modules/mobile/api/mobileApi'
import * as nodeDefApi from '@server/modules/nodeDef/api'
import * as odkDataImportApi from '@server/modules/odkImport/api/odkDataImportApi'
import * as odkImportApi from '@server/modules/odkImport/api/odkImportApi'
import * as recordApi from '@server/modules/record/api/recordApi'
import * as recordPrintableExportPublicApi from '@server/modules/record/api/recordPrintableExportPublicApi'
import * as rstudioApi from '@server/modules/rstudio/api/rstudioApi'
import * as surveyApi from '@server/modules/survey/api/surveyApi'
import * as surveyCompareApi from '@server/modules/surveyCompare/api/surveyCompareApi'
import * as surveyRdbApi from '@server/modules/surveyRdb/api/surveyRdbApi'
import * as systemConfigurationApi from '@server/modules/systemConfiguration/api/systemConfigurationApi'
import * as systemDashboardApi from '@server/modules/systemDashboard/api/systemDashboardApi'
import * as systemLogApi from '@server/modules/systemLog/api/systemLogApi'
import * as taxonomyApi from '@server/modules/taxonomy/api/taxonomyApi'
import * as userApi from '@server/modules/user/api/userApi'

export const router = expressRouter()

// Init apis
userApi.init(router)

activityLogApi.init(router)

surveyApi.init(router)
nodeDefApi.init(router)
categoryApi.init(router)
taxonomyApi.init(router)
geoApi.init(router)
mapCustomLayersApi.init(router)

collectImportApi.init(router)
arenaImportApi.init(router)
odkImportApi.init(router)
odkDataImportApi.init(router)

recordApi.init(router)
recordPrintableExportPublicApi.init(router)
dataExportApi.init(router)
dataImportApi.init(router)

surveyRdbApi.init(router)

analysisApi.init(router)

jobApi.init(router)
systemLogApi.init(router)
authProviderApi.init(router)
systemDashboardApi.init(router)
systemConfigurationApi.init(router)

expressionApi.init(router)

rstudioApi.init(router)
mobileApi.init(router)

messageApi.init(router)

fileDownloadApi.init(router)

aiApi.init(router)

surveyCompareApi.init(router)
