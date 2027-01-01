export default {
  addChildTo: 'Add to {{nodeDefLabel}}',
  addChildToTitle: 'Add new node to {{nodeDefLabel}}',
  addChildToTypes: {
    boolean: 'Boolean',
    code: 'Code',
    coordinate: 'Coordinate',
    date: 'Date',
    decimal: 'Decimal',
    geo: 'Geospatial',
    entity: 'Table or form',
    file: 'File',
    integer: 'Integer',
    taxon: 'Taxon',
    text: 'Text',
    time: 'Time',
    // layout elments
    formHeader: 'Form Header',
  },
  aiTranslateLabels: 'AI: Translate labels',
  clone: `Clone '{{nodeDefLabel}}'`,
  cloneFromAnotherSurvey: {
    title: 'Clone Node From Another Survey',
    expandToLoadNodes: 'Expand to load nodes',
    loadingSurveyNodes: 'Loading survey nodes...',
    errorLoadingSurveyNodes: 'Error loading survey nodes',
    noNodesAvailable: 'No nodes available',
    loadingSurveys: 'Loading surveys...',
    noSurveysAvailable: 'No surveys available',
    sourceNode: 'Source node',
    targetEntityCurrentSurvey: 'Target entity (current survey)',
  },
  completion: '{{percent}}% complete',
  compressFormItems: `Compress form items for '{{nodeDefLabel}}'`,
  confirmClearNonApplicableValues: `The following fields will no longer be relevant and their values will be cleared:

{{nodeDefLabels}}

Continue?`,
  confirmNodeDelete: 'Are you sure you want to delete this {{nodeDefType}} ({{nodeDefLabel}})?',
  confirmUpdateDependentEnumeratedEntities: `If you continue, some enumerated entities ({{entityDefs}}) will be re-enumerated,  
deleting the existing values inserted into them (if any).  
Continue?`,
  convert: `Convert '{{nodeDefLabel}}'`,
  copyPath: 'Copy path',
  delete: `Delete '{{nodeDefLabel}}'`,
  downloadPrintableDocument: 'Download printable document (Word)',
  downloadPrintableDocumentPdf: 'Download printable document (PDF)',
  edit: `Edit '{{nodeDefLabel}}'`,
  exportLabels_csv: 'Export labels (CSV)',
  exportLabels_xlsx: 'Export labels (Excel)',
  formEditActions: {
    preview: 'Preview',
    previewDesktop: 'Preview (desktop)',
    previewMobile: 'Preview (mobile)',
    previewOptions: 'Preview options',
  },
  formEntryActions: {
    confirmDemote: 'Are sure you want to demote this record to {{name}}?',
    confirmPromote: `Are sure you want to **promote this record to {{name}}**?  
You won't be able to edit it anymore`,
    confirmPromoteWithErrors: `**This record contains errors**.  
$t(surveyForm:formEntryActions.confirmPromote)`,
    confirmDelete: 'Are you sure you want to delete this record?\n\n$t(common.cantUndoWarning)',
    closePreview: 'Close preview',
    demoteTo: 'Demote to {{stepPrev}}',
    promoteTo: 'Promote to {{stepNext}}',
    step: 'Step {{id}} ({{name}})',
  },
  hidePages: 'Hide pages',
  importLabels: 'Import labels from Excel or CSV',
  mobilePreview: {
    device: {
      phone: 'Phone',
      tablet: 'Tablet',
    },
    error: 'Error loading the mobile preview: {{error}}',
    differences: `**Differences from Arena Mobile on a real device**
- **Date and time**: typed in a text field (DD/MM/YYYY, HH:mm) instead of the device date/time pickers
- **Maps**: not available (map buttons show a placeholder, no offline or PDF maps)
- **Location**: taken from the browser (usually less precise than the device GPS); no external GPS receivers
- **Photos and files**: selected from the computer; camera capture and photo location (EXIF) not available
- **Keyboard and gestures**: physical keyboard and mouse instead of the on-screen keyboard and swipes
- **Data**: kept in memory only, lost when reloading; no records list, sync or export`,
    note: 'Approximation of Arena Mobile running in the browser with the draft survey.',
    orientation: {
      landscape: 'Landscape',
      portrait: 'Portrait',
    },
    reload: 'Reload',
    title: 'Mobile preview',
  },
  move: `Move '{{nodeDefLabel}}'`,
  movePageDown: 'Move page down',
  movePageUp: 'Move page up',
  nodeDefBoolean: {
    labelValue: {
      trueFalse: {
        true: '$t(common.true)',
        false: '$t(common.false)',
      },
      yesNo: {
        true: '$t(common.yes)',
        false: '$t(common.no)',
      },
    },
  },
  nodeDefCode: {
    code: '$t(common.code)',
    label: '$t(common.label)',
    typeCodeOrLabel: 'Type code or label',
    option: 'Option {{value}}',
  },
  nodeDefCoordinate: {
    coordinate: 'Coordinate',
    latLong: 'Lat, Long',
    srs: 'SRS',
    x: 'X',
    y: 'Y',
    showOnMap: 'Show on map',
    accuracy: 'Accuracy',
    altitude: 'Altitude',
    altitudeAccuracy: 'Altitude accuracy',
  },
  nodeDefEditFormActions: {
    columns: 'Columns',
    confirmConvert: 'Convert the attribute "{{name}}" into "{{toType}}"?',
    confirmDelete:
      'Are you sure you want to permanently delete this node definition: {{ name }}?\n\n$t(common.cantUndoWarning)',
  },
  nodeDefEntityForm: {
    addNewEntity: 'Add new {{name}}',
    confirmDelete: 'Are you sure you want to delete this entity?',
    select: 'Select a {{name}}:',
    selectedEntity: 'Selected {{name}}:',
  },
  nodeDefFile: {
    enlargeImage: 'Click to enlarge',
    errorLoadingPreview: 'Error loading preview',
    fileUuid: 'File uuid',
    fileName: 'File name',
    imagePreview: 'Image preview',
    locationInformationNotFound: 'Location information not found in the file',
  },
  nodeDefGeo: {
    confirmDelete: 'Delete this Geospatial value?',
    geoJSON: 'GeoJSON',
    invalidGeoJsonFileUploaded: 'Invalid GeoJSON file uploaded',
  },
  nodeDefsTranslation: {
    apply: 'Apply Translations',
    applySuccess: 'Translations applied successfully',
    aiSuggestion: 'AI',
    current: 'Current',
    custom: 'Custom',
    defaultDescription: 'Default description',
    defaultLabel: 'Default label',
    failed_one: 'The AI could not produce {{count}} translation; it has no AI suggestion.',
    failed_other: 'The AI could not produce {{count}} translations; they have no AI suggestion.',
    notDone_one: 'The run was stopped before {{count}} translation was asked for; it has no AI suggestion.',
    notDone_other: 'The run was stopped before {{count}} translations were asked for; they have no AI suggestion.',
    path: 'Path',
    showDescriptions: 'Show descriptions',
    title: 'Translate Node Definition Labels',
  },
  nodeDefsTreeSelectMode: {
    allNodeDefs: 'All nodes',
    onlyPages: 'Only pages',
  },
  nodeDefTaxon: {
    code: '$t(common.code)',
    scientificName: 'Scientific name',
    vernacularName: 'Vernacular name',
    vernacularNameAlwaysIncludedIfSingle: 'Vernacular name always included if only one',
    vernacularNameAlwaysIncludedIfSingleInfo: `- **Enabled**: If this option is enabled and a taxon has only one vernacular name defined, that vernacular name will automatically be stored with the data when the taxon is selected.  
- **Disabled**: only the taxon code and scientific name will be stored, even if the taxon has a single vernacular name.`,
    vernacularNameSelectionKept: 'Vernacular name selection kept',
    vernacularNameSelectionKeptInfo: `- **Enabled**: when a taxon is selected using a vernacular (common) name, the specific vernacular name used for the search will also be stored in the data.  
- **Disabled**: only the taxon code and scientific name will be stored, regardless of which vernacular name was used during the search.  
In Arena Mobile:  
- **Enabled**: each vernacular name appears as a separate item in the search results list.
- **Disabled**: all vernacular names for a taxon are grouped together and displayed alongside the taxon (combined in a single entry). As a result, the autocomplete list contains fewer items.`,
    visibleFields: 'Visible fields',
  },
  pageComplete: 'Complete',
  pagesValidationProgress: '{{valid}}/{{total}} pages valid ({{percent}}%)',
  pathCopiedToClipboard: 'Path copied to clipboard',
  printableExport: {
    title: 'Export printable document',
    exportDocument: 'Export Document',
    format: 'Format',
    formats: {
      pdf: 'PDF',
      docx: 'Word',
    },
    scope: 'Content',
    scopes: {
      full: 'Full survey',
      currentPage: 'Current page only ({{entityLabel}})',
    },
    currentPageUnavailable:
      'Unable to determine the current page instance. Navigate to a specific page or export the full survey.',
    includeQrCode: 'Include QR code',
    includeQrCodeInfo:
      'Adds a QR code on the first page linking to a read-only copy of this page’s entity PDF (valid for 1 year).',
    orientation: 'Page orientation',
    orientations: {
      portrait: 'Portrait',
      landscape: 'Landscape',
    },
    download: 'Download',
  },
  schemaSummary_csv: 'Schema summary (CSV)',
  schemaSummary_xlsx: 'Schema summary (Excel)',
  schemaSummaryAiDescriptions_csv: 'Schema summary + AI descriptions (CSV)',
  schemaSummaryAiDescriptions_xlsx: 'Schema summary + AI descriptions (Excel)',
  schemaSummaryAiDescriptionsFailed_one: 'AI description could not be generated for {{count}} field; it is left empty.',
  schemaSummaryAiDescriptionsFailed_other:
    'AI descriptions could not be generated for {{count}} fields; they are left empty.',
  schemaSummaryAiDescriptionsNotDone_one:
    'AI description was not generated for {{count}} field because the run was stopped; it is left empty.',
  schemaSummaryAiDescriptionsNotDone_other:
    'AI descriptions were not generated for {{count}} fields because the run was stopped; they are left empty.',
  showPages: 'Show pages',
  step: {
    entry: 'Entry',
    cleansing: 'Cleansing',
    analysis: 'Analysis',
  },
  subPage: 'Sub page',
  tableDeleteSelectedConfirm: 'Delete {{count}} selected rows?',
  tableDeleteSelectedDialogTitle: 'Delete selected rows',
  tableDeleteSelectedMinCount: 'Minimum number of rows in this table: {{minCount}}',
  tableDeleteSelectedRows: 'Delete selected rows',
  tableImportConfirm: 'Import',
  tableImportData: 'Import data',
  tableImportDestination: 'Import into {{recordPath}} / {{tableLabel}}',
  tableImportDialogTitle: 'Import data',
  tableImportTemplateHint:
    'The downloaded template contains one example row. Replace it with your data before validating the file.',
  tableImportDryRunAdd: '{{count}} to add',
  tableImportDryRunErrors: '{{count}} errors',
  tableImportDryRunSkip: '{{count}} to skip',
  tableImportDryRunUpdate: '{{count}} to update',
  tableImportValidate: 'Validate file',
  tableSelectionClear: 'Clear selection',
  tableSelectionCount: '{{count}} selected',
}
