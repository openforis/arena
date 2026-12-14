import {
  locationItemExtraDefName,
  samplingPointDataCategoryName,
  samplingPointDataWhispCategoryName,
} from '@core/survey/category'

export default {
  common: {
    active: 'Active',
    add: 'Add',
    advancedFunctions: 'Advanced functions',
    and: 'and',
    appName: 'Arena',
    appNameFull: '$t(common.openForis) Arena',
    apply: 'Apply',
    aggregateFunction: 'Aggregate function',
    aggregateFunction_other: 'Aggregate functions',
    attribute: 'Attribute',
    attribute_other: 'Attributes',
    avg: 'Average',
    ascending: 'Ascending',
    areaBased: 'area-based',
    back: 'Back',
    baseUnit: 'Base unit',
    cancel: 'Cancel',
    cancelConfirm: `**There are unsaved changes**.

Do you want to ignore them?`,
    cantUndoWarning: 'This operation cannot be undone',
    cantBeDeletedUsedItem: 'This {{item}} is used by some node definitions and cannot be deleted',
    chain: 'Chain',
    chain_other: 'Chains',
    childrenEmpty: 'Define at least one child item',
    clear: 'Clear',
    clone: 'Clone',
    close: 'Close',
    cloneFrom: 'Clone from',
    cnt: 'Count',
    code: 'Code',
    collapse: 'Collapse',
    confirm: 'Confirm',
    convert: 'Convert',
    copy: 'Copy',
    createdWith: 'Created with',
    createdWithApp: `$t(common.createdWith) {{app}}`,
    cycle: 'Cycle',
    cycle_other: 'Cycles',
    dateCreated: 'Date created',
    dateLastModified: 'Date last modified',
    delete: 'Delete',
    deleted: 'Deleted!',
    descending: 'Descending',
    description: 'Description',
    description_other: 'Descriptions',
    designerNotes: 'Designer notes',
    designerNotesInfo: `Designer notes will be visible only in the survey form designer and won't be visible in the data entry form.`,
    details: 'Details',
    dimension: 'Dimension',
    dimension_other: 'Dimensions',
    done: 'Done',
    download: 'Download',
    draft: 'Draft',
    edit: 'Edit',
    elapsed: 'Elapsed',
    email: 'Email',
    email_other: 'Emails',
    emailSentConfirmation: `An email to {{email}} has been sent.

    Please inform the person to check also the Spam/Junk mail folder.`,
    logoutServerNotReached:
      'The server could not be reached, so your session on the server may still be active. If this is a shared computer, close the browser.',
    emailSentToSelfConfirmation: `You should have received an email to {{email}}.

Please check also the Spam/Junk mail folder.`,
    empty: 'Empty',
    entity: 'Entity',
    error: 'Error',
    error_other: 'Errors',
    errorFound: '1 error found',
    errorFound_other: '{{count}} errors found',
    errorMessage: 'Error message',
    errorMessage_other: 'Error messages',
    expand: 'Expand',
    expandCollapse: '$t(common.expand) / $t(common.collapse)',
    export: 'Export',
    exportAll: 'Export all',
    exportToCSV: 'Export to CSV',
    exportToExcel: 'Export to Excel',
    exportToExcelTooManyItems: 'Too many items to export in Excel; please use CSV export.',
    expression: 'Expression',
    false: 'False',
    fetchError: 'Could not load the data: {{message}}',
    file: 'File',
    file_other: 'Files',
    formContainsErrors: 'Form contains errors',
    formContainsErrorsCannotContinue: 'The form contains errors. Please, fix them before continuing.',
    formContainsErrorsCannotSave: 'The form contains errors. Please, fix them before saving.',
    from: 'From',
    function: 'Function',
    goToHomePage: 'Go to Home Page',
    goToSurveys: 'Go to surveys',
    group: 'Group',
    help: 'Help',
    hide: 'Hide',
    hideValue: 'Hide value',
    id: 'id',
    import: 'Import',
    importFromExcelOrCSVFile: 'Import from Excel (.xlsx) or CSV file',
    info: 'Info',
    invalid: 'INVALID',
    item: 'Item',
    item_other: 'Items',
    itemAlreadyAdded: 'Item already added',
    label: 'Label',
    label_other: 'Labels',
    language: 'Language',
    language_other: 'Languages',
    leavePageConfirmMessage: `There are unsaved changes in the form. 

By confirming, all changes will be lost.
Do you want to proceed?`,
    local: 'Local',
    loading: 'Loading...',
    lock: 'Lock',
    showValue: 'Show value',
    unlock: 'Unlock',
    max: 'Maximum',
    med: 'Median',
    manage: 'Manage',
    messages: 'Messages',
    measure: 'Measure',
    measure_other: 'Measures',
    measurePrevSteps: 'Measure Previous Steps',
    measurePrevSteps_other: 'Measures Previous Steps',
    min: 'Minimum',
    moveUp: 'Move up',
    moveDown: 'Move down',
    name: 'Name',
    new: 'New',
    next: 'Next',
    no: 'No',
    noItems: `$t(common.no) $t(common.item_other)`,
    notification: 'Notification',
    notification_other: 'Notifications',
    notSpecified: '---Not specified---',
    orderBy: 'Order by',
    of: 'of',
    ok: 'Ok',
    openForis: 'Open Foris',
    openForisShort: 'OF',
    openInNewWindow: 'Open in a new window',
    options: 'Options',
    owner: 'Owner',
    path: 'Path',
    pause: 'Pause',
    preview: 'Preview Mode',
    previous: 'Previous',
    publish: 'Publish',
    publishConfirm: `#### You are about to publish the survey {{survey}} ####

###### The publishing process will *permanently delete* the following information ###### 
- Labels associated with deleted languages.
- Records associated with deleted cycles.
- Data associated with deleted form fields.

###### After publishing: ###### 
- Form fields cannot be changed from single to multiple and vice versa.
- Category items' codes cannot be changed.
- Category items cannot be deleted.
- Taxonomy codes cannot be changed.
- Taxa cannot be deleted.

**Are you sure you want to continue?**`,
    publishRecordValuesUpdateConfirm: `#### Publishing {{survey}} will update data already recorded ####

{{reasons}}

This operation can permanently change or clear data already entered.

To publish without updating the existing data instead, check "Skip data update" below (not recommended).`,
    publishRecordValuesUpdateConfirmHeader: 'Existing record data will be updated',
    publishRecordValuesUpdateConfirmOk: 'Publish and update data',
    publishRecordValuesUpdateConfirmInputLabel: 'Type the survey name "{{strongConfirmRequiredText}}" to confirm',
    publishRecordValuesUpdateReasonAttributeChanged:
      'The following attributes will be modified, and their values in existing records will be automatically recalculated: **{{attributeNames}}**.',
    publishRecordValuesUpdateReasonCategoryOrTaxonomyExtraPropChanged:
      'The following attributes use an extra property of a category or taxonomy that changed, which will recalculate their value in existing records: **{{attributeNames}}**.',
    publishSkipDataUpdate: 'Skip data update',
    publishSkipDataUpdateConfirmOk: 'Skip data update and publish',
    publishSkipDataUpdateImplications: 'Skipping the data update means:\n\n{{implications}}',
    publishSkipDataUpdateImplicationInconsistentData:
      'Existing records may no longer match with the new survey definition',
    publishSkipDataUpdateImplicationStaleValues: "Affected values won't be recalculated until re-entered manually",
    publishSkipDataUpdateImplicationChains: 'Processing chains using these attributes may produce outdated results',
    raiseTicketInSupportForum: `In case of problems please raise a ticket with a tag 'arena' in our <b>Support Forum</b>: $t(links.supportForum)`,
    record: 'Record',
    record_other: 'Records',
    remaining: 'Remaining',
    remote: 'Remote',
    required: 'Required',
    requiredField: 'required field',
    reset: 'Reset',
    refresh: 'Refresh',
    pressRefreshToReloadPage: 'Press Refresh to reload the page.',
    resume: 'Resume',
    retry: 'Retry',
    role: 'Role',
    save: 'Save',
    saveAndBack: 'Save & Back',
    saved: 'Saved!',
    samplingPolygon: 'Sampling Polygon',
    show: 'Show',
    select: 'Select',
    selectOne: 'Select one...',
    selectAll: 'Select all',
    selected: 'Selected',
    showLabels: 'Show labels',
    showLabelsAndNames: 'Show labels and names',
    showNames: 'Show names',
    sort: 'Sort',
    sortAsc: 'Sort ascending',
    sortDesc: 'Sort descending',
    sortNone: 'Remove sort',
    srs: 'SRS',
    status: 'Status',
    sum: 'Sum',
    test: 'Test',
    to: 'To',
    totalItems: 'Total items',
    true: 'True',
    trySplittingFileIntoSmallerChunks: 'Try splitting the file into smaller chunks.',
    type: 'Type',
    undefinedName: 'Undefined name',
    unique: 'Unique',
    upload: 'Upload',
    uploadErrorConfirm: {
      message: `Error during file upload: {{error}}.\n
Try again?`,
    },
    uploadFileChangedError:
      'The selected file appears to have been modified since it was selected. Please select it again.',
    uploadingFile: 'Uploading file ({{progressPercent}}%)',
    value: 'Value',
    view: 'View',
    warning: 'Warning',
    warning_other: 'Warnings',
    yes: 'Yes',
    date: {
      aMomentAgo: 'A moment ago',
      hour: 'hour',
      hour_other: 'hours',
      day: 'day',
      day_other: 'days',
      minute: 'minute',
      minute_other: 'minutes',
      week: 'week',
      week_other: 'weeks',
      timeDiff: `{{count}} $t(common.date.{{unit}}, { 'count': {{count}} }) ago`,
    },
    paginator: {
      firstPage: 'First page',
      goToPage: 'Go to page',
      itemsPerPage: 'Items per page',
      lastPage: 'Last page',
      nextPage: 'Next page',
      page: 'Page',
      previousPage: 'Previous page',
    },
    table: {
      visibleColumns: 'Visible columns',
    },
  },
  confirm: {
    strongConfirmInputLabel: 'To confirm type the following text: **{{strongConfirmRequiredText}}**',
  },
  dropzone: {
    acceptedFilesMessage: '(Only {{acceptedExtensions}} files with a max size of {{maxSize}} will be accepted)',
    error: {
      fileNotValid: 'Selected file is not valid',
      fileTooBig: 'Selected file is too big',
      invalidFileExtension: 'Invalid file extension: {{extension}}',
    },
    message: 'Drag and drop a file here, or click to select it',
    selectedFile: 'Selected file',
    selectedFile_other: 'Selected files',
  },
  error: {
    pageNotFound: 'Page not found',
  },
  geo: {
    area: 'Area',
    vertices: 'Vertices',
    perimeter: 'Perimeter',
  },
  files: {
    header: 'Files',
    missing: ' Missing files: {{count}}',
    totalSize: 'Total size: {{size}}',
    fileName: 'File name',
    fileSize: 'File size',
  },
  sidebar: {
    collapse: 'Collapse menu',
    expand: 'Expand menu',
    logout: 'Logout',
    navigation: 'Main navigation',
  },
  header: {
    theme: {
      label: 'Theme',
      light: 'Light',
      dark: 'Dark',
      system: 'System default',
    },
    myProfile: 'My profile',
    qrCodeLoginDialog: {
      title: 'Login to Arena Mobile using QR code',
      instructions: `1. Start **Arena Mobile** app on your mobile device
2. Go to the **Settings** menu
3. Select  **Connection to server**
4. Press **Login using QR code**
5. Scan the QR code displayed on this screen`,
      success: 'Login successful!',
      error: 'Error generating QR code: {{error}}',
    },
  },
  nodeDefsTypes: {
    integer: 'Integer',
    decimal: 'Decimal',
    text: 'Text',
    date: 'Date',
    time: 'Time',
    boolean: 'Boolean',
    code: 'Code',
    coordinate: 'Coordinate',
    geo: 'Geospatial',
    taxon: 'Taxon',
    file: 'File',
    entity: 'Entity',
  },

  // ====== App modules and views
  appModules: {
    home: 'Home',
    landing: 'Landing',
    dashboard: 'Dashboard',
    surveyNew: 'New Survey',
    surveys: 'Surveys',
    templateNew: 'New Template',
    templates: 'Templates',
    usersAccessRequest: 'Users Access Requests',
    collectImportReport: 'Collect Import Report',

    surveyInfo: 'Survey Info',
    designer: 'Survey',
    formDesigner: 'Form Designer',
    surveyHierarchy: 'Hierarchy',
    surveyDependencyTree: 'Dependency tree',
    surveyCompare: 'Compare / update from file',
    category: 'Category',
    categories: 'Categories',
    nodeDef: 'Node Definition',
    taxonomy: 'Taxonomy',
    taxonomies: 'Taxonomies',

    data: 'Data',
    record: '$t(common.record)',
    records: '$t(common.record_other)',
    recordValidationReport: 'Record validation report',
    explorer: 'Explorer',
    map: 'Map',
    charts: 'Charts',
    export: 'Data Export',
    import: 'Data Import',
    validationReport: 'Validation report',
    formPreview: 'Form preview',

    users: 'Users',
    user: 'User Profile',
    userPasswordChange: 'Change password',
    userInvite: 'Invite user',
    userNew: 'New User',
    usersSurvey: 'Users list',
    userGroup: 'User Group',
    userGroup_other: 'User Groups',
    userGroupNew: 'New User Group',
    usersList: 'Users list (all)',
    user2FADevice: '2FA device',
    user2FADevice_other: '2FA devices',
    user2FADeviceDetails: '$t(appModules.user2FADevice)',
    user2FADeviceList: '$t(appModules.user2FADevice_other)',

    analysis: 'Analysis',
    chain: 'Chain',
    chain_other: 'Chains',
    virtualEntity: 'Virtual Entity',
    entities: 'Virtual entities',
    virtualEntity_other: '$t(appModules.entities)',
    instances: 'RStudio sessions',

    message: 'Message',
    message_other: '$t(common.messages)',

    systemAdmin: 'System Administration',
    systemDashboard: 'Dashboard',
    systemStatistics: 'Statistics',
    appUsage: 'App Usage',
    jobMonitor: 'Job Monitor',
    systemLogs: 'System Logs',
    authProviders: 'Login Providers',
    authProvider: 'Login Provider',

    help: 'Help',
    about: 'About',
    changelog: 'Changelog',
    whatsNew: "What's new",
    messageNotifications: 'Notifications',
    termsOfService: 'Terms of Service',
    privacyPolicy: 'Privacy Policy',
    userManual: 'User Manual',
  },
  surveyDefsLoader: {
    requireSurveyPublish: 'This section is available only when survey is published',
  },
  surveyDependencyTreeView: {
    dependencyTypesLabel: 'Dependency types',
    dependencyTypes: {
      applicable: 'Applicability',
      defaultValues: 'Default value',
      editable: 'Editable',
      fileName: 'File name',
      itemsFilter: 'Items filter',
      maxCount: 'Max count',
      minCount: 'Min count',
      parentCode: 'Parent code',
      validations: 'Validations',
      visible: 'Visible',
    },
    selectAtLeastOneDependencyType: 'Select at least one dependency type',
    noDependenciesToDisplay: 'No dependencies to display',
  },
  designerView: {
    formPreview: 'Form preview',
  },
  recordView: {
    justDeleted: 'This record has just been deleted',
    sessionExpired: 'Record session has expired',
    errorLoadingRecord: 'Error loading record: {{details}}',
    recordEditModalTitle: 'Record: {{keyValues}}',
    recordNotFound: 'Record not found',
    keyAttributeEditing: {
      lock: 'Lock key attribute editing',
      unlock: 'Allow editing of key attribute',
    },
    qualifierAttributeEditing: {
      lock: 'Lock qualifier attribute editing',
      unlock: 'Allow editing of qualifier attribute',
    },
  },
  dataExplorerView: {
    customAggregateFunction: {
      confirmDelete: 'Delete this custom aggregate function?',
      sqlExpression: 'SQL Expression',
    },
    editRecord: 'Edit record',
  },
  mapView: {
    changeMarkerColor: 'Change marker color',
    createRecord: 'Create new record',
    editRecord: 'Edit record',
    elevation: 'Elevation (m)',
    location: 'Location',
    locationEditInfo: 'Double click on the map or drag the marker to update the location',
    locationNotValidOrOutOfRange: 'Location not valid or out of UTM zone range',
    locationUpdated: 'Location updated',
    samplingPointDataLayerName: 'Sampling point data - level {{level}}',
    samplingPointDataLayerNameLoading: '$t(mapView.samplingPointDataLayerName) (loading...)',
    samplingPointItemPopup: {
      title: 'Sampling Point Item',
      levelCode: 'Level {{level}} code',
    },
    selectedPeriod: 'Selected period',
  },

  mapWorkspace: {
    scenes: {
      tab: 'Sentinel-2',
      title: 'Sentinel-2 scenes',
      menuSearch: 'Search recent Sentinel-2 scenes…',
      intro:
        "Sentinel-2 L2A, 10 m. Searched in the browser from a static STAC GeoParquet index, and drawn straight from each scene's cloud-optimised GeoTIFF. No tile server.",
      area: {
        label: 'Area',
        view: 'Map view',
        plot: 'Selected plot',
        draw: 'Draw area',
        drawAgain: 'Draw again',
      },
      period: {
        label: 'Period',
        hint: 'up to 6 months back',
        months_one: '{{count}} month',
        months_other: '{{count}} months',
      },
      maxCloud: 'Max cloud',
      minCoverage: 'Min coverage',
      percent: '{{value}} %',
      chart: {
        title: 'Clear scenes per month',
        allMonths: 'All months',
        bar_one: '{{month}}: {{count}} scene',
        bar_other: '{{month}}: {{count}} scenes',
      },
      count_one: '{{count}} scene',
      count_other: '{{count}} scenes',
      countInMonth_one: '{{count}} scene in {{month}}',
      countInMonth_other: '{{count}} scenes in {{month}}',
      sort: {
        label: 'Sort',
        newest: 'Newest',
        leastCloud: 'Least cloud',
        mostCoverage: 'Most coverage',
      },
      rowDetails: 'Tile {{tile}} · {{cloud}} cloud · {{coverage}} cover',
      unknownValue: '–',
      thumbnailAlt: 'Preview of the scene of {{date}}',
      addAsLayer: 'Add as layer',
      alreadyOnMap: 'Already on the map',
      useAsBaseMap: 'Use as base map',
      loadingScene: 'Loading the scene…',
      bands: {
        label: 'Bands',
        trueColour: 'True colour (fast, one file)',
        falseColourVegetation: 'False colour, vegetation (B8, B4, B3)',
        swir: 'Short-wave infrared (B12, B8A, B4)',
        note: 'Other band mixes read three files per scene, so they load more slowly.',
      },
      bandsShort: {
        trueColour: 'true colour',
        falseColourVegetation: 'false colour',
        swir: 'SWIR',
      },
      layerName: 'Sentinel-2 {{date}} · {{tile}} · {{bands}}',
      baseLayerName: '{{name}} (base map)',
      messages: {
        drawing: 'Click two opposite corners on the map to draw the area.',
        noPlot: 'Open a plot marker on the map to search around it.',
        noDrawnArea: 'Draw a rectangle on the map to search inside it.',
        tooLarge: 'The area is too large: zoom in until it covers at most {{max}} Sentinel-2 tiles.',
        outside: 'Sentinel-2 tiles only cover latitudes from 80° S to 84° N.',
        error: 'The scene index could not be read.',
        retry: 'Retry',
        searching_one: 'Searching {{count}} tile…',
        searching_other: 'Searching {{count}} tiles…',
        empty: 'No scenes match. Allow more cloud or a longer period.',
        layerError: 'The scene could not be displayed.',
      },
    },
    wms: {
      menuItem: 'Add a WMS / WMTS service…',
      title: 'Add a WMS / WMTS service',
      serviceUrl: 'Service URL',
      serviceUrlPlaceholder: 'https://example.org/geoserver/wms',
      loadLayers: 'Load layers',
      loading: 'Loading…',
      urlHint: 'WMS or WMTS GetCapabilities URL, or an XYZ tile template with {z}/{x}/{y}',
      insecureUrlHint: 'This service uses http: the browser may block its tiles on this https page',
      layersCount: '{{count}} layers',
      layersCount_one: '{{count}} layer',
      layersCount_other: '{{count}} layers',
      webMercatorSupported: 'Web Mercator supported',
      webMercatorMissing: 'No layer in Web Mercator',
      truncated: 'only the first {{max}} layers are listed',
      xyzSummary: 'XYZ tile template · no capabilities needed',
      layersToAdd: 'Layers to add',
      layerNotWebMercator: 'Not available in Web Mercator',
      addAs: 'Add as',
      addAsOverlay: 'Overlay layer',
      addAsOverlayDescription: 'Shown over the base map, listed in the Layers tab',
      addAsBaseMap: 'Base map',
      addAsBaseMapDescription: 'Replaces the base map, listed in the Base map menu',
      displayName: 'Display name',
      displayNameMultiple: 'Each layer keeps its own title',
      imageFormat: 'Image format',
      formatPng: 'PNG (transparent)',
      formatJpeg: 'JPEG (smaller)',
      opacity: 'Opacity',
      attribution: 'Attribution',
      whoSeesIt: 'Who sees it',
      scopeSurvey: 'Everyone in this survey',
      scopeUser: 'Only me',
      submitOverlays: 'Add {{count}} overlays',
      submitOverlays_one: 'Add {{count}} overlay',
      submitOverlays_other: 'Add {{count}} overlays',
      submitBaseMaps: 'Add {{count}} base maps',
      submitBaseMaps_one: 'Add {{count}} base map',
      submitBaseMaps_other: 'Add {{count}} base maps',
      removeSelectedBaseMap: 'Remove selected custom base map',
      hiddenForSession:
        'Layer hidden until the map is reopened: only people who can edit the survey can remove layers shared with everyone',
      errors: {
        fetchLayersFailed: 'Could not load the custom map layers',
        loadFailed: 'Could not load the layers of this service',
        saveFailed: 'Could not save the layers',
        removeFailed: 'Could not remove the layer',
      },
    },
    toolbarLabel: 'Map tools',
    menus: {
      baseMap: 'Base map',
      addData: 'Add data',
      display: 'Display',
      imagery: 'Imagery',
      tools: 'Tools',
    },
    addData: {
      uploadFile: 'Upload KML, KMZ or Shapefile…',
    },
    display: {
      showLocationMarkers: 'Location markers',
      showMarkersLabels: 'Marker labels',
      showUtmGrid: 'UTM grid',
      imageInterpretation: 'Image interpretation',
      showSamplingPolygon: 'Sampling polygon',
      showControlPoints: 'Control points',
      showPlotReferencePoint: 'Plot reference point',
    },
    tools: {
      measureDistance: 'Measure distance',
    },
    quick: {
      zoomToData: 'Zoom to data',
      fullScreen: 'Full screen',
      exitFullScreen: 'Exit full screen',
      noDataToZoom: 'There is no data on the map to zoom to',
    },
    search: {
      label: 'Search the map',
      placeholderFull: 'Record key or coordinates',
      placeholderCompact: 'Coordinates',
      goTo: 'Go to {{coordinates}}',
      invalidCoordinates: 'Coordinates out of range',
      noMatch: 'No record or coordinates match',
      coordinatesHint: 'Type coordinates, e.g. 41.9, 12.5',
    },
    rail: {
      label: 'Map panels',
      close: 'Collapse panel',
      resize: 'Resize panel',
      tabs: {
        layers: 'Layers',
        records: 'Records',
        legend: 'Legend',
      },
      titles: {
        records: 'Records on the map',
      },
      recordsEmpty: 'Show a survey data layer to list its records',
    },
    layers: {
      noSurveyData: 'This survey has no data to show on the map',
      groups: {
        custom: 'Custom (WMS / WMTS)',
        scenes: 'Sentinel-2 scenes',
        uploaded: 'Uploaded files',
      },
      opacity: 'Opacity of {{name}}',
      remove: 'Remove {{name}}',
    },
    legend: {
      marker: 'Record location',
      cluster: 'Group of nearby records',
      samplingPolygon: 'Sampling polygon',
      utmGrid: 'UTM grid',
      addedLayers: 'Added layers',
    },
    status: {
      changeNotation: 'Click to change notation',
      notations: {
        latLon: 'Lat, Lon',
        dms: 'DMS',
        utm: 'UTM',
      },
      zoom: 'Zoom',
      scale: 'Scale',
      recordsInView_one: '{{count}} record in view',
      recordsInView_other: '{{count}} records in view',
    },
    upload: {
      unsupported: 'Unsupported file: choose a KML, KMZ, zipped Shapefile or GeoJSON file',
      tooLarge: 'The file is too large: {{maxSize}} MB at most',
      error: 'The file could not be read: {{details}}',
    },
    measure: {
      measureArea: 'Measure area',
      barLabel: 'Measure',
      modes: {
        distance: 'Distance',
        area: 'Area',
      },
      hint: 'Click to add points, double-click to finish',
      units: 'Units',
      unitOptions: {
        auto: 'Automatic',
        m: 'Meters (m)',
        km: 'Kilometers (km)',
        m2: 'Square meters (m²)',
        ha: 'Hectares (ha)',
        km2: 'Square kilometers (km²)',
      },
      unitSymbols: {
        m: 'm',
        km: 'km',
        m2: 'm²',
        ha: 'ha',
        km2: 'km²',
      },
      perimeter: 'Perimeter {{value}}',
      done: 'Done',
    },
    screenshot: {
      quickButton: 'Screenshot',
      title: 'Map screenshot',
      capture: 'Capture',
      captureView: 'Current view',
      capturePlot: 'Fit to plot',
      include: 'Include',
      includeData: 'Markers and measurements',
      includeScale: 'Scale bar and north arrow',
      includeStamp: 'Plot, date, coordinates, base map',
      saveTo: 'Save to',
      targetRecord: 'Attach to a plot record',
      targetRecordHint: 'Saved in an image attribute',
      targetFile: 'Download only',
      targetFileHint: 'PNG file on this computer',
      plot: 'Plot record',
      attribute: 'Image attribute',
      fileName: 'File name',
      mobileNote:
        'Only image attributes of the plot are listed. Field teams see this image in Arena Mobile once the record is downloaded to their device.',
      noPlots:
        'No plots in the map view. To attach the image to a plot record, show a location layer in the Layers tab and move the map to a plot.',
      noImageAttributes:
        'This plot has no editable image attribute allowing screen captures (enable "Allow saving screen capture in map view" in the form designer).',
      previewLoading: 'Preparing the preview…',
      previewAlt: 'Preview of the map screenshot',
      alsoDownload: 'Also download',
      downloadPng: 'Download PNG',
      saving: 'Saving…',
      replace: 'Replace',
      keep: 'Keep the current image',
      confirmReplace: 'This attribute already holds the image "{{fileName}}". Replace it with the screenshot?',
      saved: 'Screenshot saved to {{plot}} › {{attribute}}. Field teams get it on their next records download.',
      savedPending: 'Screenshot sent to {{plot}}. The record is still being updated: check it in a moment.',
      notices: {
        mapHidden: 'The map is hidden on this screen. Close the side panel or widen the window, then try again.',
        tilesMissing: 'Map tiles left out (their server does not allow it, or they did not load): {{count}}',
        equalEarth: 'The Equal Earth base map cannot be captured. Choose another base map in the Base map menu.',
      },
      errors: {
        captureFailed: 'Could not capture the map: {{details}}',
        cannotEditRecord: 'You cannot edit this record (or the survey is not published).',
        fileTooLarge: 'The image is {{size}} MB, above the {{limit}} MB allowed for this attribute.',
        quotaExceeded: 'Not enough free file space in this survey for the image.',
        plotNotFound: 'The plot was not found in the record. It may have been deleted.',
        saveFailed: 'The screenshot was not saved: {{details}}',
        fileNameRequired: 'Enter a file name.',
        rowNotConfirmed:
          'The new row for the image was not confirmed in time, so the screenshot was not saved. Check the record before trying again.',
        notApplicable: 'The image cannot be added: the attribute is not applicable in this plot.',
        clearsOtherValues:
          'The screenshot was not saved: adding it would clear values in other fields of the record. Add it from the record editor instead.',
      },
    },
  },

  samplingPolygonOptions: {
    circle: 'Circle',
    controlPointOffsetEast: 'Reference Point Offset East (m)',
    controlPointOffsetNorth: 'Reference Point Offset North (m)',
    lengthLatitude: 'Length Latitude (m)',
    lengthLongitude: 'Length Longitude (m)',
    numberOfControlPoints: 'Number of Control Points',
    numberOfPointsEast: 'Number of Control Points East',
    numberOfPointsNorth: 'Number of Control Points North',
    offsetEast: 'Offset East (m)',
    offsetNorth: 'Offset North (m)',
    radius: 'Radius (m)',
    rectangle: 'Rectangle',
    samplingPolygon: 'Sampling Polygon',
    shape: 'Shape',
  },

  surveysView: {
    chains: 'Chains',
    confirmUpdateSurveyOwner: `Change the owner of the survey "{{surveyName}}" into "{{ownerName}}"?`,
    cycles: 'Cycles',
    datePublished: 'Date published',
    editUserExtraProps: 'Edit user extra properties',
    editUserExtraPropsForSurvey: 'Edit user extra properties for survey "{{surveyName}}"',
    filter: 'Filter',
    filterPlaceholder: 'Filter by name, label or owner',
    languages: 'Languages',
    nodes: 'Nodes',
    noSurveysMatchingFilter: 'No surveys matching the specified filter',
    onlyOwn: 'Only own surveys',
    records: 'Records',
    recordsCreatedWithMoreApps: 'Records created with more apps:',
    status: {
      published: 'Published',
      draft: 'Draft',
      'published-draft': 'Published/Draft',
    },
  },
  usersAccessRequestView: {
    status: {
      ACCEPTED: 'Accepted',
      CREATED: 'Pending',
      SELF_REGISTERED: 'Self-registered',
    },
    acceptedBy: 'Accepted by',
    dateAccepted: 'Date accepted',
    createdSurvey: 'Created survey',
    registrationComplete: 'Registration complete',
    acceptRequest: {
      accept: 'Accept',
      acceptRequestAndCreateSurvey: 'Accept request and create survey',
      confirmAcceptRequestAndCreateSurvey:
        'Accept the access request for **{{email}}** as **{{role}}** and create a new survey **{{surveyName}}**?',
      error: 'Error accepting the access request: {{error}}',
      requestAcceptedSuccessfully: 'Access request accepted successfully. $t(common.emailSentConfirmation)',
      surveyLabelInitial: '(Change survey name and label as needed)',
      surveyName: 'Survey Name',
      newSurvey: 'New survey',
      requestDetails: 'Request details',
      template: 'Template',
    },
  },
  userView: {
    scale: 'Scale',
    rotate: 'Rotate',
    dragAndDrop: 'Drop an image above or',
    upload: 'Upload',
    remove: 'Remove the profile picture?',
    sendNewInvitation: 'Send new invitation',
    removeFromSurvey: 'Remove from survey',
    confirmRemove: 'Are you sure you want to revoke access to {{user}} from survey {{survey}}?',
    removeUserConfirmation: 'User {{user}} has been removed from survey {{survey}}',
    maxSurveysUserCanCreate: 'Max surveys user can create',
    preferredUILanguage: {
      label: 'Preferred UI language',
      auto: 'Automatically detected ({{detectedLanguage}})',
    },
    newPassword: 'Password',
    confirmPassword: 'Confirm password',
    manageTwoFactorDevices: {
      label: 'Manage 2FA',
      title: 'Manage Two-Factor Authentication Devices',
    },
  },
  userPasswordChangeView: {
    changingPasswordForUser: 'Changing password for user: {{user}}',
    oldPassword: 'Old password',
    newPassword: 'New password',
    confirmPassword: 'Confirm new password',
    changePassword: 'Change password',
    passwordChangedSuccessfully: 'Password changed successfully!',
    notAuthorizedToChangePasswordOfAnotherUser: 'You are not authorized to change the password of another user',
  },
  userInviteView: {
    confirmInviteSystemAdmin: 'Invite the user {{email}} as System Administrator?',
    confirmInviteSystemAdmin_other: 'Invite the users {{email}} as System Administrators?',
    emailSentConfirmationWithSkippedEmails: `$t(common.emailSentConfirmation)

    $t(userInviteView.skippedEmailsNotice)`,
    skippedEmailsNotice: `{{skppedEmailsCount}} addresses have been skipped (they have been already invited to this survey previously): {{skippedEmails}}`,
    invalidEmailsWarning: `The email address {{emails}} could not be reached and may not exist. It has been kept in the list below: please correct it or remove it and try inviting again.`,
    invalidEmailsWarning_other: `The email addresses {{emails}} could not be reached and may not exist. They have been kept in the list below: please correct or remove them and try inviting again.`,
    groupPermissions: {
      label: 'Permissions',
      systemAdmin: `
        <li>Full system access rights</li>`,
      surveyManager: `
        <li>Surveys: 
          <ul>
            <li>create</li>
            <li>clone</li>
            <li>edit own surveys</li>
            <li>delete own surveys</li>
          </ul>
        </li>
        <li>Users:
          <ul>
            <li>invite users to own surveys</li>
          </ul>
        </li>
        $t(userInviteView.groupPermissions.dataAnalyst)`,
      surveyAdmin: `
        <li>Surveys: 
          <ul>
            <li>clone</li>
            <li>edit own surveys</li>
            <li>delete own surveys</li>
          </ul>
        </li>
        <li>Users:
          <ul>
            <li>invite users to own surveys</li>
          </ul>
        </li>
        $t(userInviteView.groupPermissions.dataAnalyst)`,
      surveyEditor: `
        <li>Surveys: 
          <ul>
            <li>edit own surveys</li>
          </ul>
        </li>
        $t(userInviteView.groupPermissions.dataAnalyst)`,
      dataAnalyst: `
        <li>Data: 
          <ul>
            $t(userInviteView.groupPermissions.dataCleanserData)
            <li>access Map tool</li>
          </ul>
        </li>
        <li>Analysis:
          <ul>
            <li>full access rights to all tools</li>
          </ul>
        </li>`,
      dataCleanser: `
        <li>Data: 
          <ul>
            $t(userInviteView.groupPermissions.dataCleanserData)
          </ul>
        </li>`,
      dataCleanserData: `
        $t(userInviteView.groupPermissions.dataEditorData)
        <li>access data Validation tools</li>
        <li>submit records to “Analysis” phase</li>`,
      dataEditor: `
        <li>Data: 
          <ul>$t(userInviteView.groupPermissions.dataEditorData)</ul>
        </li>`,
      dataEditorData: `
        <li>add new records (own surveys)</li>
        <li>edit existing records (own surveys)</li>
        <li>submit records to “Cleansing” phase</li>`,
      surveyGuest: `
        <li>Data: 
          <ul>
            <li>view the records (own surveys), without editing them</li>
          </ul>
        </li>`,
    },
    messageOptional: 'Message (optional)',
    messageInfo: `The message will appear in the email sent to the user. 
It can be simple text or Markdown language (https://www.markdownguide.org).`,
    sendInvitation: 'Send invitation',
    surveyNotPublishedWarning: `**Warning**: survey is not published.
      Users can be invited only with the roles of ***$t(auth:authGroups.systemAdmin.label)*** and ***$t(auth:authGroups.surveyAdmin.label)***.
      If you want to invite users with other roles you should first publish the survey.`,
    typeEmail: 'Type an email address, then press the Add button',
  },
  user: {
    mapApiKeys: {
      title: 'Map API Keys',
      mapProviders: {
        planet: 'Planet',
      },
      keyIsCorrect: 'This API key is valid',
      keyIsNotCorrect: 'This API key is NOT valid',
    },
    title: 'Title',
    titleValues: {
      mr: 'Mr',
      ms: 'Ms',
      preferNotToSay: 'Prefer not to say',
    },
  },
  chainView: {
    baseUnit: {
      confirmDelete: 'By deleting the base unit, you will uncheck all "area-based variable" selections. Continue?',
    },
    downloadSummaryJSON: 'Download Summary (JSON)',
    mauFile: {
      upload: 'Upload MAU.zip',
      download: 'Download MAU.zip',
      delete: 'Delete MAU.zip',
      confirmCycleAssociation:
        'The MAU.zip file will be associated to the current cycle ({{cycle}}). Do you want to continue?',
      confirmReplace: 'A MAU.zip file has already been uploaded for this chain. Do you want to replace it?',
      confirmDelete: 'Delete the MAU.zip file uploaded for this chain?',
      uploadComplete: 'MAU.zip file uploaded successfully',
      deleteComplete: 'MAU.zip file deleted',
      invalidFileExtension: 'Please select a .zip file',
    },
    phase1Category: '1st phase category',
    phase1CategoryInfo: 'Select the category that contains the first-phase samples.',
    phase2JoinEntity: {
      label: 'Join entity (2nd phase)',
      info: 'Entity used to join the base unit with the 1st phase category: the base unit entity itself, or one of its parent entities.',
    },
    phase2AsSamplingPointData: {
      label: 'Join by using Sampling Point Data linkage',
      info: 'The second-phase entity key(s) are read from the Sampling Point Data table, which is the same table used for the first phase.',
    },
    phase1JoinAttribute: {
      label: 'Join attribute (1st phase)',
      info: 'Select the column of the $t(chainView.phase1Category) table (an extra property, or "code") used to join it with the 2nd phase join entity.',
    },
    phase2JoinAttribute: {
      label: 'Join attribute (2nd phase)',
      info: `Select the attribute (of 2nd phase entity) to join with 1st phase table; its value is matched against the previous 1st phase join attribute.`,
    },
    formLabel: 'Processing chain label',
    formName: 'Processing chain name',
    nameDuplicateNotSaved:
      'The name "{{name}}" is already used by another processing chain, so it has not been saved: change it before leaving the editor.',
    createChain: {
      dialogTitle: 'New processing chain',
    },
    basic: 'Basic',
    records: 'Records',
    recordsInStepCount: '{{step}}: {{recordsCount}}',
    submitOnlyAnalysisStepDataIntoR: 'Submit only analysis step data to RStudio',
    submitOnlySelectedRecordsIntoR: 'Submit only selected records to RStudio',
    includeEntitiesWithoutData: 'Include entities without data',
    cannotStartRStudio: {
      common: 'Cannot start RStudio',
      noRecords: '$t(chainView.cannotStartRStudio.common): there are no records to submit',
      surveyNotPublished: '$t(chainView.cannotStartRStudio.common): publish the survey first',
    },
    nonResponseBiasCorrection: 'Non-response bias correction',
    nonResponseBiasCorrectionInfo: `To implement Weighting Class Adjustment method, add 'design_psu' and 'design_ssu' into the stratum category table as extra numeric properties`,
    pValue: 'P-value',
    resultsBackFromRStudio: 'Results read back from RStudio',
    resultsBackFromRStudioInfo: `Enable this option if the result attributes calculated in RStudio should be imported back into the Arena server.
This might be a slow process.`,
    samplingDesign: 'Sampling Design',
    samplingDesignDetails: 'Sampling Design Details',
    samplingStrategyLabel: 'Sampling strategy',
    samplingStrategy: {
      simpleRandom: 'Simple Random Sampling',
      systematic: 'Systematic Sampling',
      stratifiedRandom: 'Stratified Random Sampling',
      stratifiedSystematic: 'Stratified Systematic Sampling',
      twoPhase: 'Two-Phase Sampling',
    },
    statisticalAnalysis: {
      header: 'Statistical analysis',
      entityToReport: 'Entity to report',
      entityWithoutData: 'The entity {{name}} has no data',
      filter: 'Filter (R script)',
      reportingMethod: 'Reporting method',
      reportingMethods: {
        dimensionsCombined: 'Combination of dimensions',
        dimensionsSeparate: 'Dimensions separately',
      },
      reportingArea: 'Total reporting area (ha) (Optional)',
      reportingAreaInfo: `With stratified sampling, give areas of strata within the stratum attribute's category table (column name 'area')`,
    },
    stratumAttribute: 'Stratum attribute',
    stratumAttributeInfo: 'Select the variable used to stratify the sample.',
    stratumAttribute2ndPhaseInfo:
      'Select the variable used to sub-stratify the first-phase sample before drawing the final, detailed subsample. Only attributes whose name also appears as a column of the 1st phase category are shown.',
    postStratificationAttribute: 'Post stratification attribute',
    areaWeightingMethod: 'Area Weighting Method',
    clusteringEntity: 'Clustering entity',
    clusteringEntityInfo:
      'The entity defining primary sampling units. Note: This is used exclusively for cluster analysis within the R survey package framework.',
    clusteringOnlyVariances: 'Clustering only for variances',
    errorNoLabel: 'Chain should have a valid Label',
    dateExecuted: 'Date executed',
    deleteChain: 'Delete chain',
    deleteConfirm: `Delete this processing chain?
    
$t(common.cantUndoWarning)`,
    deleteComplete: 'Processing chain deleted',
    cloneFromAnotherSurvey: 'Clone from another survey',
    cloneFromAnotherSurveyDialog: {
      title: 'Clone chain from another survey',
      sourceSurvey: 'Source survey',
      sourceChain: 'Source chain',
      entityCheck: 'Entity compatibility',
      entityMissing: 'missing in target survey',
      skipMissingEntities: 'Skip analysis attributes for entities missing in the target survey',
      noAnalysisAttributes: 'This chain has no analysis attributes',
      cloneComplete: 'Chain cloned successfully',
      missingEntities: 'Cannot clone: the following entities do not exist in the target survey: {{entities}}',
    },
    cannotSelectNodeDefNotBelongingToCycles: `The node definition "{{label}}" cannot be selected because it doesn't belong to all cycles of the processing chain`,
    cannotSelectCycle: 'This cycle cannot be selected because some node definitions do not belong to this cycle',
    copyRStudioCode: `#### You are about to open an RStudio Server ####  

##### Click the OK button and these commands will be copied to your clipboard. #####  

###### RStudio Server will be opened; once the RStudio console is active, paste and run the following lines to import the chain code: ######  

{{rStudioCode}}
`,
    copyRStudioCodeLocal: `#### Processing chain to RStudio ####  

###### Click the OK button and these commands will be copied to your clipboard. ######  

###### Start RStudio in your machine (you should have package 'rstudioapi' installed). ######  

###### Once the RStudio console is active, paste and run the following lines to import the chain code: ######  


{{rStudioCode}}

`,
    entities: {
      new: 'Virtual entity',
    },
    reportingDataCategory: 'Category table name',
    reportingDataAttribute: 'Attribute for {{level}}',
    reportingDataTableAndJoinsWithAttributes: 'Reporting data table and joins with attributes',
    showSamplingAttributes: 'Show sampling attributes',
  },
  instancesView: {
    title: '$t(appModules.instances)',
    terminate: 'Terminate',
    noSessionRunning: 'No RStudio session is running.',
    noSessionRunningHint: 'Start one from a processing chain, using the RStudio button.',
  },
  chain: {
    quantitative: 'Quantitative',
    categorical: 'Categorical',
    addQuantitative: 'Add quantitative attribute',
    addCategorical: 'Add categorical attribute',
    emptyNodeDefs: '$t(validationErrors:analysis.analysisNodeDefsRequired)',
    entityExcludedInRStudioScripts:
      'the entity and all the related result variables will be excluded in the RStudio scripts',
    entityWithoutData: 'Entity {{name}} has no data; $t(chain.entityExcludedInRStudioScripts)',
    entityNotInCurrentCycle:
      'Entity {{name}} is not available in the selected cycle; $t(chain.entityExcludedInRStudioScripts)',
    error: {
      invalidToken: 'Invalid or expired token',
    },
  },
  itemsTable: {
    unused: 'Unused',
    noItemsAdded: 'No items added',
    selectedItemsCount: '{{count}} item selected',
    selectedItemsCount_other: '{{count}} items selected',
  },
  expression: {
    areaOfInterestNotFound: 'Area of interest "{{name}}" not found: define it in Survey info → Map',
    functionHasTooFewArguments: 'Function {{fnName}} requires at least {{minArity}} arguments (got {{numArgs}})',
    functionHasTooManyArguments: 'Function {{fnName}} only accepts at most {{maxArity}} arguments (got {{numArgs}})',
    identifierNotFound: 'Attribute or entity "{{name}}" not found',
    invalid: 'Invalid expression: {{details}}',
    invalidAttributeValuePropertyName: 'Invalid attribute value property name: {{attributeName}}.{{propName}}',
    invalidCategoryExtraProp: 'Invalid extra property name: {{propName}}',
    invalidCategotyName: 'Invalid category name: {{name}}',
    invalidTaxonomyExtraProp: 'Invalid taxonomy extra property name: {{propName}}',
    invalidTaxonomyName: 'Invalid taxonomy name: {{name}}',
    invalidTaxonVernacularNameLanguageCode: 'Invalid taxon vernacular name language code: {{vernacularLangCode}}',
    missingFunctionParameters: 'Missing function parameters',
    notSupported: 'Expression not supported: check its syntax (e.g. a missing operator between two values)',
    undefinedFunction: 'Undefined function: {{name}}',
  },

  // ====== Help views
  helpView: {
    about: {
      text: `
About
========

$t(common.appNameFull)
--------

 * Developed by: $t(links.openforis)
 * Version: {{version}}
 * Website: $t(links.openforisArenaWebsite)
 * Arena video tutorials in FAO elearning Academy: $t(links.arenaVideoTutorialsInFaoElearningAcademy)
 * Arena video tutorials in YouTube: $t(links.arenaVideoTutorialsInYouTube)
 * Support Forum: $t(links.supportForum)
 * Arena in GitHub: $t(links.arenaInGitHub)
 * Arena R Scripts in GitHub: $t(links.arenaRScriptsInGitHub)
`,
    },
    changelog: {
      title: '$t(appModules.changelog)',
    },
  },

  // ====== Survey views
  languagesEditor: {
    languages: 'Language(s)',
  },
  importTemplate: {
    download: 'Download',
    fileFormat: 'File format',
    fileFormatInfo: 'Format of the table of the template: CSV (text file, comma separated values) or Excel (.xlsx).',
    fileFormats: {
      csv: 'CSV',
      xlsx: 'Excel',
    },
    templateType: 'Template',
    withImages: 'Include images',
    withImagesInfo:
      'Downloads a ZIP file with the table and an images folder: the table gets the columns of the images (file name, picture type, caption and credit), with example images.',
  },
  taxonomy: {
    header: 'Taxonomy',
    createTaxonomy: {
      dialogTitle: 'New taxonomy',
    },
    cantBeDeleted: `$t(common.cantBeDeletedUsedItem, {'item': 'taxonomy'})`,
    confirmDelete: 'Delete the taxonomy {{taxonomyName}}?\n$t(common.cantUndoWarning)',
    cloneFromAnotherSurvey: {
      title: 'Clone Taxonomy From Another Survey',
      sourceSurvey: 'Source survey',
      sourceTaxonomy: 'Source taxonomy',
      loadingSurveys: 'Loading surveys...',
      noSurveysAvailable: 'No surveys available',
      selectSurveyFirst: 'Select a survey first',
      loadingTaxonomies: 'Loading taxonomies...',
      noTaxonomiesAvailable: 'No taxonomies available in the selected survey',
    },
    edit: {
      nameDuplicateNotSaved:
        'The name "{{name}}" is already used by another taxonomy, so it has not been saved: change it before leaving the editor.',
      taxonomyListName: 'Taxonomy list name',
      taxaNotImported: 'Taxa not imported',
      family: 'Family',
      genus: 'Genus',
      scientificName: '$t(surveyForm:nodeDefTaxon.scientificName)',
      synonym: 'Synonym / Latin',
      importMissingPublishedTaxa:
        '{{count}} published taxon/taxa not found in the imported file: left unchanged, after the imported ones. Codes: {{codes}}',
      importMissingPublishedTaxaTruncated: '$t(taxonomy.edit.importMissingPublishedTaxa) (+{{extra}} more)',
      addTaxon: 'Add taxon',
      deleteTaxonConfirm: 'Delete the taxon {{code}} - {{scientificName}}?\n$t(common.cantUndoWarning)',
      filterTaxa: 'Filter',
      filterTaxaInfo:
        'Shows only the taxa whose code, family, genus, scientific name or vernacular name contains the typed text (case insensitive). While the taxa are filtered they cannot be moved up or down: use Position in the taxon form.',
      noTaxaMatchingFilter: 'No taxa matching the filter',
      importTemplate: {
        templateTypeInfo:
          'Specific: the columns of this taxonomy (its vernacular languages and extra properties). Generic: example columns (synonym, some vernacular languages and extra properties) to adapt to any taxonomy.',
        templateTypes: {
          generic: 'Generic',
          specific: 'Specific to this taxonomy',
        },
      },
      sortTaxa: 'Sort',
      sortTaxaBy: {
        code: 'By code',
        scientificName: 'By scientific name',
      },
      sortTaxaConfirm: {
        code: 'Sort all taxa by code? The predefined taxa (Unknown, Unlisted) stay at the end.',
        scientificName: 'Sort all taxa by scientific name? The predefined taxa (Unknown, Unlisted) stay at the end.',
      },
      vernacularLanguages: {
        confirmDeleteWithNames:
          'Remove the language {{language}}? {{count}} vernacular name(s) in this language will be deleted.\n$t(common.cantUndoWarning)',
        confirmDelete: 'Remove the language {{language}}?',
        empty: 'No languages',
        info: 'Languages of the vernacular names of the taxa. A language used by published vernacular names cannot be removed; the unpublished ones are deleted with it.',
        title: 'Vernacular languages',
      },
      taxonEditor: {
        addVernacularName: 'Add name',
        deleteVernacularName: 'Delete name',
        vernacularNamePublished: 'Published name: it can be renamed but not deleted',
        codePublished: 'The code of a published taxon cannot be changed',
        position: 'Position',
        title: 'Taxon',
        titleNew: 'New taxon',
        vernacularNames: 'Vernacular names',
      },
    },
    taxaCount: 'Taxa count',
    vernacularNameLabel: 'Vernacular name label',
  },
  categoryList: {
    batchImport: 'Import categories in batch (from ZIP)',
    batchImportCompleteSuccessfully: `{{importedCategories}} categories imported successfully!
{{insertedCategories}} new
{{updatedCategories}} updated`,
    cloneFromAnotherSurvey: {
      title: 'Clone Category From Another Survey',
      sourceSurvey: 'Source survey',
      sourceCategory: 'Source category',
      loadingSurveys: 'Loading surveys...',
      noSurveysAvailable: 'No surveys available',
      selectSurveyFirst: 'Select a survey first',
      loadingCategories: 'Loading categories...',
      noCategoriesAvailable: 'No categories available in the selected survey',
    },
    itemsCount: 'Items count',
    structure: 'Structure',
    types: {
      flat: 'Flat',
      hierarchical: 'Hierarchical',
      reportingData: 'Reporting Data',
      geoPackage: 'GeoPackage',
      samplingPointData: 'Sampling Point Data',
    },
  },
  itemImages: {
    title: 'Images',
    add: 'Add image',
    addHint: 'Click, drop or paste an image (JPEG, PNG or WebP). It is resized automatically before upload.',
    caption: 'Caption',
    credit: 'Credit',
    creditPlaceholder: 'Photographer, license...',
    delete: 'Delete image',
    deleteConfirm: 'Delete this image?',
    download: 'Download image',
    enlarge: 'Click to enlarge',
    errors: {
      formatNotSupported: 'Format not supported: use JPEG, PNG or WebP (HEIC photos must be converted first)',
      maxCountReached: 'Maximum number of images reached ({{maxCount}})',
      originalTooBig: 'The file is too big ({{size}}): the maximum is {{maxSize}}',
      readError: 'The image could not be read',
    },
    maxCount: 'Max images per item',
    pictureType: 'Picture type',
    pictureTypes: {
      wholePlant: 'Whole tree / plant',
      leaf: 'Leaf',
      bark: 'Bark',
      flower: 'Flower',
      fruit: 'Fruit',
      seed: 'Seed',
      general: 'General',
      detail: 'Detail',
      other: 'Other',
    },
    quality: 'Image quality',
    qualities: {
      standard: 'Standard (1280 px, ~200 KB)',
      compact: 'Compact (800 px, ~80 KB)',
    },
    settingsTitle: 'Item images',
    uploading: 'Uploading image...',
    viewerTitle: 'Images of {{item}}',
  },
  categoryEdit: {
    importTemplate: {
      templateTypeInfo:
        'Specific: the columns of this category (its levels, the survey languages and its extra properties). Generic: example columns (three levels and some extra properties) to adapt to any category. Sampling point data: example columns of the sampling point data (three levels and the location coordinates), without images.',
      templateTypes: {
        generic: 'Generic',
        samplingPointData: 'Sampling point data',
        specific: 'Specific to this category',
      },
    },
    header: 'Category',
    nameDuplicateNotSaved:
      'The name "{{name}}" is already used by another category, so it has not been saved: change it before leaving the editor.',
    addLevel: 'Add level',
    categoryName: 'Category name',
    cantBeDeleted: `$t(common.cantBeDeletedUsedItem, {'item': 'category'})`,
    cantBeDeletedLevel: `$t(common.cantBeDeletedUsedItem, {'item': 'category level'})`,
    confirmDelete: 'Delete the category {{categoryName}}?\n$t(common.cantUndoWarning)',
    confirmDeleteEmptyCategory: 'The category is **empty** and will be deleted. Continue?',
    confirmDeleteLevel: `Delete the category level '{{levelName}}' with all items?\n$t(common.cantUndoWarning)`,
    confirmDeleteItem: `Delete the item?

$t(common.cantUndoWarning)`,
    confirmDeleteItemWithChildren: `Delete the item with all children?

$t(common.cantUndoWarning)`,
    convertToReportingDataCategory: {
      buttonLabel: 'Convert to Reporting Data',
      confirmMessage: `Convert this category to a Reporting Data category?

Levels will be renamed into level_1, level_2... level_N and an extra 'area' property will be added to the items.`,
    },
    convertToSimpleCategory: {
      confirmMessage: `Convert this Reporting Data category to a simple category?`,
    },
    convertToSamplingPointDataCategory: {
      buttonLabel: 'Convert to Sampling Point Data',
      confirmMessage: `Convert this category to the Sampling Point Data category?

The category will be renamed to '${samplingPointDataCategoryName}' and a '${locationItemExtraDefName}' extra property will be added to the items.`,
    },
    convertToGeoPackageCategory: {
      buttonLabel: 'Convert to GeoPackage category',
      confirmMessage: `Convert this category to a GeoPackage category?

A '${locationItemExtraDefName}' extra property will be added to the items.`,
    },
    convertGeoPackageCategoryToSimple: {
      buttonLabel: 'Convert to simple category',
      confirmMessage: `Convert this GeoPackage category to a simple category?

The '${locationItemExtraDefName}' extra property will be unlocked, so it can be renamed, retyped or deleted like any other extra property. Its data is not affected.`,
    },
    convertSamplingPointDataCategoryToSimple: {
      buttonLabel: 'Convert to simple category',
      confirmMessage: `Convert this Sampling Point Data category to a simple category?

The category name will be cleared (you'll need to give it a new name), and the '${locationItemExtraDefName}' extra property will be unlocked, so it can be renamed, retyped or deleted like any other extra property. Its data is not affected.`,
    },
    geoPackageCategory: 'This category has geo capabilities',
    geoPackageCategoryInfo: `This category has an extra property called '${locationItemExtraDefName}', which allows it to be exported as a GeoPackage file.`,
    samplingPointDataCategoryType: 'This is the Sampling Point Data category',
    samplingPointDataCategoryTypeInfo: `This is a predefined category for sampling point data. It has an extra property called '${locationItemExtraDefName}', which allows it to be exported as a GeoPackage file.`,
    samplingPointDataCategoryLocationMissing: `The '${locationItemExtraDefName}' extra property is missing`,
    createCategory: {
      dialogTitle: 'New category',
      menuLabel: 'Add category',
      simple: 'Simple category',
      otherTypes: 'More category types',
    },
    createSamplingPointDataCategory: {
      buttonLabel: 'Sampling Point Data category',
      description: 'Predefined category for sampling point data, including a location field for each item.',
      message: `Create a new Sampling Point Data category?

A '${locationItemExtraDefName}' extra property will be added to the items.`,
    },
    createGeoPackageCategory: {
      buttonLabel: 'Category with geo capabilities',
      description: 'Adds a location field to items, so the category can be exported as a GeoPackage file.',
      message: `Create a new category with geo capabilities?

A '${locationItemExtraDefName}' extra property will be added to the items.`,
    },
    deleteItem: 'Delete item',
    level: {
      title: 'Level {{levelPosition}}',
      noItemsDefined: 'No items defined',
      selectItemFromPreviousLevel: 'Select an item from the previous level',
    },

    importSummary: {
      columnTypeImage: 'Image {{index}}',
      imagesInfo:
        '{{count}} image files found in the ZIP file: the images of the items will be replaced by the ones in the file (items with empty image columns will have no images).',
      imagesInfoNoColumns: 'The ZIP file has no image columns: the images of the items will be kept.',
      columns: 'Column',
      columnTypeSummary: 'Level {{level}} $t(categoryEdit.importSummary.columnType.{{type}})',
      columnTypeExtra: '$t(extraProp.label)',
      columnTypeDescription: 'Description ({{language}})',
      columnTypeLabel: 'Label ({{language}})',
      columnType: {
        code: 'code',
        description: 'description',
        label: 'label',
        extra: '$t(extraProp.label)',
      },
      dataType: 'Data Type',
      title: 'Category import summary',
    },
    reportingData: 'Reporting data',
    exportToGeoPackage: 'Export to GeoPackage',
    exportToGeoPackageSkippedItems: '{{count}} item(s) without a valid location were skipped.',
    generateSamplingPointDataWhisp: {
      buttonLabel: 'Generate Whisp analysis',
      confirmMessage: `Generate the Whisp analysis for all the sampling points?

- every sampling point with a location will be sent to Open Foris Whisp for the analysis
- the results will be combined with the sampling point data and stored in the category '${samplingPointDataWhispCategoryName}'
- if the category '${samplingPointDataWhispCategoryName}' already exists, its content will be replaced
- the analysis runs in the background and it can take several minutes, depending on the number of sampling points`,
    },
  },
  extraProp: {
    label: 'Extra property',
    label_other: 'Extra properties',
    addExtraProp: 'Add extra property',
    dataTypes: {
      geometryPoint: 'Geometry Point',
      number: 'Number',
      text: 'Text',
    },
    editor: {
      title: 'Edit $t(extraProp.label_other)',
      confirmDelete: 'Delete the extra property "{{name}}"?',
      confirmSave: `Save the changes to the extra properties definitions?

  **Warnings**:

  {{warnings}}`,
      warnings: {
        nameChanged: 'Name changed from {{nameOld}} to {{nameNew}}',
        dataTypeChanged: 'Data type changed from {{dataTypeOld}} to {{dataTypeNew}}',
      },
    },
    name: 'Property {{position}} name',
    value: 'Value',
  },
  record: {
    ancestorNotFound: 'Ancestor node not found in record',
    keyDuplicate: 'Duplicate record key',
    oneOrMoreInvalidValues: 'One or more values are invalid',
    uniqueAttributeDuplicate: 'Duplicate value',

    attribute: {
      customValidation: 'Invalid value',
      uniqueDuplicate: 'Duplicate value',
      valueInvalid: 'Invalid value',
      valueRequired: 'Required value',
    },
    entity: {
      keyDuplicate: 'Duplicate entity key',
    },
    nodes: {
      count: {
        invalid: '{{nodeDefName}} nodes must be exactly {{count}}',
        maxExceeded: '{{nodeDefName}} nodes must be less than or equal to {{maxCount}}',
        minNotReached: '{{nodeDefName}} nodes must be more than or equal to {{minCount}}',
      },
    },
  },

  // ====== Common components
  expressionEditor: {
    and: 'AND',
    or: 'OR',
    group: 'Group ()',
    var: 'Variable',
    ancestorEntities: 'Ancestor entities',
    node: 'Node (attribute or entity)',
    const: 'Constant value',
    call: 'Function',
    operator: 'Operator',

    geoCoordinateAtDistanceEditor: {
      coordinateAttributeOrigin: 'Coordinate attribute origin',
      distanceAttribute: 'Distance attribute',
      bearingAttribute: 'Bearing attribute',
    },
    areaOfInterestEditor: {
      areaOfInterest: 'Area of interest',
      areasOfInterestNotDefined: 'No areas of interest defined yet: define them in Survey info → Map',
    },
    coordinateAttribute: 'Coordinate attribute',
    coordinateAttributeWithPosition: 'Coordinate attribute {{position}}',

    dateTimeDiffEditor: {
      firstDateAttribute: 'First date attribute',
      firstTimeAttribute: 'First time attribute',
      secondDateAttribute: 'Second date attribute',
      secondTimeAttribute: 'Second time attribute',
    },
    error: {
      selectOneVariable: 'Please select one variable',
    },

    header: {
      editingExpressionForNodeDefinition: 'Editing {{qualifier}} expression for "{{nodeDef}}"',
      editingFunctionForNodeDefinition: 'Editing function "{{functionName}}" for "{{nodeDef}}"',
    },

    qualifier: {
      'default-values': 'default value',
      'default-values-apply-if': 'default value apply if',
      'editable-if': 'editable if',
      'max-count': 'max count',
      'min-count': 'min count',
      'relevant-if': 'relevant if',
      validations: 'validation rule',
      'validations-apply-if': 'validation rule apply if',
      'visible-if': 'visibility',
    },

    selectAFunction: 'Select a function',

    valueType: {
      constant: 'Constant',
      expression: 'Expression',
    },
  },
  urls: {
    openforisWebsite: 'https://www.openforis.org',
    openforisArenaWebsite: '$t(urls.openforisWebsite)/arena',
    supportForum: 'https://openforis.support',
  },
  links: {
    openforis: `<a href="$t(urls.openforisWebsite)" target="_blank" rel="noopener noreferrer">$t(common.openForis)</a>`,
    openforisArenaWebsite: `<a href="$t(urls.openforisArenaWebsite)" target="_blank" rel="noopener noreferrer">$t(urls.openforisArenaWebsite)</a>`,
    supportForum: `<a href="$t(urls.supportForum)" target="_blank" rel="noopener noreferrer">$t(urls.supportForum)</a>`,
    arenaVideoTutorialsInFaoElearningAcademy: `<a href="https://elearning.fao.org/course/view.php?id=1455" target="_blank" rel="noopener noreferrer">FAO elearning Academy</a>`,
    arenaVideoTutorialsInYouTube: `<a href="https://www.youtube.com/playlist?list=PL0Rrgop7D4QAWSJMtRQojzKuhF4vPS6Rs" target="_blank" rel="noopener noreferrer">YouTube</a>`,
    arenaInGitHub: `<a href="https://github.com/openforis/arena" target="_blank" rel="noopener noreferrer">https://github.com/openforis/arena</a>`,
    arenaRScriptsInGitHub: `<a href="https://github.com/openforis/arena-r" target="_blank" rel="noopener noreferrer">https://github.com/openforis/arena-r</a>`,
  },
  aiExpression: {
    title: 'Generate expression from description',
    hint: 'Describe in plain language what the expression should do. The AI will translate it into Arena syntax. Press Ctrl+Enter to generate.',
    placeholder: 'e.g. tree height must be greater than 0 and less than 200',

    generate: 'Generate',
    generating: 'Generating…',
    use: 'Use this expression',
    useAnyway: 'Use anyway',
    tryAgain: 'Try a different description',
    parseError:
      'The generated expression did not parse cleanly: {{message}}. You can still apply it and edit by hand, or try rephrasing.',

    explain: {
      title: 'Explain this expression',
      thinking: 'Asking the AI to explain this expression…',
      error: 'Failed to fetch explanation: {{message}}',
      timeout: 'The AI took too long to respond. Please try again.',
    },
  },

  aiBatch: {
    translateTitle: 'AI: Translate labels',
    dataDictionaryTitle: 'AI: Field descriptions',
    preparing: 'Preparing…',
    progress: '{{done}} of {{total}} AI requests done',
    stop: 'Stop',
    stopping: 'Stopping…',
    confirmStop: 'Stop the AI run? The results so far are kept.',
    keepRunning: 'Keep running',
    stoppedCancelled: 'Stopped after {{done}} of {{total}} AI requests. The results so far are kept.',
    stoppedError: 'Stopped after {{done}} of {{total}} AI requests ({{message}}). The results so far are kept.',
  },

  aiTranslation: {
    translateButton_one: 'Translate to {{count}} other language',
    translateButton_other: 'Translate to {{count}} other languages',
    translateButton: 'Translate to other languages',

    success_one: 'Translated to {{count}} language. Review and save.',
    success_other: 'Translated to {{count}} languages. Review and save.',
    success: 'Translated. Review and save.',

    failed: 'Translation failed: {{message}}',
    sourceChanged: 'The text changed while it was being translated, so the translation was not applied.',
  },
  aiActivityLog: {
    title: 'Activity log summary',
    summarizeButton: 'Summarize',
    thinking: 'Aggregating events and asking the AI to summarize…',
    error: 'Failed to fetch summary: {{message}}',
  },

  aiEngine: {
    unavailableTitle: 'Not available',
    unavailable: {
      policyForbids: "The survey AI policy doesn't allow this provider for this data.",
      notAvailable: 'The selected AI provider is not available right now.',
      missingOnThisBrowser: 'Your default provider is on another computer.',
      notSetUp: 'No AI provider is set up. Add one in your AI settings.',
      invalidAddress:
        'The address of your local AI server is not valid (no user name, password, ? or #). Fix it in your AI settings.',
    },
    localAddressInvalid: 'The address cannot contain a user name, a password, ? or #.',
    action: {
      retry: 'Retry',
      changePolicy: 'Change the survey AI policy',
      openSettings: 'Open the AI settings',
    },
    consent: {
      title: 'Use your local AI server?',
      destination: 'Requests for this survey will go to {{baseUrl}} ({{location}}).',
      destinationNoSurvey: 'Requests will go to {{baseUrl}} ({{location}}).',
      model: 'Model: {{modelId}}',
      continue: 'Continue',
      chooseOther: 'Choose another provider',
      sends: 'It will send {{what}}.',
      revokeHint: 'You allowed Arena to send requests to this server.',
      revoke: 'Revoke permission',
      revoked: 'Permission revoked. Arena will ask again before the next request.',
    },
  },

  aiAnalysis: {
    area: 'Analysis',
    empty:
      'Ask about the survey data: for example, "Average tree height by plot". I propose queries that you can open in the Explorer.',
    mapLayerCard: {
      title: 'Map layer {{label}}',
      titleLocation: 'Map location',
      search: 'Search: {{text}}',
      showOnMap: 'Show on map',
      missing: 'This layer is no longer available.',
      noPermission: 'You cannot open the map of this survey.',
    },
    queryCard: {
      title: 'Query {{queryId}}',
      columns: 'Columns',
      filter: 'Filter',
      openInExplorer: 'Open in Explorer',
      showAsChart: 'Show as chart',
      missing: 'This query is no longer available.',
    },
    recordDataNotice: {
      message: 'This conversation contains record data. Continue with a local AI server, or start a new conversation.',
      newConversation: 'New conversation',
    },
  },

  aiCleaning: {
    area: 'Cleaning',
    empty: 'Ask me about validation errors or suspicious values. I propose record edits; you review and apply them.',
    rowAction: {
      askAssistant: 'Ask the assistant',
      question: 'Why is this value invalid, and how can I fix it?',
      busy: 'The assistant is still answering. Wait for it to finish or stop it first.',
    },
    card: {
      empty: '(empty)',
      newErrors: 'New errors in this record: {{count}}',
      applySelected: 'Apply selected ({{count}})',
      retryFailed: 'Retry failed ({{count}})',
      applying: 'Applying… {{done}} of {{total}}',
      counts: 'Applied: {{applied}} · Conflicts: {{conflict}} · Failed: {{failed}}',
    },
    badge: {
      fixes: 'Fixes the error',
      stillInvalid: 'Still invalid',
      noErrors: 'No errors',
    },
    result: {
      applied: 'Applied',
      conflict: 'Not applied: the value changed since the proposal',
      failed: 'Failed: {{message}}',
      skipped: 'Skipped',
    },
  },
  aiAssistant: {
    open: 'AI assistant',
    title: 'AI assistant',
    close: 'Close',
    resize: 'Resize panel',
    providerChip: {
      answerWith: 'Answer with',
      makeDefault: 'Make it my default',
      manage: 'Manage providers…',
      none: 'No provider · Add one',
      missing: 'Default provider not on this computer',
      removedNotice: 'The provider of this conversation was removed. Using your default.',
      chooseAnother: 'Choose another provider',
      defaultFailed: 'The default provider could not be changed: {{message}}',
      title: 'AI provider of this conversation: {{name}}',
      isDefault: 'default',
    },
    tabs: {
      design: 'Design',
      help: 'Help',
    },
    unavailable: {
      noSurvey: 'Open a survey to use this area.',
      policy: "The survey's AI policy doesn't allow the configured AI provider.",
    },
    off: {
      message: 'Every assistant feature is turned off in your AI settings.',
      hint: 'Turn on the features you want to use in the AI features section of your profile.',
      openSettings: 'Open AI settings',
      loadFailed: 'Your AI settings could not be loaded. Try again later.',
    },
    menu: {
      label: 'Assistant menu',
      newConversation: 'New conversation',
      aiSettings: 'AI settings…',
      deleteAll: 'Delete all conversations…',
    },
    historyTitle: 'Conversations',
    newConversationTitle: 'New conversation',
    noSuggestions: 'No suggestions.',
    historyEmpty: 'No saved conversations.',
    historyKept: 'The latest {{count}} conversations of each survey are kept in this browser until you delete them.',
    back: 'Back',
    deleteAllConfirm:
      'Delete all your AI assistant conversations, in every survey and every area? This cannot be undone.',
    start: {
      suggestions: 'Suggestions',
      recent: 'Recent conversations',
      seeAll_one: 'See {{count}} conversation',
      seeAll_other: 'See all {{count}} conversations',
      seeAllSuggestions_one: 'See {{count}} suggestion',
      seeAllSuggestions_other: 'See all {{count}} suggestions',
    },
    searchConversations: 'Search conversations',
    historyNoMatch: 'No conversation matches.',
    deleteConversation: 'Delete conversation',
    deleteConversationConfirm: 'Delete this conversation? This cannot be undone.',
    discardConfirm: 'Discard these proposed changes? They will not be applied.',
    deleteConversationFailed: 'The conversation could not be deleted.',
    deleteAllFailed: 'The conversations could not be deleted.',
    day: {
      today: 'Today',
      yesterday: 'Yesterday',
      earlier: 'Earlier',
    },
    sentData: {
      ariaLabel: 'Data sent: {{label}}',
      questions: {
        label: 'Questions only',
        tooltip: 'Only your questions are sent, with excerpts of the Arena manual. No survey content.',
      },
      schema: {
        label: 'Survey design',
        tooltip: 'The survey design is sent: entities, attributes, categories and labels. No record data.',
      },
      data: {
        label: 'Record data',
        tooltip: 'Record data is sent, together with the survey design.',
      },
    },
    emptyDesign: 'Ask me to add attributes, or to write labels or expressions. I propose the changes; you apply them.',
    emptyHelp: 'Ask me anything about Open Foris Arena. I answer from the user manual.',
    placeholder: 'Type your message…',
    send: 'Send',
    stop: 'Stop',
    retry: 'Retry',
    stopped: 'Stopped.',
    thinking: 'Thinking',
    thinkingActive: 'Thinking…',
    inMemoryOnly: 'This browser cannot store conversations: they are lost when you reload the page.',
    context: {
      label: 'Context used by this conversation',
      tokens: '{{used}} tokens',
      tokensOfWindow: '{{used}} / {{window}} tokens',
      assumed: '(assumed)',
      nearLimit: 'Near the limit.',
      trimmed: 'Older messages are no longer sent to the model.',
    },
    missingTextsBatch: {
      start_one:
        '{{count}} text is missing in {{lang}}. I am translating it: you review the translation before anything is saved.',
      start_other:
        '{{count}} texts are missing in {{lang}}. I am translating them in batches of {{size}}: this can take a few minutes. You review the translations before anything is saved.',
      summary: 'Translations of the texts missing in {{lang}}',
      done_one: '{{count}} text translated: review it on the card, then apply it.',
      done_other: '{{count}} texts translated: review them on the card, then apply them.',
      failed_one: '{{count}} text could not be translated.',
      failed_other: '{{count}} texts could not be translated.',
      nothing: 'No text to translate: the missing texts are not filled in any other language.',
      categoryStart_one:
        '{{count}} category label is missing in {{lang}}. I am translating it: you review the translation before anything is saved.',
      categoryStart_other:
        '{{count}} category labels are missing in {{lang}}. I am translating them in batches of {{size}}: this can take a few minutes. You review the translations before anything is saved.',
      categorySummary: 'Translations of the category labels missing in {{lang}}',
      progressTitle_one: 'Translating {{count}} text into {{lang}}',
      progressTitle_other: 'Translating {{count}} texts into {{lang}}',
      categoryProgressTitle_one: 'Translating {{count}} category label into {{lang}}',
      categoryProgressTitle_other: 'Translating {{count}} category labels into {{lang}}',
      minutesLeft: 'about {{minutes}} min left',
      lessThanMinuteLeft: 'less than a minute left',
      descriptionsStart_one:
        '{{count}} entry has no description. I am writing it in {{lang}}: you review it before anything is saved.',
      descriptionsStart_other:
        '{{count}} entries have no description. I am writing them in {{lang}}, in batches: this can take a few minutes. You review the descriptions before anything is saved.',
      descriptionsDone_one: '{{count}} description written: review it on the card, then apply it.',
      descriptionsDone_other: '{{count}} descriptions written: review them on the card, then apply them.',
      descriptionsFailed_one: '{{count}} description could not be written.',
      descriptionsFailed_other: '{{count}} descriptions could not be written.',
      descriptionsProgressTitle_one: 'Writing the description of {{count}} entry',
      descriptionsProgressTitle_other: 'Writing the descriptions of {{count}} entries',
      descriptionsSummary: 'Descriptions of the entries without one',
      descriptionsNothing: 'No entry to describe: they all have a description.',
    },
    tools: {
      survey_getOverview: 'Read the survey structure',
      nodeDef_get: 'Looked up {{name}}',
      nodeDef_search: 'Searched for "{{text}}"',
      survey_getValidation: 'Checked the design errors',
      view_getCurrent: 'Checked the current view',
      conversation_setTitle: 'Named the conversation',
      expression_check: 'Checked an expression',
      nodeDef_proposeCreate: 'Prepared new items',
      nodeDef_proposeUpdate: 'Prepared property changes',
      labels_proposeSet: 'Prepared labels',
      missingTexts_translate: 'Translated the texts missing in {{name}}',
      missingTexts_translateRunning: 'Translating the texts missing in {{name}}',
      categoryItemLabels_translate: 'Translated the category labels missing in {{name}}',
      categoryItemLabels_translateRunning: 'Translating the category labels missing in {{name}}',
      descriptions_write: 'Wrote the missing descriptions ({{name}})',
      descriptions_writeRunning: 'Writing the missing descriptions ({{name}})',
      expressions_proposeSet: 'Prepared expressions',
      survey_listMissingTexts: 'Listed the missing texts',
      categories_list: 'Listed the categories',
      taxonomies_list: 'Listed the taxonomies',
      docs_search: 'Searched the manual for "{{query}}"',
      query_listEntities: 'Listed the entities',
      category_findItems: 'Looked up category items',
      query_propose: 'Prepared a query',
      map_proposeLayer: 'Prepared a map layer',
      query_count: 'Counted the rows of a query',
      query_run: 'Ran a query',
      records_countByStep: 'Counted the records by step',
      records_countOverTime: 'Counted the records over time',
      validation_summarize: 'Summarized the validation errors',
      validation_list: 'Listed validation errors',
      record_getValues: 'Read record values',
      records_proposeEdits: 'Prepared record edits',
      categoryItems_listMissingLabels: 'Listed category labels to translate',
      categoryItemLabels_proposeSet: 'Prepared category labels',
      default: 'Used a tool',
      failed: 'Failed',
      interrupted: 'Interrupted',
    },
    card: {
      title: 'Proposed changes',
      stale: 'The survey changed since this proposal.',
      reason: {
        nodeDefMissing: 'This attribute or entity no longer exists.',
        valueChanged: 'The current value is different from the one this proposal started from.',
        parentMissing: 'The parent entity no longer exists.',
        nameTaken: 'Another attribute or entity already uses this name.',
        alreadyExists: 'This attribute or entity already exists.',
        refMissing: 'The category or taxonomy to assign no longer exists.',
        itemMissing: 'This category item no longer exists.',
        surveyDirty: 'The survey has an unsaved edit.',
        surveyChanged: 'Another survey was opened meanwhile.',
        dependencyNotApplied: 'It depends on a change that was not applied.',
        notSupported: 'This kind of change cannot be applied here.',
        missingResult: 'The server did not answer for this change.',
      },
      applySelected: 'Apply selected',
      applying: 'Applying… {{done}} of {{total}}',
      discard: 'Discard',
      discarded: 'Discarded.',
      applyFailed: 'The changes could not be applied: {{message}}',
      discardFailed: 'The proposal could not be discarded: {{message}}',
      saveCurrentEditFirst: 'Save or cancel your current edit first.',
      empty: '(empty)',
      yes: 'Yes',
      no: 'No',
      newItem: 'New {{type}}',
      categoryItem: 'Item {{ref}} ({{level}})',
      replaces: 'Replaces',
      kind: {
        label: 'Label',
        description: 'Description',
      },
      changes_one: '{{count}} change',
      changes_other: '{{count}} changes',
      more: '+ {{count}} more',
      reviewAll: 'Review all ({{count}})',
      applyAll: 'Apply all',
      applySelectedCount: 'Apply selected ({{count}})',
      confirm: {
        title: 'Confirm Apply all',
        text: 'You have not opened the review. Changes to apply: {{count}}',
        review: 'Review first',
        apply: 'Apply ({{count}})',
        cancel: 'Cancel',
      },
      behaviourUnselected: 'Changes to expressions or properties are not selected until you review them: {{count}}',
      review: {
        title: 'Review proposed changes',
        search: 'Search changes',
        groupBy: 'Group by',
        byEntity: 'Entity',
        byField: 'Change',
        show: 'Show',
        groups: 'Groups',
        all: 'All ({{count}})',
        selected: 'Selected ({{count}})',
        conflicts: 'Conflicts ({{count}})',
        allChanges: 'All changes',
        item: 'Item',
        change: 'Change',
        original: 'Original',
        current: 'Current',
        proposed: 'Proposed',
        status: 'Status',
        selectShown: 'Select the changes shown',
        selectGroup: 'Select {{name}}',
        selectedOf: '{{selected}} of {{total}} selected',
        noMatch: 'No changes match.',
        close: 'Close',
        discardAll: 'Discard all',
        categoryGroup: 'Category {{name}}',
      },
      label: 'Label ({{lang}})',
      description: 'Description ({{lang}})',
      status: {
        applied: 'Applied',
        conflict: 'Conflict',
        failed: 'Failed',
        skipped: 'Skipped',
      },
      props: {
        name: 'Name',
        key: 'Key',
        multiple: 'Multiple',
        readOnly: 'Read only',
        categoryUuid: 'Category',
        taxonomyUuid: 'Taxonomy',
      },
      expressionProps: {
        defaultValues: 'Default values',
        applicable: 'Relevant if',
        validations: 'Validations',
        visibleIf: 'Visible if',
        editableIf: 'Editable if',
      },
    },
    issues: {
      typeNotAllowed: 'The assistant cannot create items of type {{type}}.',
      parentNotFound: 'There is no entity named {{name}}.',
      parentNotEntity: '{{name}} is not an entity.',
      entityUnderTable: 'An entity cannot be added to {{name}}, which is shown as a table.',
      nodeDefNotFound: 'There is no item named {{name}}.',
      languageNotInSurvey: 'The survey has no language {{lang}}.',
      entityMultipleChange: 'Change "multiple" of an entity in the form designer.',
      multipleWithDefaultValues: 'An attribute with default values cannot be multiple.',
      multipleNotAllowed: 'The "multiple" setting of {{name}} cannot be used for this type of item.',
      multipleEditDisabled:
        'The "multiple" setting of {{name}} cannot be changed (it is published, a key, read-only or in a table).',
      keyNotAllowed: '{{name}} cannot be a key attribute.',
      keyEditDisabled: '{{name}} cannot be changed to or from key (it is multiple, or the key limit is reached).',
      duplicateOperation: 'The same property of {{name}} is changed twice.',
      singleExpressionOnly: 'This property accepts only one expression.',
      expressionEmpty: 'An expression is empty.',
      rootEntity: 'The root entity cannot be changed by the assistant.',
      categoryNotFound: 'There is no category {{name}}.',
      refEditDisabled:
        '{{name}} cannot get another category or taxonomy (it is published, or another code attribute depends on it).',
      refHasParentCode:
        '{{name}} depends on a parent code attribute, so its category cannot be changed here. Change it in the designer.',
      nodeDefInvalid: '{{name}} would not be valid after these changes, so none of its changes is applied.',
      expressionInvalid: 'Invalid expression: {{text}}',
    },
  },

  aiPolicy: {
    dataClass: {
      schema: 'the survey design',
      data: 'record data',
    },
    // used inside appErrors:aiPolicyRefused ("… sending X to <hostingClass>")
    hostingClass: {
      onDevice: 'this device',
      orgHosted: 'the organisation server',
      cloud: 'the cloud',
      unknown: 'an unknown AI service',
    },
    level: {
      off: 'Off',
      onDevice: 'On this device',
      orgHosted: 'Organisation server',
      cloud: 'Cloud',
    },
    blocked: {
      schema: {
        off: "This survey's AI policy doesn't allow AI on the survey design.",
        onDevice: "This survey's AI policy keeps the survey design on this device.",
        orgHosted: "This survey's AI policy keeps the survey design on the organisation server.",
      },
      data: {
        off: "This survey's AI policy doesn't allow AI on record data.",
        onDevice: "This survey's AI policy keeps record data on this device.",
        orgHosted: "This survey's AI policy keeps record data on the organisation server.",
      },
    },
    blockedByInstance: {
      schema: "This Arena instance doesn't allow sending the survey design to this AI service.",
      data: "This Arena instance doesn't allow sending record data to this AI service.",
    },
    openPolicyTab: 'Open the AI policy',
  },

  aiDataLocation: {
    cloud: 'Cloud',
    cloudWithProvider: 'Cloud · {{provider}}',
    orgHosted: 'Organisation server',
    onDevice: 'On this device',
    onDeviceWithEngine: 'On this device · {{engine}}',
    orgHostedWithEngine: 'Organisation server · {{engine}}',
    ariaLabel: 'Data is processed by: {{location}}',
    modelTitle: '{{location}} ({{model}})',
  },
}
