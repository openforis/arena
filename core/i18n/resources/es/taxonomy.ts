export default {
  cantBeDeleted: "$t(common.cantBeDeletedUsedItem, {'item': 'taxonomía'})",
  cloneFromAnotherSurvey: {
    title: 'Clonar taxonomía de otra encuesta',
    sourceSurvey: 'Encuesta de origen',
    sourceTaxonomy: 'Taxonomía de origen',
    loadingSurveys: 'Cargando encuestas...',
    noSurveysAvailable: 'No hay encuestas disponibles',
    selectSurveyFirst: 'Seleccione primero una encuesta',
    loadingTaxonomies: 'Cargando taxonomías...',
    noTaxonomiesAvailable: 'No hay taxonomías disponibles en la encuesta seleccionada',
  },
  confirmDelete: '¿Eliminar la taxonomía {{taxonomyName}}?\n$t(common.cantUndoWarning)',
  createTaxonomy: {
    dialogTitle: 'Nueva taxonomía',
  },
  edit: {
    nameDuplicateNotSaved:
      'El nombre "{{name}}" ya lo usa otra taxonomía, por lo que no se ha guardado: cámbielo antes de salir del editor.',
    taxonomyListName: 'Nombre de la lista de taxonomía',
    taxaNotImported: 'Taxones no importados',
    family: 'Familia',
    genus: 'Género',
    scientificName: '$t(surveyForm:nodeDefTaxon.scientificName)',
    synonym: 'Sinónimo / Latín',
    importMissingPublishedTaxa:
      '{{count}} taxón/taxa publicado/s no encontrado/s en el archivo importado: dejado/s sin cambios, después de los importados. Códigos: {{codes}}',
    importMissingPublishedTaxaTruncated: '$t(taxonomy:edit.importMissingPublishedTaxa) (+{{extra}} más)',
    addTaxon: 'Añadir taxón',
    deleteTaxonConfirm: '¿Eliminar el taxón {{code}} - {{scientificName}}?\n$t(common.cantUndoWarning)',
    filterTaxa: 'Filtro',
    filterTaxaInfo:
      'Muestra solo los taxones cuyo código, familia, género, nombre científico o nombre vernáculo contiene el texto escrito (sin distinguir mayúsculas). Mientras los taxones están filtrados no se pueden mover hacia arriba o abajo: use Posición en el formulario del taxón.',
    noTaxaMatchingFilter: 'Ningún taxón coincide con el filtro',
    importTemplate: {
      templateTypeInfo:
        'Específica: las columnas de esta taxonomía (sus idiomas vernáculos y propiedades adicionales). Genérica: columnas de ejemplo (sinónimo, algunos idiomas vernáculos y propiedades adicionales) para adaptar a cualquier taxonomía.',
      templateTypes: {
        generic: 'Genérica',
        specific: 'Específica de esta taxonomía',
      },
    },
    sortTaxa: 'Ordenar',
    sortTaxaBy: {
      code: 'Por código',
      scientificName: 'Por nombre científico',
    },
    sortTaxaConfirm: {
      code: '¿Ordenar todos los taxones por código? Los taxones predefinidos (Desconocido, No listado) quedan al final.',
      scientificName:
        '¿Ordenar todos los taxones por nombre científico? Los taxones predefinidos (Desconocido, No listado) quedan al final.',
    },
    vernacularLanguages: {
      confirmDeleteWithNames:
        '¿Quitar el idioma {{language}}? Se eliminarán {{count}} nombre(s) vernáculo(s) en este idioma.\n$t(common.cantUndoWarning)',
      confirmDelete: '¿Quitar el idioma {{language}}?',
      empty: 'Ningún idioma',
      info: 'Idiomas de los nombres vernáculos de los taxones. No se puede quitar un idioma usado por nombres vernáculos publicados; los no publicados se eliminan junto con él.',
      title: 'Idiomas vernáculos',
    },
    taxonEditor: {
      addVernacularName: 'Añadir nombre',
      deleteVernacularName: 'Eliminar nombre',
      vernacularNamePublished: 'Nombre publicado: se puede renombrar pero no eliminar',
      codePublished: 'El código de un taxón publicado no se puede cambiar',
      position: 'Posición',
      title: 'Taxón',
      titleNew: 'Nuevo taxón',
      vernacularNames: 'Nombres vernáculos',
    },
  },
  header: 'Taxonomía',
  taxaCount: 'Recuento de taxones',
  vernacularNameLabel: 'Etiqueta de nombre vernáculo',
}
