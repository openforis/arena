import {
  locationItemExtraDefName,
  samplingPointDataCategoryName,
  samplingPointDataWhispCategoryName,
} from '@core/survey/category'

export default {
  categoryList: {
    batchImport: 'Importer des catégories en lot (depuis un ZIP)',
    batchImportCompleteSuccessfully: `{{importedCategories}} catégories importées avec succès !
{{insertedCategories}} nouvelles
{{updatedCategories}} mises à jour`,
    cloneFromAnotherSurvey: {
      title: 'Cloner une catégorie depuis une autre enquête',
      sourceSurvey: 'Enquête source',
      sourceCategory: 'Catégorie source',
      loadingSurveys: 'Chargement des enquêtes...',
      noSurveysAvailable: 'Aucune enquête disponible',
      selectSurveyFirst: "Sélectionnez d'abord une enquête",
      loadingCategories: 'Chargement des catégories...',
      noCategoriesAvailable: "Aucune catégorie disponible dans l'enquête sélectionnée",
    },
    itemsCount: "Nombre d'éléments",
    structure: 'Structure',
    types: {
      flat: 'Plat',
      hierarchical: 'Hiérarchique',
      reportingData: 'Données de rapport',
      geoPackage: 'GeoPackage',
      samplingPointData: "Données de points d'échantillonnage",
    },
  },
  categoryEdit: {
    importTemplate: {
      templateTypeInfo:
        'Spécifique : les colonnes de cette catégorie (ses niveaux, les langues de l’enquête et ses propriétés supplémentaires). Générique : des colonnes d’exemple (trois niveaux et quelques propriétés supplémentaires) à adapter à n’importe quelle catégorie. Données des points d’échantillonnage : des colonnes d’exemple des données des points d’échantillonnage (trois niveaux et les coordonnées de localisation), sans images.',
      templateTypes: {
        generic: 'Générique',
        samplingPointData: 'Données des points d’échantillonnage',
        specific: 'Spécifique à cette catégorie',
      },
    },
    header: 'Catégorie',
    nameDuplicateNotSaved:
      "Le nom « {{name}} » est déjà utilisé par une autre catégorie, il n'a donc pas été enregistré : modifiez-le avant de quitter l'éditeur.",
    addLevel: 'Ajouter un niveau',
    categoryName: 'Nom de la catégorie',
    cantBeDeleted: `$t(common.cantBeDeletedUsedItem, {'item': 'catégorie'})`,
    cantBeDeletedLevel: `$t(common.cantBeDeletedUsedItem, {'item': 'niveau de catégorie'})`,
    confirmDelete: 'Supprimer la catégorie {{categoryName}} ?\n$t(common.cantUndoWarning)',
    confirmDeleteEmptyCategory: 'La catégorie est **vide** et sera supprimée. Continuer ?',
    confirmDeleteLevel: `Supprimer le niveau de catégorie '{{levelName}}' avec tous ses éléments ?\n$t(common.cantUndoWarning)`,
    confirmDeleteItem: `Supprimer l'élément ?

$t(common.cantUndoWarning)`,
    confirmDeleteItemWithChildren: `Supprimer l'élément avec tous ses enfants ?

$t(common.cantUndoWarning)`,
    convertToReportingDataCategory: {
      buttonLabel: 'Convertir en données de rapport',
      confirmMessage: `Convertir cette catégorie en catégorie de données de rapport ?

Les niveaux seront renommés en niveau_1, niveau_2... niveau_N et une propriété supplémentaire 'area' sera ajoutée aux éléments.`,
    },
    convertToSimpleCategory: {
      confirmMessage: `Convertir cette catégorie de données de rapport en catégorie simple ?`,
    },
    convertToSamplingPointDataCategory: {
      buttonLabel: "Convertir en Données de points d'échantillonnage",
      confirmMessage: `Convertir cette catégorie en catégorie Données de points d'échantillonnage ?

La catégorie sera renommée en '${samplingPointDataCategoryName}' et une propriété supplémentaire '${locationItemExtraDefName}' sera ajoutée aux éléments.`,
    },
    convertToGeoPackageCategory: {
      buttonLabel: 'Convertir en catégorie GeoPackage',
      confirmMessage: `Convertir cette catégorie en catégorie GeoPackage ?

Une propriété supplémentaire '${locationItemExtraDefName}' sera ajoutée aux éléments.`,
    },
    convertGeoPackageCategoryToSimple: {
      buttonLabel: 'Convertir en catégorie simple',
      confirmMessage: `Convertir cette catégorie GeoPackage en catégorie simple ?

La propriété supplémentaire '${locationItemExtraDefName}' sera déverrouillée : elle pourra être renommée, son type modifié ou elle pourra être supprimée comme n'importe quelle autre propriété supplémentaire. Ses données ne sont pas affectées.`,
    },
    convertSamplingPointDataCategoryToSimple: {
      buttonLabel: 'Convertir en catégorie simple',
      confirmMessage: `Convertir cette catégorie Données de points d'échantillonnage en catégorie simple ?

Le nom de la catégorie sera effacé (vous devrez lui donner un nouveau nom), et la propriété supplémentaire '${locationItemExtraDefName}' sera déverrouillée : elle pourra être renommée, son type modifié ou elle pourra être supprimée comme n'importe quelle autre propriété supplémentaire. Ses données ne sont pas affectées.`,
    },
    geoPackageCategory: 'Cette catégorie a des capacités géographiques',
    geoPackageCategoryInfo: `Cette catégorie possède une propriété supplémentaire nommée '${locationItemExtraDefName}', qui lui permet d'être exportée au format GeoPackage.`,
    samplingPointDataCategoryType: "Ceci est la catégorie Données de points d'échantillonnage",
    samplingPointDataCategoryTypeInfo: `Il s'agit d'une catégorie prédéfinie pour les données de points d'échantillonnage. Elle possède une propriété supplémentaire nommée '${locationItemExtraDefName}', qui lui permet d'être exportée au format GeoPackage.`,
    samplingPointDataCategoryLocationMissing: `La propriété supplémentaire '${locationItemExtraDefName}' est manquante`,
    createCategory: {
      dialogTitle: 'Nouvelle catégorie',
      menuLabel: 'Ajouter une catégorie',
      simple: 'Catégorie simple',
      otherTypes: 'Autres types de catégorie',
    },
    createSamplingPointDataCategory: {
      buttonLabel: "Catégorie Données de points d'échantillonnage",
      description:
        "Catégorie prédéfinie pour les données de points d'échantillonnage, incluant un champ de localisation pour chaque élément.",
      message: `Créer une nouvelle catégorie Données de points d'échantillonnage ?

Une propriété supplémentaire '${locationItemExtraDefName}' sera ajoutée aux éléments.`,
    },
    createGeoPackageCategory: {
      buttonLabel: 'Catégorie avec capacités géographiques',
      description:
        'Ajoute un champ de localisation aux éléments, afin que la catégorie puisse être exportée au format GeoPackage.',
      message: `Créer une nouvelle catégorie avec capacités géographiques ?

Une propriété supplémentaire '${locationItemExtraDefName}' sera ajoutée aux éléments.`,
    },
    deleteItem: "Supprimer l'élément",
    level: {
      title: 'Niveau {{levelPosition}}',
      noItemsDefined: 'Aucun élément défini',
      selectItemFromPreviousLevel: 'Sélectionnez un élément du niveau précédent',
    },

    importSummary: {
      columnTypeImage: 'Image {{index}}',
      imagesInfo:
        "{{count}} fichiers image trouvés dans le fichier ZIP : les images des éléments seront remplacées par celles du fichier (les éléments dont les colonnes d'image sont vides n'auront pas d'images).",
      imagesInfoNoColumns: "Le fichier ZIP n'a pas de colonnes d'image : les images des éléments seront conservées.",
      columns: 'Colonne',
      columnTypeSummary: 'Niveau {{level}} $t(categories:categoryEdit.importSummary.columnType.{{type}})',
      columnTypeExtra: '$t(extraProp.label)',
      columnTypeDescription: 'Description ({{language}})',
      columnTypeLabel: 'Étiquette ({{language}})',
      columnType: {
        code: 'code',
        description: 'description',
        label: 'étiquette',
        extra: '$t(extraProp.label)',
      },
      dataType: 'Type de données',
      title: "Résumé de l'importation de catégorie",
    },
    reportingData: 'Données de rapport',
    exportToGeoPackage: 'Exporter vers GeoPackage',
    exportToGeoPackageSkippedItems: '{{count}} élément(s) sans emplacement valide ont été ignorés.',
    generateSamplingPointDataWhisp: {
      buttonLabel: "Générer l'analyse Whisp",
      confirmMessage: `Générer l'analyse Whisp pour tous les points d'échantillonnage ?

- chaque point d'échantillonnage avec un emplacement sera envoyé à Open Foris Whisp pour l'analyse
- les résultats seront combinés avec les données des points d'échantillonnage et enregistrés dans la catégorie '${samplingPointDataWhispCategoryName}'
- si la catégorie '${samplingPointDataWhispCategoryName}' existe déjà, son contenu sera remplacé
- l'analyse s'exécute en arrière-plan et peut prendre plusieurs minutes, selon le nombre de points d'échantillonnage`,
    },
  },
}
