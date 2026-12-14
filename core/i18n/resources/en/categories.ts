import {
  locationItemExtraDefName,
  samplingPointDataCategoryName,
  samplingPointDataWhispCategoryName,
} from '@core/survey/category'

export default {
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
      columnTypeSummary: 'Level {{level}} $t(categories:categoryEdit.importSummary.columnType.{{type}})',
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
