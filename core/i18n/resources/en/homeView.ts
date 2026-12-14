export default {
  collectImportReport: {
    excludeResolvedItems: 'Exclude resolved items',
    expression: 'Expression',
    resolved: 'Resolved',
    exprType: {
      applicable: '$t(nodeDefEdit:advancedProps.relevantIf)',
      codeParent: 'Parent code',
      defaultValue: 'Default value',
      requiredIf: 'Required if',
      validationRule: 'Validation rule',
    },
    title: 'Collect Import Report',
  },
  dashboard: {
    activeSurveyNotSelected: `<title>Active survey not selected</title>
      <p><label>Please select one from the</label><linkToSurveys>List of Surveys</linkToSurveys> or <linkToNewSurvey>Create a new one</linkToNewSurvey></p>`,
    activeUsers: 'Active users',
    activityLog: {
      title: 'Activity log',
      size: '$t(homeView:dashboard.activityLog.title) size: {{size}}',
      loadError: 'Activity could not be loaded.',
      empty: 'No activity yet.',
    },
    exportWithData: 'Export + data (Backup)',
    exportWithDataNoActivityLog: 'Export + data (NO Activity Log)',
    exportWithDataNoResultAttributes: 'Export + data (NO Result Attributes)',
    surveyPropUpdate: {
      main: `<title>Welcome to Arena</title>
  
        <p>First you need to set the <strong>name</strong> and <strong>label</strong> of the survey.</p>
        
        <p>Click below on <linkWithIcon> $t(homeView:surveyInfo.editInfo)</linkWithIcon>or into the survey name:<basicLink>{{surveyName}}</basicLink></p>
        `,
      secondary: `
        <p>If the name and label are right then create the first attribute
        <linkWithIcon>Survey \u003E Form Designer</linkWithIcon>
        </p>
        `,
    },
    nodeDefCreate: {
      main: `<title>Let's create the first attribute of {{surveyName}} </title>
        
        <p>Go to <linkWithIcon>Survey \u003E Form Designer</linkWithIcon></p>
        <br />
        `,
    },
    storageSummary: {
      title: 'Storage use',
      availableSpace: 'Available ({{size}})',
      usedSpace: 'Used ({{size}})',
      usedSpaceOutOf: `Used {{percent}}% ({{used}} out of {{total}})`,
    },
    storageSummaryDb: {
      title: 'Storage use (DataBase)',
    },
    storageSummaryFiles: {
      title: 'Storage use (files)',
    },
    samplingPointDataCompletion: {
      title: 'Sampling Point Data Completion',
      totalItems: 'Total items: {{totalItems}}',
      remainingItems: 'Remaining items',
    },
    kpi: {
      records: 'Records',
      contributors: 'Contributors',
      storage: 'Storage',
      expandDetails: 'Show details',
      collapseDetails: 'Hide details',
    },
    recordsCard: {
      total: 'Records added in selected period',
      byStep: 'By workflow step (all time)',
    },
    contributorsCard: {
      active: 'Active contributors in selected period: {{count}}',
    },
    map: {
      title: 'Map',
      allOwners: 'All owners',
    },
    step: {
      entry: 'Data Entry',
      cleansing: 'Data Cleansing',
      analysis: 'Data Analysis',
    },
    // records' summary
    recordsByUser: 'Records by user',
    recordsAddedPerUserWithCount: 'Records added per user (Total of {{totalCount}})',
    dailyRecordsByUser: 'Daily records by user',
    totalRecords: 'Total records',
    selectUsers: 'Select users...',
    noRecordsAddedInSelectedPeriod: 'No records added in the selected period',
  },
  deleteSurveyDialog: {
    confirmDelete: 'Are you sure you want to delete this survey?',
    deleteWarning: `Deleting the **{{surveyName}}** survey will delete all of its data.\n\n

$t(common.cantUndoWarning)`,
    confirmName: 'Enter this survey’s name to confirm:',
  },
  landing: {
    openDashboard: 'Open dashboard',
  },
  languagesEditor: {
    languages: 'Language(s)',
  },
  recordsSummary: {
    recordsAddedInTheLast: 'Records added in the last:',
    fromToPeriod: 'from {{from}} to {{to}}',
    record: '{{count}} Record',
    record_other: '{{count}} Records',
    week: '{{count}} Week',
    week_other: '{{count}} Weeks',
    month: '{{count}} Month',
    month_other: '{{count}} Months',
    year: '{{count}} Year',
    year_other: '{{count}} Years',
  },
  surveyDeleted: 'Survey {{surveyName}} has been deleted',
  surveyInfo: {
    basic: 'Basic info',
    branding: {
      title: 'Branding',
      primaryColor: 'Primary color',
      titleFontSize: 'Title font size',
      descriptionFontSize: 'Description font size',
      fontSizePreset: {
        small: 'Small',
        default: 'Default',
        large: 'Large',
      },
      surveyLogo1: 'Survey logo 1',
      surveyLogo2: 'Survey logo 2',
      surveyLogo3: 'Survey logo 3',
      landingBackground: 'Landing background image',
      uploadLogo: 'Upload image',
      logoFileFormatHint: 'PNG, JPEG, WebP or SVG (max {{maxMb}} MB)',
      logoFileTooLarge: 'Logo image must be {{maxMb}} MB or smaller',
      preview: 'Preview',
      backgroundFileTooLarge: 'Background image must be {{maxMb}} MB or smaller',
      invalidPrimaryColor: 'Enter a valid #RRGGBB color or leave empty',
      invalidSaveBlocked: 'Fix invalid branding fields before saving survey info',
      imageLoadError: 'Could not load image "{{name}}". Delete it and upload a new one.',
      imageLoadErrorReadOnly: 'Could not load image "{{name}}"',
      downloadImage: 'Click to download the image',
    },
    configuration: {
      title: 'Configuration',
      filesTotalSpace: 'Files total space (GB)',
    },
    confirmDeleteCycleHeader: 'Delete this cycle?',
    confirmDeleteCycle: `Are you sure you want to delete the cycle {{cycle}}?\n\n$t(common.cantUndoWarning)\n\n
If there are records associated to this cycle, they will be deleted.`,
    cycleForArenaMobile: 'Cycle for Arena Mobile',
    keepNonApplicableValues: 'Keep values of non-relevant attributes',
    keepNonApplicableValuesInfo: `When unchecked (default), during data entry the values of attributes that are no longer relevant are cleared (after the user confirms it).
When checked, those values are kept in the record, even if the attributes are not relevant anymore.`,
    deleteActivityLog: 'Clear activity log',
    deleteActivityLogConfirm: {
      headerText: 'Clear ALL the activity log data for this survey?',
      message: `
  - ALL the activity log data for the survey **{{surveyName}}** will be deleted;\n\n
  - the space occupied in the DB by the survey will be reduced;\n\n
  - it won't affect the survey's input data;\n\n
  
  $t(common.cantUndoWarning)`,
      confirmName: 'Enter this survey’s name to confirm:',
    },
    fieldManualLink: 'Field manual link',
    editInfo: 'Edit info',
    map: 'Map',
    viewInfo: 'View info',

    areasOfInterest: {
      title: 'Areas of interest',
      info: 'Polygons (GeoJSON, WGS84 coordinates) used by the expression functions geoDistanceToAOIBoundary (distance to the boundary of an area) and geoAOIContaining (area containing a location), also offline in Arena Mobile. The name of an area is used in the expressions.',
      name: 'Name',
      polygons: 'Polygons',
      vertices: 'Vertices',
      invalidFile: 'The file does not contain a valid polygon in GeoJSON format with WGS84 coordinates',
      confirmDelete: 'Are you sure you want to delete this area of interest?',
      showAllOnMap: 'Show all on map',
      editor: {
        title: 'Area of interest',
      },
    },

    preloadedMapLayers: {
      enabledMessage: 'Preloaded map layers enabled',
      title: 'Preloaded map layers',
      confirmDelete: 'Are you sure you want to delete this preloaded map layer?',
      editor: {
        title: 'Preloaded map layer',
      },
    },

    surveyDocLayout: {
      tabTitle: 'Document Layout',
      title: 'Document images',
      layoutOptions: {
        title: 'Layout options',
        headerOnFirstPageOnly: 'Header on first page only',
        pageNumbering: 'Page numbering',
      },
      documentPlace: 'Place',
      documentPlaceValues: {
        header: 'Header',
        footer: 'Footer',
      },
      applyIf: 'Apply if condition',
      confirmDelete: 'Are you sure you want to delete this document image?',
      editor: {
        title: 'Document image',
      },
    },

    preferredLanguage: 'Preferred language',
    sampleBasedImageInterpretation: 'Sample-based image interpretation',
    sampleBasedImageInterpretationEnabled: 'Sample-based image interpretation enabled',
    aiPolicy: {
      title: 'AI policy',
      intro:
        'Choose where AI may process the content of this survey. The stricter of this policy and the limits of this Arena instance applies.',
      schemaLabel: 'Survey design (schema)',
      schemaHint: 'Node definitions, labels and expressions.',
      dataLabel: 'Record data',
      dataHint: 'Collected values and user activity.',
      levelHint: {
        off: 'AI is never used for this content.',
        onDevice: "Processed only by an AI engine running on the user's device.",
        orgHosted: 'Processed by an AI server run by your organisation.',
        cloud: 'May be processed by a cloud AI provider.',
      },
      notAllowedOnInstance: 'Not allowed on this Arena instance: {{levels}}',
      dataLimitedBySchema: "Record data can't be more permissive than the survey design. Not available: {{levels}}",
      onDeviceNote: 'On this device: users need a local AI server (for example LM Studio).',
      readOnly: 'Only survey administrators can change the AI policy.',
      saved: 'AI policy saved',
      savedDataLowered:
        "AI policy saved. Record data was lowered too: it can't be more permissive than the survey design.",
      saveError: 'Could not save the AI policy: {{message}}',
      loadError: 'Could not load the AI policy',
    },
    security: {
      title: 'Security',
      publishToApply: 'Changes to these options take effect once the survey is published.',
      dataEditorViewNotOwnedRecordsAllowed: 'Data Editor can view not owned records',
      dataAnalystViewNotOwnedRecordsAllowed: 'Data Analyst can view not owned records',
      visibleInMobile: 'Visible in Arena Mobile',
      allowRecordsDownloadInMobile: 'Allow downloading records from server to Arena Mobile',
      allowRecordsUploadFromMobile: 'Allow uploading records from Arena Mobile to server',
      allowRecordsWithErrorsUploadFromMobile:
        'Allow uploading records with validation errors from Arena Mobile to server',
      notifyAdminsOnRecordsUploadFromMobile:
        'Notify survey administrators by email when records are uploaded from Arena Mobile',
      notifyAdminsOnRecordsUploadFromMobileInfo:
        'When checked, every survey administrator receives an email listing the records uploaded from Arena Mobile (key values, creator, dates, validation and UUID).',
      formPreviewForDataEntryUsers: 'Allow data entry users to preview the draft (not published) form',
      formPreviewForDataEntryUsersInfo:
        'Users who can enter data but cannot edit the survey will see a Preview form button in the records list, to test the form with the latest unpublished changes (e.g. for user acceptance testing). The data entered in the preview is not saved.',
      allowRecordsMergeWithSameKeys:
        'Allow merging records with same keys (e.g. records created in different Arena Mobile devices)',
    },
    srsPlaceholder: 'Type code or label',
    unpublish: 'Unpublish and delete data',
    unpublishSurveyDialog: {
      confirmUnpublish: 'Are you sure you want to unpublish this survey?',
      unpublishWarning: `Unpublishing the **{{surveyName}}** survey will delete all of its data.\n\n
  
  $t(common.cantUndoWarning)`,
      confirmName: 'Enter this survey’s name to confirm:',
    },
    userExtraProps: {
      title: 'User extra properties',
      info: `Extra properties that can be assigned to each user associated to the survey.  
Those properties can be used in default values, validation rules and applicability expressions.  
E.g.: *userProp('property_name') == 'some_value'*`,
    },
  },
  surveyList: {
    active: '$t(common.active)',
    activate: 'Activate',
  },
}
