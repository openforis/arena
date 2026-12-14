import {
  locationItemExtraDefName,
  samplingPointDataCategoryName,
  samplingPointDataWhispCategoryName,
} from '@core/survey/category'

export default {
  categoryList: {
    batchImport: 'Importar categorías en lote (desde ZIP)',
    batchImportCompleteSuccessfully:
      '¡{{importedCategories}} categorías importadas correctamente!\n{{insertedCategories}} nuevas\n{{updatedCategories}} actualizadas',
    cloneFromAnotherSurvey: {
      title: 'Clonar categoría de otra encuesta',
      sourceSurvey: 'Encuesta de origen',
      sourceCategory: 'Categoría de origen',
      loadingSurveys: 'Cargando encuestas...',
      noSurveysAvailable: 'No hay encuestas disponibles',
      selectSurveyFirst: 'Seleccione primero una encuesta',
      loadingCategories: 'Cargando categorías...',
      noCategoriesAvailable: 'No hay categorías disponibles en la encuesta seleccionada',
    },
    itemsCount: 'Recuento de elementos',
    structure: 'Estructura',
    types: {
      flat: 'Plana',
      hierarchical: 'Jerárquica',
      reportingData: 'Datos de informes',
      geoPackage: 'GeoPackage',
      samplingPointData: 'Datos de puntos de muestreo',
    },
  },
  categoryEdit: {
    importTemplate: {
      templateTypeInfo:
        'Específica: las columnas de esta categoría (sus niveles, los idiomas de la encuesta y sus propiedades adicionales). Genérica: columnas de ejemplo (tres niveles y algunas propiedades adicionales) para adaptar a cualquier categoría. Datos de puntos de muestreo: columnas de ejemplo de los datos de puntos de muestreo (tres niveles y las coordenadas de ubicación), sin imágenes.',
      templateTypes: {
        generic: 'Genérica',
        samplingPointData: 'Datos de puntos de muestreo',
        specific: 'Específica de esta categoría',
      },
    },
    header: 'Categoría',
    nameDuplicateNotSaved:
      'El nombre "{{name}}" ya lo usa otra categoría, por lo que no se ha guardado: cámbielo antes de salir del editor.',
    addLevel: 'Añadir nivel',
    categoryName: 'Nombre de la categoría',
    cantBeDeleted: "$t(common.cantBeDeletedUsedItem, {'item': 'categoría'})",
    cantBeDeletedLevel: "$t(common.cantBeDeletedUsedItem, {'item': 'nivel de categoría'})",
    confirmDelete: '¿Eliminar la categoría {{categoryName}}?\n$t(common.cantUndoWarning)',
    confirmDeleteEmptyCategory: 'La categoría está **vacía** y se eliminará. ¿Continuar?',
    confirmDeleteLevel:
      "¿Eliminar el nivel de categoría '{{levelName}}' con todos los elementos?\n$t(common.cantUndoWarning)",
    confirmDeleteItem: '¿Eliminar el elemento?\n\n$t(common.cantUndoWarning)',
    confirmDeleteItemWithChildren: '¿Eliminar el elemento con todos los hijos?\n\n$t(common.cantUndoWarning)',
    convertToReportingDataCategory: {
      buttonLabel: 'Convertir a datos de informes',
      confirmMessage:
        "¿Convertir esta categoría a una categoría de datos de informes?\n\nLos niveles se renombrarán a level_1, level_2... level_N y se añadirá una propiedad extra 'area' a los elementos.",
    },
    convertToSimpleCategory: {
      confirmMessage: '¿Convertir esta categoría de datos de informes a una categoría simple?',
    },
    convertToSamplingPointDataCategory: {
      buttonLabel: 'Convertir a Datos de puntos de muestreo',
      confirmMessage: `¿Convertir esta categoría en la categoría de Datos de puntos de muestreo?\n\nLa categoría se renombrará a '${samplingPointDataCategoryName}' y se añadirá una propiedad extra '${locationItemExtraDefName}' a los elementos.`,
    },
    convertToGeoPackageCategory: {
      buttonLabel: 'Convertir a categoría GeoPackage',
      confirmMessage: `¿Convertir esta categoría en una categoría GeoPackage?\n\nSe añadirá una propiedad extra '${locationItemExtraDefName}' a los elementos.`,
    },
    convertGeoPackageCategoryToSimple: {
      buttonLabel: 'Convertir a categoría simple',
      confirmMessage: `¿Convertir esta categoría GeoPackage en una categoría simple?\n\nSe desbloqueará la propiedad extra '${locationItemExtraDefName}', para que pueda renombrarse, cambiar de tipo o eliminarse como cualquier otra propiedad extra. Sus datos no se ven afectados.`,
    },
    convertSamplingPointDataCategoryToSimple: {
      buttonLabel: 'Convertir a categoría simple',
      confirmMessage: `¿Convertir esta categoría de Datos de puntos de muestreo en una categoría simple?\n\nSe borrará el nombre de la categoría (deberá asignarle uno nuevo), y se desbloqueará la propiedad extra '${locationItemExtraDefName}', para que pueda renombrarse, cambiar de tipo o eliminarse como cualquier otra propiedad extra. Sus datos no se ven afectados.`,
    },
    geoPackageCategory: 'Esta categoría tiene capacidades geográficas',
    geoPackageCategoryInfo: `Esta categoría tiene una propiedad extra llamada '${locationItemExtraDefName}', que permite exportarla como un archivo GeoPackage.`,
    samplingPointDataCategoryType: 'Esta es la categoría de Datos de puntos de muestreo',
    samplingPointDataCategoryTypeInfo: `Esta es una categoría predefinida para datos de puntos de muestreo. Tiene una propiedad extra llamada '${locationItemExtraDefName}', que permite exportarla como un archivo GeoPackage.`,
    samplingPointDataCategoryLocationMissing: `Falta la propiedad extra '${locationItemExtraDefName}'`,
    createCategory: {
      dialogTitle: 'Nueva categoría',
      menuLabel: 'Añadir categoría',
      simple: 'Categoría simple',
      otherTypes: 'Más tipos de categoría',
    },
    createSamplingPointDataCategory: {
      buttonLabel: 'Categoría de Datos de puntos de muestreo',
      description:
        'Categoría predefinida para datos de puntos de muestreo, que incluye un campo de ubicación para cada elemento.',
      message: `¿Crear una nueva categoría de Datos de puntos de muestreo?\n\nSe añadirá una propiedad extra '${locationItemExtraDefName}' a los elementos.`,
    },
    createGeoPackageCategory: {
      buttonLabel: 'Categoría con capacidades geográficas',
      description:
        'Añade un campo de ubicación a los elementos, para que la categoría se pueda exportar como un archivo GeoPackage.',
      message: `¿Crear una nueva categoría con capacidades geográficas?\n\nSe añadirá una propiedad extra '${locationItemExtraDefName}' a los elementos.`,
    },
    deleteItem: 'Eliminar elemento',
    level: {
      title: 'Nivel {{levelPosition}}',
      noItemsDefined: 'No se definieron elementos',
      selectItemFromPreviousLevel: 'Seleccione un elemento del nivel anterior',
    },
    importSummary: {
      columnTypeImage: 'Imagen {{index}}',
      imagesInfo:
        '{{count}} archivos de imagen encontrados en el archivo ZIP: las imágenes de los elementos se reemplazarán por las del archivo (los elementos con las columnas de imagen vacías no tendrán imágenes).',
      imagesInfoNoColumns: 'El archivo ZIP no tiene columnas de imagen: se conservarán las imágenes de los elementos.',
      columns: 'Columna',
      columnTypeSummary: 'Nivel {{level}} $t(categories:categoryEdit.importSummary.columnType.{{type}})',
      columnTypeExtra: '$t(extraProp.label)',
      columnTypeDescription: 'Descripción ({{language}})',
      columnTypeLabel: 'Etiqueta ({{language}})',
      columnType: {
        code: 'código',
        description: 'descripción',
        label: 'etiqueta',
        extra: '$t(extraProp.label)',
      },
      dataType: 'Tipo de datos',
      title: 'Resumen de importación de categoría',
    },
    reportingData: 'Datos de informes',
    exportToGeoPackage: 'Exportar a GeoPackage',
    exportToGeoPackageSkippedItems: '{{count}} elemento(s) sin una ubicación válida fueron omitidos.',
    generateSamplingPointDataWhisp: {
      buttonLabel: 'Generar análisis Whisp',
      confirmMessage: `¿Generar el análisis Whisp para todos los puntos de muestreo?

- cada punto de muestreo con una ubicación será enviado a Open Foris Whisp para el análisis
- los resultados se combinarán con los datos de los puntos de muestreo y se guardarán en la categoría '${samplingPointDataWhispCategoryName}'
- si la categoría '${samplingPointDataWhispCategoryName}' ya existe, su contenido será reemplazado
- el análisis se ejecuta en segundo plano y puede tardar varios minutos, dependiendo del número de puntos de muestreo`,
    },
  },
}
