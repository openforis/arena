/**
 * Catalog of the features highlighted in the "What's new" dialog (a visual summary of CHANGELOG.md).
 * See ./README.md for how to add items and how to handle experimental features.
 */

export const whatsNewAudiences = {
  all: 'all',
  dataCleanser: 'dataCleanser',
  surveyAdmin: 'surveyAdmin',
  systemAdmin: 'systemAdmin',
} as const

export type WhatsNewAudience = (typeof whatsNewAudiences)[keyof typeof whatsNewAudiences]

export type WhatsNewItem = {
  /** Stable identifier: used as i18n key (whatsNew:items.<id>.title/description) and to track the items seen by the user. */
  id: string
  /** Release version (it must be listed in CHANGELOG.md). */
  version: string
  audience: WhatsNewAudience
  /** When true, the item is visible only if the EXPERIMENTAL_FEATURES env variable is set. */
  experimental?: boolean
  /** When true, the item is visible only if AI features are enabled on the server (AI_FEATURES_ENABLED). */
  aiFeatures?: boolean
  /** Optional image paths (e.g. '/img/whats-new/<id>.png', stored in web-resources/img/whats-new), shown in a carousel when more than one. */
  images?: string[]
}

// newest first
export const whatsNewItems: WhatsNewItem[] = [
  {
    id: 'codeViewOptions',
    version: '3.1.7',
    audience: whatsNewAudiences.surveyAdmin,
    images: ['/img/whats-new/codeViewOptionsRecords.png', '/img/whats-new/codeViewOptionsDataExplorer.png'],
  },
  {
    id: 'imagePreview',
    version: '3.1.5',
    audience: whatsNewAudiences.surveyAdmin,
    images: [
      '/img/whats-new/imagePreviewDataEntry.jpg',
      '/img/whats-new/imagePreviewDesigner.png',
      '/img/whats-new/imagePreviewDialog.jpg',
    ],
  },
  {
    id: 'itemImages',
    version: '3.1.0',
    audience: whatsNewAudiences.all,
    images: [
      '/img/whats-new/itemImagesEditor.png',
      '/img/whats-new/itemImagesDataEntry.png',
      '/img/whats-new/itemImagesViewer.jpg',
    ],
  },
  {
    id: 'signInActivity',
    version: '3.0.5',
    audience: whatsNewAudiences.all,
    images: ['/img/whats-new/signInActivity.png'],
  },
  {
    id: 'systemDashboardStatistics',
    version: '3.0.5',
    audience: whatsNewAudiences.systemAdmin,
    images: [
      '/img/whats-new/systemDashboard.png',
      '/img/whats-new/systemStatistics.png',
      '/img/whats-new/appUsage.png',
    ],
  },
  {
    id: 'aiFeaturesEnable',
    version: '3.0.3',
    audience: whatsNewAudiences.all,
    aiFeatures: true,
    images: ['/img/whats-new/aiFeaturesEnable.png'],
  },
  {
    id: 'taxonEditor',
    version: '3.0.3',
    audience: whatsNewAudiences.surveyAdmin,
    images: [
      '/img/whats-new/taxonomyEditor.png',
      '/img/whats-new/taxonEditor.png',
      '/img/whats-new/taxonomyEditorSort.png',
    ],
  },
  {
    id: 'appInfoAndNodeDateFunctions',
    version: '3.0.1',
    audience: whatsNewAudiences.surveyAdmin,
  },
  {
    id: 'googleSignIn',
    version: '3.0.0',
    audience: whatsNewAudiences.all,
    images: ['/img/whats-new/googleSignIn.png'],
  },
  {
    id: 'twoFactorAuth',
    version: '3.0.0',
    audience: whatsNewAudiences.all,
    images: ['/img/whats-new/twoFactorAuth.png'],
  },
  {
    id: 'aiFeatures',
    version: '3.0.0',
    audience: whatsNewAudiences.all,
    aiFeatures: true,
    images: ['/img/whats-new/aiFeatures.png'],
  },
  {
    id: 'aiAssistant',
    version: '3.0.0',
    audience: whatsNewAudiences.all,
    aiFeatures: true,
    images: ['/img/whats-new/aiAssistant.png'],
  },
  {
    id: 'surveyAiPolicy',
    version: '3.0.0',
    audience: whatsNewAudiences.surveyAdmin,
    aiFeatures: true,
    images: ['/img/whats-new/surveyAiPolicy.png'],
  },
  {
    id: 'dataQueryAiGenerate',
    version: '3.0.0',
    audience: whatsNewAudiences.all,
    aiFeatures: true,
    images: ['/img/whats-new/dataQueryAiGenerate.png'],
  },
  {
    id: 'odkImport',
    version: '3.0.0',
    audience: whatsNewAudiences.surveyAdmin,
    images: ['/img/whats-new/odkImport.png', '/img/whats-new/odkDataImport.png'],
  },
  {
    id: 'positionTracking',
    version: '3.0.0',
    audience: whatsNewAudiences.surveyAdmin,
    images: ['/img/whats-new/positionTracking.png'],
  },
  { id: 'mobileUploadEmailNotification', version: '2.13.2', audience: whatsNewAudiences.surveyAdmin },
  { id: 'surveyGuestRole', version: '2.13.0', audience: whatsNewAudiences.surveyAdmin },
  {
    id: 'areaOfInterest',
    version: '2.12.0',
    audience: whatsNewAudiences.surveyAdmin,
    images: [
      '/img/whats-new/areaOfInterestEditor.png',
      '/img/whats-new/areaOfInterestDialog.jpg',
      '/img/whats-new/areaOfInterestDataMap.jpg',
      '/img/whats-new/areaOfInterestOutside.png',
      '/img/whats-new/areaOfInterestUncertain.png',
    ],
  },
  {
    id: 'dataQueryTotals',
    version: '2.12.0',
    audience: whatsNewAudiences.dataCleanser,
    images: ['/img/whats-new/dataQueryTotals.png'],
  },
  {
    id: 'mapWorkspace',
    version: '2.11.0',
    audience: whatsNewAudiences.dataCleanser,
    images: [
      '/img/whats-new/mapWorkspace.png',
      '/img/whats-new/mapWorkspaceLayers.jpg',
      '/img/whats-new/mapWorkspaceMeasure.jpg',
    ],
  },
  {
    id: 'dataMatrixExport',
    version: '2.11.0',
    audience: whatsNewAudiences.dataCleanser,
    images: ['/img/whats-new/dataMatrixExport.png'],
  },
  {
    id: 'mobilePreview',
    version: '2.10.4',
    audience: whatsNewAudiences.surveyAdmin,
    images: ['/img/whats-new/mobilePreview.png'],
  },
  {
    id: 'requiredIf',
    version: '2.10.0',
    audience: whatsNewAudiences.surveyAdmin,
    images: ['/img/whats-new/requiredIf.png'],
  },
  {
    id: 'themeSelector',
    version: '2.10.0',
    audience: whatsNewAudiences.all,
    images: ['/img/whats-new/themeSelector.png'],
  },
  {
    id: 'surveyCompare',
    version: '2.10.0',
    audience: whatsNewAudiences.surveyAdmin,
    images: ['/img/whats-new/surveyCompare.png'],
  },
  {
    id: 'usersBackup',
    version: '2.10.0',
    audience: whatsNewAudiences.systemAdmin,
    images: ['/img/whats-new/usersBackup.png'],
  },
  {
    id: 'samplingPointDataWhisp',
    version: '2.10.0',
    audience: whatsNewAudiences.surveyAdmin,
    images: ['/img/whats-new/samplingPointDataWhisp.png'],
  },
  {
    id: 'dashboardUpgrade',
    version: '2.9.7',
    audience: whatsNewAudiences.dataCleanser,
    images: ['/img/whats-new/dashboardUpgrade.png'],
  },
  {
    id: 'clearNonApplicableValues',
    version: '2.9.7',
    audience: whatsNewAudiences.all,
    images: ['/img/whats-new/clearNonApplicableValues.png'],
  },
  {
    id: 'systemLogs',
    version: '2.9.5',
    audience: whatsNewAudiences.systemAdmin,
    images: ['/img/whats-new/systemLogs.png'],
  },
  { id: 'recordPrint', version: '2.9.0', audience: whatsNewAudiences.all, images: ['/img/whats-new/recordPrint.png'] },
  {
    id: 'attributeClone',
    version: '2.9.0',
    audience: whatsNewAudiences.surveyAdmin,
    images: ['/img/whats-new/attributeClone.png'],
  },
  {
    id: 'dynamicEnumerator',
    version: '2.8.0',
    audience: whatsNewAudiences.surveyAdmin,
    images: ['/img/whats-new/dynamicEnumerator.png'],
  },
]
