export default {
  addChildTo: 'Ajouter à {{nodeDefLabel}}',
  addChildToTitle: 'Ajouter un nouveau nœud à {{nodeDefLabel}}',
  addChildToTypes: {
    boolean: 'Booléen',
    code: 'Code',
    coordinate: 'Coordonnée',
    date: 'Date',
    decimal: 'Décimal',
    geo: 'Géospatial',
    entity: 'Tableau ou formulaire',
    file: 'Fichier',
    integer: 'Entier',
    taxon: 'Taxon',
    text: 'Texte',
    time: 'Heure',
    // éléments de mise en page
    formHeader: 'En-tête de formulaire',
  },
  aiTranslateLabels: 'IA : Traduire les étiquettes',
  clone: `Cloner '{{nodeDefLabel}}'`,
  cloneFromAnotherSurvey: {
    title: 'Cloner un nœud depuis un autre formulaire',
    expandToLoadNodes: 'Développer pour charger les nœuds',
    loadingSurveyNodes: 'Chargement des nœuds du formulaire...',
    errorLoadingSurveyNodes: 'Erreur lors du chargement des nœuds du formulaire',
    noNodesAvailable: 'Aucun nœud disponible',
    loadingSurveys: 'Chargement des formulaires...',
    noSurveysAvailable: 'Aucun formulaire disponible',
    sourceNode: 'Nœud source',
    targetEntityCurrentSurvey: 'Entité cible (formulaire actuel)',
  },
  completion: '{{percent}} % complété',
  compressFormItems: `Compresser les éléments du formulaire pour '{{nodeDefLabel}}'`,
  confirmClearNonApplicableValues: `Les champs suivants ne seront plus pertinents et leurs valeurs seront effacées :

{{nodeDefLabels}}

Continuer ?`,
  confirmNodeDelete: 'Êtes-vous sûr(e) de vouloir supprimer ce {{nodeDefType}} ({{nodeDefLabel}}) ?',
  confirmUpdateDependentEnumeratedEntities: `Si vous continuez, certaines entités énumérées ({{entityDefs}}) seront ré-énumérées,  
supprimant les valeurs existantes insérées dans celles-ci (le cas échéant).  
Continuer ?`,
  convert: `Convertir '{{nodeDefLabel}}'`,
  copyPath: 'Copier le chemin',
  delete: `Supprimer '{{nodeDefLabel}}'`,
  downloadPrintableDocument: 'Télécharger le document imprimable (Word)',
  downloadPrintableDocumentPdf: 'Télécharger le document imprimable (PDF)',
  edit: `Modifier '{{nodeDefLabel}}'`,
  exportLabels_csv: 'Exporter les étiquettes (CSV)',
  exportLabels_xlsx: 'Exporter les étiquettes (Excel)',
  formEditActions: {
    preview: 'Aperçu',
    previewDesktop: 'Aperçu (ordinateur)',
    previewMobile: 'Aperçu (mobile)',
    previewOptions: "Options d'aperçu",
  },
  formEntryActions: {
    confirmDemote: 'Êtes-vous sûr(e) de vouloir rétrograder cet enregistrement vers {{name}} ?',
    confirmPromote: `Êtes-vous sûr(e) de vouloir **promouvoir cet enregistrement vers {{name}}** ?  
Vous ne pourrez plus le modifier`,
    confirmPromoteWithErrors: `**Cet enregistrement contient des erreurs**.  
$t(surveyForm:formEntryActions.confirmPromote)`,
    confirmDelete: 'Êtes-vous sûr(e) de vouloir supprimer cet enregistrement ?\n\n$t(common.cantUndoWarning)',
    closePreview: "Fermer l'aperçu",
    demoteTo: 'Rétrograder vers {{stepPrev}}',
    promoteTo: 'Promouvoir vers {{stepNext}}',
    step: 'Étape {{id}} ({{name}})',
  },
  hidePages: 'Masquer les pages',
  importLabels: 'Importer les étiquettes depuis Excel ou CSV',
  mobilePreview: {
    device: {
      phone: 'Téléphone',
      tablet: 'Tablette',
    },
    error: "Erreur lors du chargement de l'aperçu mobile : {{error}}",
    differences: `**Différences avec Arena Mobile sur un appareil réel**
- **Date et heure** : saisies dans un champ texte (DD/MM/YYYY, HH:mm) au lieu des sélecteurs de date/heure de l'appareil
- **Cartes** : non disponibles (les boutons de carte affichent un espace réservé ; pas de cartes hors ligne ni PDF)
- **Position** : fournie par le navigateur (généralement moins précise que le GPS de l'appareil) ; pas de récepteurs GPS externes
- **Photos et fichiers** : sélectionnés depuis l'ordinateur ; pas de prise de vue avec l'appareil photo ni de position de la photo (EXIF)
- **Clavier et gestes** : clavier physique et souris au lieu du clavier à l'écran et des balayages
- **Données** : conservées uniquement en mémoire, perdues au rechargement ; pas de liste des enregistrements, de synchronisation ni d'export`,
    note: "Approximation d'Arena Mobile exécuté dans le navigateur avec l'enquête en brouillon.",
    orientation: {
      landscape: 'Paysage',
      portrait: 'Portrait',
    },
    reload: 'Recharger',
    title: 'Aperçu mobile',
  },
  move: `Déplacer '{{nodeDefLabel}}'`,
  movePageDown: 'Descendre la page',
  movePageUp: 'Monter la page',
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
    typeCodeOrLabel: "Saisissez le code ou l'étiquette",
    option: 'Option {{value}}',
  },
  nodeDefCoordinate: {
    coordinate: 'Coordonnée',
    latLong: 'Lat, Long',
    srs: 'SRS',
    x: 'X',
    y: 'Y',
    showOnMap: 'Afficher sur la carte',
    accuracy: 'Précision',
    altitude: 'Altitude',
    altitudeAccuracy: "Précision de l'altitude",
  },
  nodeDefEditFormActions: {
    columns: 'Colonnes',
    confirmConvert: 'Convertir l\'attribut "{{name}}" en "{{toType}}" ?',
    confirmDelete:
      'Êtes-vous sûr(e) de vouloir supprimer définitivement cette définition de nœud : {{ name }} ?\n\n$t(common.cantUndoWarning)',
  },
  nodeDefEntityForm: {
    addNewEntity: 'Ajouter un nouveau {{name}}',
    confirmDelete: 'Êtes-vous sûr(e) de vouloir supprimer cette entité ?',
    select: 'Sélectionnez un(e) {{name}} :',
    selectedEntity: '{{name}} sélectionné(e) :',
  },
  nodeDefFile: {
    enlargeImage: 'Cliquer pour agrandir',
    errorLoadingPreview: "Erreur lors du chargement de l'aperçu",
    fileUuid: 'UUID du fichier',
    fileName: 'Nom du fichier',
    imagePreview: "Aperçu de l'image",
    locationInformationNotFound: 'Informations de localisation introuvables dans le fichier',
  },
  nodeDefGeo: {
    confirmDelete: 'Supprimer cette valeur Géospatiale ?',
    geoJSON: 'GeoJSON',
    invalidGeoJsonFileUploaded: 'Fichier GeoJSON invalide téléversé',
  },
  nodeDefsTranslation: {
    apply: 'Appliquer les traductions',
    applySuccess: 'Traductions appliquées avec succès',
    aiSuggestion: 'IA',
    current: 'Actuel',
    custom: 'Personnalisé',
    defaultDescription: 'Description par défaut',
    defaultLabel: 'Étiquette par défaut',
    failed_one: "L'IA n'a pas pu produire {{count}} traduction ; elle n'a pas de suggestion de l'IA.",
    failed_other: "L'IA n'a pas pu produire {{count}} traductions ; elles n'ont pas de suggestion de l'IA.",
    notDone_one:
      "L'exécution a été arrêtée avant de demander {{count}} traduction ; elle n'a pas de suggestion de l'IA.",
    notDone_other:
      "L'exécution a été arrêtée avant de demander {{count}} traductions ; elles n'ont pas de suggestion de l'IA.",
    path: 'Chemin',
    showDescriptions: 'Afficher les descriptions',
    title: 'Traduire les étiquettes des définitions de nœuds',
  },
  nodeDefsTreeSelectMode: {
    allNodeDefs: 'Tous les nœuds',
    onlyPages: 'Uniquement les pages',
  },
  nodeDefTaxon: {
    code: '$t(common.code)',
    scientificName: 'Nom scientifique',
    vernacularName: 'Nom vernaculaire',
    vernacularNameAlwaysIncludedIfSingle: "Nom vernaculaire toujours inclus s'il est unique",
    vernacularNameAlwaysIncludedIfSingleInfo: `- **Activé** : si cette option est activée et qu'un taxon n'a qu'un seul nom vernaculaire défini, ce nom vernaculaire sera automatiquement enregistré avec les données lorsque le taxon est sélectionné.  
- **Désactivé** : seul le code du taxon et le nom scientifique seront enregistrés, même si le taxon a un seul nom vernaculaire.`,
    vernacularNameSelectionKept: 'Sélection du nom vernaculaire conservée',
    vernacularNameSelectionKeptInfo: `- **Activé** : lorsqu'un taxon est sélectionné à l'aide d'un nom vernaculaire (commun), le nom vernaculaire spécifique utilisé pour la recherche sera également enregistré dans les données.  
- **Désactivé** : seul le code du taxon et le nom scientifique seront enregistrés, quel que soit le nom vernaculaire utilisé lors de la recherche.  
Dans Arena Mobile :  
- **Activé** : chaque nom vernaculaire apparaît comme un élément séparé dans la liste des résultats de recherche.
- **Désactivé** : tous les noms vernaculaires d'un taxon sont regroupés et affichés avec le taxon (combinés dans une seule entrée). En conséquence, la liste de saisie automatique contient moins d'éléments.`,
    visibleFields: 'Champs visibles',
  },
  pageComplete: 'Complète',
  pagesValidationProgress: '{{valid}}/{{total}} pages valides ({{percent}} %)',
  pathCopiedToClipboard: 'Chemin copié dans le presse-papiers',
  printableExport: {
    title: 'Exporter le document imprimable',
    exportDocument: 'Exporter le document',
    format: 'Format',
    formats: {
      pdf: 'PDF',
      docx: 'Word',
    },
    scope: 'Contenu',
    scopes: {
      full: 'Formulaire complet',
      currentPage: 'Page actuelle uniquement ({{entityLabel}})',
    },
    currentPageUnavailable:
      "Impossible de déterminer l'instance de la page actuelle. Naviguez vers une page spécifique ou exportez le formulaire complet.",
    includeQrCode: 'Inclure un code QR',
    includeQrCodeInfo:
      'Ajoute un code QR sur la première page menant à une copie en lecture seule du PDF de cette entité (valable 1 an).',
    orientation: 'Orientation de la page',
    orientations: {
      portrait: 'Portrait',
      landscape: 'Paysage',
    },
    download: 'Télécharger',
  },
  schemaSummary_csv: 'Résumé du schéma (CSV)',
  schemaSummary_xlsx: 'Résumé du schéma (Excel)',
  schemaSummaryAiDescriptions_csv: 'Résumé du schéma + descriptions IA (CSV)',
  schemaSummaryAiDescriptions_xlsx: 'Résumé du schéma + descriptions IA (Excel)',
  schemaSummaryAiDescriptionsFailed_one:
    "La description IA n'a pas pu être générée pour {{count}} champ ; elle reste vide.",
  schemaSummaryAiDescriptionsFailed_other:
    "Les descriptions IA n'ont pas pu être générées pour {{count}} champs ; elles restent vides.",
  schemaSummaryAiDescriptionsNotDone_one: `La description IA n'a pas été générée pour {{count}} champ car l'exécution a été arrêtée ; elle reste vide.`,
  schemaSummaryAiDescriptionsNotDone_other: `Les descriptions IA n'ont pas été générées pour {{count}} champs car l'exécution a été arrêtée ; elles restent vides.`,
  showPages: 'Afficher les pages',
  step: {
    entry: 'Saisie',
    cleansing: 'Nettoyage',
    analysis: 'Analyse',
  },
  subPage: 'Sous-page',
  tableDeleteSelectedConfirm: 'Supprimer {{count}} lignes sélectionnées ?',
  tableDeleteSelectedDialogTitle: 'Supprimer les lignes sélectionnées',
  tableDeleteSelectedMinCount: 'Nombre minimum de lignes dans ce tableau : {{minCount}}',
  tableDeleteSelectedRows: 'Supprimer les lignes sélectionnées',
  tableImportConfirm: 'Importer',
  tableImportData: 'Importer des données',
  tableImportDestination: 'Importer dans {{recordPath}} / {{tableLabel}}',
  tableImportDialogTitle: 'Importer des données',
  tableImportTemplateHint:
    "Le modèle téléchargé contient une ligne d'exemple. Remplacez-la par vos données avant de valider le fichier.",
  tableImportDryRunAdd: '{{count}} à ajouter',
  tableImportDryRunErrors: '{{count}} erreurs',
  tableImportDryRunSkip: '{{count}} à ignorer',
  tableImportDryRunUpdate: '{{count}} à mettre à jour',
  tableImportValidate: 'Valider le fichier',
  tableSelectionClear: 'Effacer la sélection',
  tableSelectionCount: '{{count}} sélectionnée',
  tableSelectionCount_other: '{{count}} sélectionnées',
}
