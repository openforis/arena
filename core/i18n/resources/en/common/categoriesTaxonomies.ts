import {
  locationItemExtraDefName,
  samplingPointDataCategoryName,
  samplingPointDataWhispCategoryName,
} from '@core/survey/category'

export default {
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
}
