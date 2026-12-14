import {
  locationItemExtraDefName,
  samplingPointDataCategoryName,
  samplingPointDataWhispCategoryName,
} from '@core/survey/category'

export default {
  common: {
    active: 'Actif',
    add: 'Ajouter',
    advancedFunctions: 'Fonctions avancées',
    and: 'et',
    appName: 'Arena',
    appNameFull: '$t(common.openForis) Arena',
    apply: 'Appliquer',
    aggregateFunction: "Fonction d'agrégation",
    aggregateFunction_other: "Fonctions d'agrégation",
    attribute: 'Attribut',
    attribute_other: 'Attributs',
    avg: 'Moyenne',
    ascending: 'Croissant',
    areaBased: 'basé sur la surface',
    back: 'Retour',
    baseUnit: 'Unité de base',
    cancel: 'Annuler',
    cancelConfirm: `**Il y a des modifications non sauvegardées**.

Voulez-vous les ignorer ?`,
    cantUndoWarning: 'Cette opération ne peut pas être annulée',
    cantBeDeletedUsedItem: 'Cet {{item}} est utilisé par des définitions de nœud et ne peut pas être supprimé',
    chain: 'Chaîne',
    chain_other: 'Chaînes',
    childrenEmpty: 'Définissez au moins un élément enfant',
    clear: 'Effacer',
    clone: 'Cloner',
    close: 'Fermer',
    cloneFrom: 'Cloner depuis',
    cnt: 'Compter',
    code: 'Code',
    collapse: 'Réduire',
    confirm: 'Confirmer',
    convert: 'Convertir',
    copy: 'Copier',
    createdWith: 'Créé avec',
    createdWithApp: `$t(common.createdWith) {{app}}`,
    cycle: 'Cycle',
    cycle_other: 'Cycles',
    dateCreated: 'Date de création',
    dateLastModified: 'Date de dernière modification',
    delete: 'Supprimer',
    deleted: 'Supprimé !',
    descending: 'Décroissant',
    description: 'Description',
    description_other: 'Descriptions',
    designerNotes: 'Notes du concepteur',
    designerNotesInfo: `Les notes du concepteur ne seront visibles que dans le concepteur de formulaire et ne seront pas visibles dans le formulaire de saisie de données.`,
    details: 'Détails',
    dimension: 'Dimension',
    dimension_other: 'Dimensions',
    done: 'Terminé',
    download: 'Télécharger',
    draft: 'Brouillon',
    edit: 'Modifier',
    elapsed: 'Écoulé',
    email: 'E-mail',
    email_other: 'E-mails',
    emailSentConfirmation: `Un e-mail a été envoyé à {{email}}.

    Veuillez informer la personne de vérifier également le dossier Spam/Courrier indésirable.`,
    logoutServerNotReached:
      'Le serveur est injoignable : votre session sur le serveur est peut-être encore active. Sur un ordinateur partagé, fermez le navigateur.',
    emailSentToSelfConfirmation: `Vous devriez avoir reçu un e-mail à {{email}}.

Veuillez également vérifier le dossier Spam/Courrier indésirable.`,
    empty: 'Vide',
    entity: 'Entité',
    error: 'Erreur',
    error_other: 'Erreurs',
    errorFound: '1 erreur trouvée',
    errorFound_other: '{{count}} erreurs trouvées',
    errorMessage: "Message d'erreur",
    errorMessage_other: "Messages d'erreur",
    expand: 'Développer',
    expandCollapse: '$t(common.expand) / $t(common.collapse)',
    export: 'Exporter',
    exportAll: 'Tout exporter',
    exportToCSV: 'Exporter en CSV',
    exportToExcel: 'Exporter en Excel',
    exportToExcelTooManyItems: "Trop d'éléments à exporter en Excel ; veuillez utiliser l'exportation CSV.",
    expression: 'Expression',
    false: 'Faux',
    fetchError: 'Impossible de charger les données : {{message}}',
    file: 'Fichier',
    file_other: 'Fichiers',
    formContainsErrors: 'Le formulaire contient des erreurs',
    formContainsErrorsCannotContinue: 'Le formulaire contient des erreurs. Veuillez les corriger avant de continuer.',
    formContainsErrorsCannotSave: 'Le formulaire contient des erreurs. Veuillez les corriger avant de sauvegarder.',
    from: 'De',
    function: 'Fonction',
    goToHomePage: "Aller à la page d'accueil",
    goToSurveys: 'Aller aux formulaires',
    group: 'Groupe',
    help: 'Aide',
    hide: 'Masquer',
    hideValue: 'Masquer la valeur',
    id: 'id',
    import: 'Importer',
    importFromExcelOrCSVFile: 'Importer depuis un fichier Excel (.xlsx) ou CSV',
    info: 'Info',
    invalid: 'INVALIDE',
    item: 'Élément',
    item_other: 'Éléments',
    itemAlreadyAdded: 'Élément déjà ajouté',
    label: 'Étiquette',
    label_other: 'Étiquettes',
    language: 'Langue',
    language_other: 'Langues',
    leavePageConfirmMessage: `Il y a des modifications non sauvegardées dans le formulaire. 

En confirmant, toutes les modifications seront perdues.
Voulez-vous continuer ?`,
    local: 'Local',
    loading: 'Chargement...',
    lock: 'Verrouiller',
    showValue: 'Afficher la valeur',
    unlock: 'Déverrouiller',
    max: 'Maximum',
    med: 'Médiane',
    manage: 'Gérer',
    messages: 'Messages',
    measure: 'Mesure',
    measure_other: 'Mesures',
    measurePrevSteps: 'Mesurer les étapes précédentes',
    measurePrevSteps_other: 'Mesures des étapes précédentes',
    min: 'Minimum',
    moveUp: 'Monter',
    moveDown: 'Descendre',
    name: 'Nom',
    new: 'Nouveau',
    next: 'Suivant',
    no: 'Non',
    noItems: `$t(common.no) $t(common.item_other)`,
    notification: 'Notification',
    notification_other: 'Notifications',
    notSpecified: '---Non spécifié---',
    orderBy: 'Trier par',
    of: 'de',
    ok: 'Ok',
    openForis: 'Open Foris',
    openForisShort: 'OF',
    openInNewWindow: 'Ouvrir dans une nouvelle fenêtre',
    options: 'Options',
    owner: 'Propriétaire',
    path: 'Chemin',
    pause: 'Pause',
    preview: 'Mode aperçu',
    previous: 'Précédent',
    publish: 'Publier',
    publishConfirm: `#### Vous êtes sur le point de publier le formulaire {{survey}} ####

###### Le processus de publication va *supprimer définitivement* les informations suivantes ###### 
- Étiquettes associées aux langues supprimées.
- Enregistrements associés aux cycles supprimés.
- Données associées aux champs de formulaire supprimés.

###### Après la publication : ###### 
- Les champs de formulaire ne peuvent pas être modifiés de simple à multiple et vice versa.
- Les codes des éléments de catégorie ne peuvent pas être modifiés.
- Les éléments de catégorie ne peuvent pas être supprimés.
- Les codes de taxonomie ne peuvent pas être modifiés.
- Les taxons ne peuvent pas être supprimés.

**Êtes-vous sûr(e) de vouloir continuer ?**`,
    publishRecordValuesUpdateConfirm: `#### La publication de {{survey}} mettra à jour des données déjà enregistrées ####

{{reasons}}

Cette opération peut modifier ou effacer définitivement des données déjà saisies.

Pour publier sans mettre à jour les données existantes, cochez « Ignorer la mise à jour des données » ci-dessous (non recommandé).`,
    publishRecordValuesUpdateConfirmHeader: 'Les données des enregistrements existants seront mises à jour',
    publishRecordValuesUpdateConfirmOk: 'Publier et mettre à jour les données',
    publishRecordValuesUpdateConfirmInputLabel:
      'Saisissez le nom de l\'enquête "{{strongConfirmRequiredText}}" pour confirmer',
    publishRecordValuesUpdateReasonAttributeChanged:
      'Les attributs suivants seront modifiés, et leurs valeurs dans les enregistrements existants seront automatiquement recalculées : **{{attributeNames}}**.',
    publishRecordValuesUpdateReasonCategoryOrTaxonomyExtraPropChanged:
      "Les attributs suivants utilisent une propriété supplémentaire d'une catégorie ou d'une taxonomie qui a changé, ce qui recalculera leur valeur dans les enregistrements existants : **{{attributeNames}}**.",
    publishSkipDataUpdate: 'Ignorer la mise à jour des données',
    publishSkipDataUpdateConfirmOk: 'Ignorer la mise à jour des données et publier',
    publishSkipDataUpdateImplications: 'Ignorer la mise à jour des données signifie que :\n\n{{implications}}',
    publishSkipDataUpdateImplicationInconsistentData:
      "Les enregistrements existants peuvent ne plus correspondre à la nouvelle définition de l'enquête",
    publishSkipDataUpdateImplicationStaleValues:
      "Les valeurs concernées ne seront pas recalculées tant qu'elles ne seront pas ressaisies manuellement",
    publishSkipDataUpdateImplicationChains:
      'Les chaînes de traitement utilisant ces attributs peuvent produire des résultats obsolètes',
    raiseTicketInSupportForum: `En cas de problèmes, veuillez ouvrir un ticket avec le tag 'arena' dans notre <b>Forum de support</b> : $t(links.supportForum)`,
    record: 'Enregistrement',
    record_other: 'Enregistrements',
    remaining: 'Restant',
    remote: 'Distant',
    required: 'Requis',
    requiredField: 'champ requis',
    reset: 'Réinitialiser',
    refresh: 'Actualiser',
    pressRefreshToReloadPage: 'Appuyez sur Actualiser pour recharger la page.',
    resume: 'Reprendre',
    retry: 'Réessayer',
    role: 'Rôle',
    save: 'Sauvegarder',
    saveAndBack: 'Sauvegarder et retour',
    saved: 'Sauvegardé !',
    samplingPolygon: "Polygone d'échantillonnage",
    show: 'Afficher',
    select: 'Sélectionner',
    selectOne: 'Sélectionnez un...',
    selectAll: 'Tout sélectionner',
    selected: 'Sélectionné',
    showLabels: 'Afficher les étiquettes',
    showLabelsAndNames: 'Afficher les étiquettes et les noms',
    showNames: 'Afficher les noms',
    sort: 'Trier',
    sortAsc: 'Trier croissant',
    sortDesc: 'Trier décroissant',
    sortNone: 'Supprimer le tri',
    srs: 'SRS',
    status: 'Statut',
    sum: 'Somme',
    test: 'Test',
    to: 'À',
    totalItems: 'Total des éléments',
    true: 'Vrai',
    trySplittingFileIntoSmallerChunks: 'Essayez de diviser le fichier en morceaux plus petits.',
    type: 'Type',
    undefinedName: 'Nom non défini',
    unique: 'Unique',
    upload: 'Téléverser',
    uploadErrorConfirm: {
      message: `Erreur lors du téléversement du fichier : {{error}}.\n
Réessayer ?`,
    },
    uploadFileChangedError:
      'Le fichier sélectionné semble avoir été modifié depuis sa sélection. Veuillez le sélectionner à nouveau.',
    uploadingFile: 'Téléversement du fichier ({{progressPercent}}%)',
    value: 'Valeur',
    view: 'Voir',
    warning: 'Avertissement',
    warning_other: 'Avertissements',
    yes: 'Oui',
    date: {
      aMomentAgo: 'Il y a un moment',
      hour: 'heure',
      hour_other: 'heures',
      day: 'jour',
      day_other: 'jours',
      minute: 'minute',
      minute_other: 'minutes',
      week: 'semaine',
      week_other: 'semaines',
      timeDiff: `Il y a {{count}} $t(common.date.{{unit}}, { 'count': {{count}} })`,
    },
    paginator: {
      firstPage: 'Première page',
      goToPage: 'Aller à la page',
      itemsPerPage: 'Éléments par page',
      lastPage: 'Dernière page',
      nextPage: 'Page suivante',
      page: 'Page',
      previousPage: 'Page précédente',
    },
    table: {
      visibleColumns: 'Colonnes visibles',
    },
  },
  confirm: {
    strongConfirmInputLabel: 'Pour confirmer, saisissez le texte suivant : **{{strongConfirmRequiredText}}**',
  },
  dropzone: {
    acceptedFilesMessage:
      "(Seuls les fichiers {{acceptedExtensions}} d'une taille maximale de {{maxSize}} seront acceptés)",
    error: {
      fileNotValid: "Le fichier sélectionné n'est pas valide",
      fileTooBig: 'Le fichier sélectionné est trop volumineux',
      invalidFileExtension: 'Extension de fichier invalide : {{extension}}',
    },
    message: 'Faites glisser et déposez un fichier ici, ou cliquez pour le sélectionner',
    selectedFile: 'Fichier sélectionné',
    selectedFile_other: 'Fichiers sélectionnés',
  },
  error: {
    pageNotFound: 'Page introuvable',
  },
  geo: {
    area: 'Surface',
    vertices: 'Sommets',
    perimeter: 'Périmètre',
  },
  files: {
    header: 'Fichiers',
    missing: ' Fichiers manquants : {{count}}',
    totalSize: 'Taille totale : {{size}}',
    fileName: 'Nom du fichier',
    fileSize: 'Taille du fichier',
  },
  sidebar: {
    collapse: 'Replier le menu',
    expand: 'Déplier le menu',
    logout: 'Déconnexion',
    navigation: 'Navigation principale',
  },
  header: {
    theme: {
      label: 'Thème',
      light: 'Clair',
      dark: 'Sombre',
      system: 'Par défaut du système',
    },
    myProfile: 'Mon profil',
    qrCodeLoginDialog: {
      title: 'Connexion à Arena Mobile via QR code',
      instructions: `1. Démarrez l'application **Arena Mobile** sur votre appareil mobile
2. Accédez au menu **Paramètres**
3. Sélectionnez **Connexion au serveur**
4. Appuyez sur **Connexion via QR code**
5. Scannez le QR code affiché sur cet écran`,
      success: 'Connexion réussie !',
      error: 'Erreur lors de la génération du QR code : {{error}}',
    },
  },
  nodeDefsTypes: {
    integer: 'Entier',
    decimal: 'Décimal',
    text: 'Texte',
    date: 'Date',
    time: 'Heure',
    boolean: 'Booléen',
    code: 'Code',
    coordinate: 'Coordonnée',
    geo: 'Géospatial',
    taxon: 'Taxon',
    file: 'Fichier',
    entity: 'Entité',
  },

  // ====== Modules et vues de l'application
  appModules: {
    home: 'Accueil',
    landing: 'Bienvenue',
    dashboard: 'Tableau de bord',
    surveyNew: 'Nouveau formulaire',
    surveys: 'Formulaires',
    templateNew: 'Nouveau modèle',
    templates: 'Modèles',
    usersAccessRequest: "Demandes d'accès des utilisateurs",
    collectImportReport: "Rapport d'importation Collect",

    surveyInfo: 'Infos du formulaire',
    designer: 'Formulaire',
    formDesigner: 'Concepteur de formulaire',
    surveyHierarchy: 'Hiérarchie',
    surveyDependencyTree: 'Arbre de dépendances',
    surveyCompare: 'Comparer / mettre à jour depuis un fichier',
    category: 'Catégorie',
    categories: 'Catégories',
    nodeDef: 'Définition de nœud',
    taxonomy: 'Taxonomie',
    taxonomies: 'Taxonomies',

    data: 'Données',
    record: '$t(common.record)',
    records: '$t(common.record_other)',
    recordValidationReport: 'Rapport de validation des enregistrements',
    explorer: 'Explorateur',
    map: 'Carte',
    charts: 'Graphiques',
    export: 'Exportation de données',
    import: 'Importation de données',
    validationReport: 'Rapport de validation',
    formPreview: 'Aperçu du formulaire',

    users: 'Utilisateurs',
    user: 'Profil utilisateur',
    userPasswordChange: 'Changer le mot de passe',
    userInvite: 'Inviter un utilisateur',
    userNew: 'Nouvel utilisateur',
    usersSurvey: 'Liste des utilisateurs',
    userGroup: "Groupe d'utilisateurs",
    userGroup_other: "Groupes d'utilisateurs",
    userGroupNew: "Nouveau groupe d'utilisateurs",
    usersList: 'Liste des utilisateurs (tous)',
    user2FADevice: 'Appareil 2FA',
    user2FADevice_other: 'Appareils 2FA',
    user2FADeviceDetails: '$t(appModules.user2FADevice)',
    user2FADeviceList: '$t(appModules.user2FADevice_other)',

    analysis: 'Analyse',
    chain: 'Chaîne',
    chain_other: 'Chaînes',
    virtualEntity: 'Entité virtuelle',
    entities: 'Entités virtuelles',
    virtualEntity_other: '$t(appModules.entities)',
    instances: 'Sessions RStudio',

    message: 'Message',
    message_other: '$t(common.messages)',

    systemAdmin: 'Administration du système',
    systemDashboard: 'Tableau de bord',
    systemStatistics: 'Statistiques',
    appUsage: 'Utilisation des applications',
    jobMonitor: 'Moniteur des tâches',
    systemLogs: 'Journaux système',
    authProviders: 'Fournisseurs de connexion',
    authProvider: 'Fournisseur de connexion',

    help: 'Aide',
    about: 'À propos',
    changelog: 'Journal des modifications',
    whatsNew: 'Nouveautés',
    messageNotifications: 'Notifications',
    termsOfService: "Conditions d'utilisation",
    privacyPolicy: 'Politique de confidentialité',
    userManual: 'Manuel utilisateur',
  },
  surveyDefsLoader: {
    requireSurveyPublish: "Cette section n'est disponible que lorsque le formulaire est publié",
  },
  surveyDependencyTreeView: {
    dependencyTypesLabel: 'Types de dépendance',
    dependencyTypes: {
      applicable: 'Applicabilité',
      defaultValues: 'Valeur par défaut',
      editable: 'Éditable',
      fileName: 'Nom du fichier',
      itemsFilter: "Filtre d'éléments",
      maxCount: 'Nombre maximum',
      minCount: 'Nombre minimum',
      parentCode: 'Code parent',
      validations: 'Validations',
      visible: 'Visible',
    },
    selectAtLeastOneDependencyType: 'Sélectionnez au moins un type de dépendance',
    noDependenciesToDisplay: 'Aucune dépendance à afficher',
  },
  designerView: {
    formPreview: 'Aperçu du formulaire',
  },
  recordView: {
    justDeleted: "Cet enregistrement vient d'être supprimé",
    sessionExpired: "La session d'enregistrement a expiré",
    errorLoadingRecord: "Erreur lors du chargement de l'enregistrement : {{details}}",
    recordEditModalTitle: 'Enregistrement : {{keyValues}}',
    recordNotFound: 'Enregistrement introuvable',
    keyAttributeEditing: {
      lock: "Verrouiller la modification de l'attribut clé",
      unlock: "Autoriser la modification de l'attribut clé",
    },
    qualifierAttributeEditing: {
      lock: "Verrouiller la modification de l'attribut qualificatif",
      unlock: "Autoriser la modification de l'attribut qualificatif",
    },
  },
  dataExplorerView: {
    customAggregateFunction: {
      confirmDelete: "Supprimer cette fonction d'agrégation personnalisée ?",
      sqlExpression: 'Expression SQL',
    },
    editRecord: "Modifier l'enregistrement",
  },
  mapView: {
    changeMarkerColor: 'Modifier la couleur du marqueur',
    createRecord: 'Créer un nouvel enregistrement',
    editRecord: "Modifier l'enregistrement",
    elevation: 'Altitude (m)',
    location: 'Emplacement',
    locationEditInfo: "Double-cliquez sur la carte ou faites glisser le marqueur pour mettre à jour l'emplacement",
    locationNotValidOrOutOfRange: 'Emplacement invalide ou hors de la plage de zone UTM',
    locationUpdated: 'Emplacement mis à jour',
    samplingPointDataLayerName: "Données de points d'échantillonnage - niveau {{level}}",
    samplingPointDataLayerNameLoading: '$t(mapView.samplingPointDataLayerName) (chargement...)',
    samplingPointItemPopup: {
      title: "Élément de point d'échantillonnage",
      levelCode: 'Code du niveau {{level}}',
    },
    selectedPeriod: 'Période sélectionnée',
  },

  mapWorkspace: {
    scenes: {
      tab: 'Sentinel-2',
      title: 'Scènes Sentinel-2',
      menuSearch: 'Rechercher des scènes Sentinel-2 récentes…',
      intro:
        "Sentinel-2 L2A, 10 m. Recherche dans le navigateur à partir d'un index STAC GeoParquet statique, affichage direct depuis le GeoTIFF optimisé pour le cloud de chaque scène. Aucun serveur de tuiles.",
      area: {
        label: 'Zone',
        view: 'Vue de la carte',
        plot: 'Parcelle sélectionnée',
        draw: 'Dessiner une zone',
        drawAgain: 'Redessiner',
      },
      period: {
        label: 'Période',
        hint: "jusqu'à 6 mois en arrière",
        months_one: '{{count}} mois',
        months_other: '{{count}} mois',
      },
      maxCloud: 'Nuages max.',
      minCoverage: 'Couverture min.',
      percent: '{{value}} %',
      chart: {
        title: 'Scènes dégagées par mois',
        allMonths: 'Tous les mois',
        bar_one: '{{month}} : {{count}} scène',
        bar_other: '{{month}} : {{count}} scènes',
      },
      count_one: '{{count}} scène',
      count_other: '{{count}} scènes',
      countInMonth_one: '{{count}} scène en {{month}}',
      countInMonth_other: '{{count}} scènes en {{month}}',
      sort: {
        label: 'Trier',
        newest: 'Plus récentes',
        leastCloud: 'Moins de nuages',
        mostCoverage: 'Meilleure couverture',
      },
      rowDetails: 'Tuile {{tile}} · {{cloud}} de nuages · {{coverage}} de couverture',
      unknownValue: '–',
      thumbnailAlt: 'Aperçu de la scène du {{date}}',
      addAsLayer: 'Ajouter comme couche',
      alreadyOnMap: 'Déjà sur la carte',
      useAsBaseMap: 'Utiliser comme fond de carte',
      loadingScene: 'Chargement de la scène…',
      bands: {
        label: 'Bandes',
        trueColour: 'Couleurs naturelles (rapide, un fichier)',
        falseColourVegetation: 'Fausses couleurs, végétation (B8, B4, B3)',
        swir: 'Infrarouge à ondes courtes (B12, B8A, B4)',
        note: 'Les autres combinaisons de bandes lisent trois fichiers par scène et se chargent donc plus lentement.',
      },
      bandsShort: {
        trueColour: 'couleurs naturelles',
        falseColourVegetation: 'fausses couleurs',
        swir: 'SWIR',
      },
      layerName: 'Sentinel-2 {{date}} · {{tile}} · {{bands}}',
      baseLayerName: '{{name}} (fond de carte)',
      messages: {
        drawing: 'Cliquez sur deux coins opposés de la carte pour dessiner la zone.',
        noPlot: "Ouvrez le marqueur d'une parcelle sur la carte pour rechercher autour.",
        noDrawnArea: 'Dessinez un rectangle sur la carte pour rechercher à l’intérieur.',
        tooLarge: "La zone est trop grande : zoomez jusqu'à ce qu'elle couvre au plus {{max}} tuiles Sentinel-2.",
        outside: 'Les tuiles Sentinel-2 ne couvrent que les latitudes de 80° S à 84° N.',
        error: "Impossible de lire l'index des scènes.",
        retry: 'Réessayer',
        searching_one: 'Recherche dans {{count}} tuile…',
        searching_other: 'Recherche dans {{count}} tuiles…',
        empty: 'Aucune scène ne correspond. Acceptez plus de nuages ou une période plus longue.',
        layerError: "Impossible d'afficher la scène.",
      },
    },
    wms: {
      menuItem: 'Ajouter un service WMS / WMTS…',
      title: 'Ajouter un service WMS / WMTS',
      serviceUrl: 'URL du service',
      serviceUrlPlaceholder: 'https://example.org/geoserver/wms',
      loadLayers: 'Charger les couches',
      loading: 'Chargement…',
      urlHint: 'URL GetCapabilities d’un WMS ou WMTS, ou modèle de tuiles XYZ avec {z}/{x}/{y}',
      insecureUrlHint: 'Ce service utilise http : le navigateur peut bloquer ses tuiles sur cette page https',
      layersCount: '{{count}} couches',
      layersCount_one: '{{count}} couche',
      layersCount_other: '{{count}} couches',
      webMercatorSupported: 'Web Mercator pris en charge',
      webMercatorMissing: 'Aucune couche en Web Mercator',
      truncated: 'seules les {{max}} premières couches sont listées',
      xyzSummary: 'Modèle de tuiles XYZ · aucune capabilities requise',
      layersToAdd: 'Couches à ajouter',
      layerNotWebMercator: 'Non disponible en Web Mercator',
      addAs: 'Ajouter comme',
      addAsOverlay: 'Couche superposée',
      addAsOverlayDescription: 'Affichée au-dessus du fond de carte, dans l’onglet Couches',
      addAsBaseMap: 'Fond de carte',
      addAsBaseMapDescription: 'Remplace le fond de carte, dans le menu Fond de carte',
      displayName: 'Nom affiché',
      displayNameMultiple: 'Chaque couche garde son propre titre',
      imageFormat: 'Format d’image',
      formatPng: 'PNG (transparent)',
      formatJpeg: 'JPEG (plus léger)',
      opacity: 'Opacité',
      attribution: 'Attribution',
      whoSeesIt: 'Qui la voit',
      scopeSurvey: 'Tout le monde dans ce formulaire',
      scopeUser: 'Moi uniquement',
      submitOverlays: 'Ajouter {{count}} couches superposées',
      submitOverlays_one: 'Ajouter {{count}} couche superposée',
      submitOverlays_other: 'Ajouter {{count}} couches superposées',
      submitBaseMaps: 'Ajouter {{count}} fonds de carte',
      submitBaseMaps_one: 'Ajouter {{count}} fond de carte',
      submitBaseMaps_other: 'Ajouter {{count}} fonds de carte',
      removeSelectedBaseMap: 'Retirer le fond de carte personnalisé sélectionné',
      hiddenForSession:
        'Couche masquée jusqu’à la réouverture de la carte : seules les personnes pouvant modifier le formulaire peuvent retirer les couches partagées avec tous',
      errors: {
        fetchLayersFailed: 'Impossible de charger les couches cartographiques personnalisées',
        loadFailed: 'Impossible de charger les couches de ce service',
        saveFailed: 'Impossible d’enregistrer les couches',
        removeFailed: 'Impossible de retirer la couche',
      },
    },
    toolbarLabel: 'Outils de la carte',
    menus: {
      baseMap: 'Fond de carte',
      addData: 'Ajouter des données',
      display: 'Affichage',
      imagery: 'Imagerie',
      tools: 'Outils',
    },
    addData: {
      uploadFile: 'Importer un KML, KMZ ou Shapefile…',
    },
    display: {
      showLocationMarkers: "Marqueurs d'emplacement",
      showMarkersLabels: 'Étiquettes des marqueurs',
      showUtmGrid: 'Grille UTM',
      imageInterpretation: "Interprétation d'images",
      showSamplingPolygon: "Polygone d'échantillonnage",
      showControlPoints: 'Points de contrôle',
      showPlotReferencePoint: 'Point de référence de la parcelle',
    },
    tools: {
      measureDistance: 'Mesurer une distance',
    },
    quick: {
      zoomToData: 'Zoomer sur les données',
      fullScreen: 'Plein écran',
      exitFullScreen: 'Quitter le plein écran',
      noDataToZoom: 'Aucune donnée sur la carte sur laquelle zoomer',
    },
    search: {
      label: 'Rechercher sur la carte',
      placeholderFull: "Clé d'enregistrement ou coordonnées",
      placeholderCompact: 'Coordonnées',
      goTo: 'Aller à {{coordinates}}',
      invalidCoordinates: 'Coordonnées hors limites',
      noMatch: 'Aucun enregistrement ni coordonnées ne correspondent',
      coordinatesHint: 'Saisissez des coordonnées, p. ex. 41.9, 12.5',
    },
    rail: {
      label: 'Panneaux de la carte',
      close: 'Réduire le panneau',
      resize: 'Redimensionner le panneau',
      tabs: {
        layers: 'Couches',
        records: 'Enregistrements',
        legend: 'Légende',
      },
      titles: {
        records: 'Enregistrements sur la carte',
      },
      recordsEmpty: 'Affichez une couche de données du formulaire pour lister ses enregistrements',
    },
    layers: {
      noSurveyData: "Ce formulaire n'a pas de données à afficher sur la carte",
      groups: {
        custom: 'Personnalisées (WMS / WMTS)',
        scenes: 'Scènes Sentinel-2',
        uploaded: 'Fichiers importés',
      },
      opacity: 'Opacité de {{name}}',
      remove: 'Retirer {{name}}',
    },
    legend: {
      marker: "Emplacement de l'enregistrement",
      cluster: "Groupe d'enregistrements proches",
      samplingPolygon: "Polygone d'échantillonnage",
      utmGrid: 'Grille UTM',
      addedLayers: 'Couches ajoutées',
    },
    status: {
      changeNotation: 'Cliquez pour changer de notation',
      notations: {
        latLon: 'Lat, Lon',
        dms: 'DMS',
        utm: 'UTM',
      },
      zoom: 'Zoom',
      scale: 'Échelle',
      recordsInView_one: '{{count}} enregistrement visible',
      recordsInView_other: '{{count}} enregistrements visibles',
    },
    upload: {
      unsupported: 'Fichier non pris en charge : choisissez un fichier KML, KMZ, Shapefile zippé ou GeoJSON',
      tooLarge: 'Le fichier est trop volumineux : {{maxSize}} Mo maximum',
      error: "Le fichier n'a pas pu être lu : {{details}}",
    },
    measure: {
      measureArea: 'Mesurer une surface',
      barLabel: 'Mesure',
      modes: {
        distance: 'Distance',
        area: 'Surface',
      },
      hint: 'Cliquez pour ajouter des points, double-cliquez pour terminer',
      units: 'Unités',
      unitOptions: {
        auto: 'Automatique',
        m: 'Mètres (m)',
        km: 'Kilomètres (km)',
        m2: 'Mètres carrés (m²)',
        ha: 'Hectares (ha)',
        km2: 'Kilomètres carrés (km²)',
      },
      unitSymbols: {
        m: 'm',
        km: 'km',
        m2: 'm²',
        ha: 'ha',
        km2: 'km²',
      },
      perimeter: 'Périmètre {{value}}',
      done: 'Terminé',
    },
    screenshot: {
      quickButton: 'Capture d’écran',
      title: 'Capture de la carte',
      capture: 'Capturer',
      captureView: 'Vue actuelle',
      capturePlot: 'Centrer sur la placette',
      include: 'Inclure',
      includeData: 'Marqueurs et mesures',
      includeScale: 'Barre d’échelle et flèche du nord',
      includeStamp: 'Placette, date, coordonnées, fond de carte',
      saveTo: 'Enregistrer dans',
      targetRecord: 'Joindre à un enregistrement de placette',
      targetRecordHint: 'Enregistrée dans un attribut image',
      targetFile: 'Télécharger uniquement',
      targetFileHint: 'Fichier PNG sur cet ordinateur',
      plot: 'Enregistrement de placette',
      attribute: 'Attribut image',
      fileName: 'Nom du fichier',
      mobileNote:
        'Seuls les attributs image de la placette sont listés. Les équipes de terrain voient cette image dans Arena Mobile une fois l’enregistrement téléchargé sur leur appareil.',
      noPlots:
        'Aucune placette visible sur la carte. Pour joindre l’image à un enregistrement de placette, affichez une couche de localisation dans l’onglet Couches et déplacez la carte jusqu’à une placette.',
      noImageAttributes:
        "Cette placette n’a aucun attribut image modifiable autorisant les captures d’écran (activez « Autoriser l'enregistrement de captures d'écran dans la vue carte » dans le concepteur de formulaires).",
      previewLoading: 'Préparation de l’aperçu…',
      previewAlt: 'Aperçu de la capture de la carte',
      alsoDownload: 'Télécharger aussi',
      downloadPng: 'Télécharger le PNG',
      saving: 'Enregistrement…',
      replace: 'Remplacer',
      keep: 'Garder l’image actuelle',
      confirmReplace: 'Cet attribut contient déjà l’image « {{fileName}} ». La remplacer par la capture ?',
      saved:
        'Capture enregistrée dans {{plot}} › {{attribute}}. Les équipes de terrain la recevront au prochain téléchargement des enregistrements.',
      savedPending:
        'Capture envoyée à {{plot}}. L’enregistrement est encore en cours de mise à jour : vérifiez-le dans un instant.',
      notices: {
        mapHidden:
          'La carte est masquée sur cet écran. Fermez le panneau latéral ou agrandissez la fenêtre, puis réessayez.',
        tilesMissing:
          'Tuiles de carte omises (leur serveur ne le permet pas ou elles ne se sont pas chargées) : {{count}}',
        equalEarth:
          'Le fond de carte Equal Earth ne peut pas être capturé. Choisissez un autre fond de carte dans le menu Fond de carte.',
      },
      errors: {
        captureFailed: 'Impossible de capturer la carte : {{details}}',
        cannotEditRecord: 'Vous ne pouvez pas modifier cet enregistrement (ou le formulaire n’est pas publié).',
        fileTooLarge: 'L’image fait {{size}} Mo, au-delà des {{limit}} Mo autorisés pour cet attribut.',
        quotaExceeded: 'Espace de stockage des fichiers insuffisant dans ce formulaire.',
        plotNotFound: 'La placette est introuvable dans l’enregistrement. Elle a peut-être été supprimée.',
        saveFailed: 'La capture n’a pas été enregistrée : {{details}}',
        fileNameRequired: 'Saisissez un nom de fichier.',
        rowNotConfirmed:
          'La nouvelle ligne pour l’image n’a pas été confirmée à temps : la capture n’a pas été enregistrée. Vérifiez l’enregistrement avant de réessayer.',
        notApplicable: 'L’image ne peut pas être ajoutée : l’attribut n’est pas applicable dans cette parcelle.',
        clearsOtherValues:
          'La capture n’a pas été enregistrée : l’ajouter effacerait des valeurs d’autres champs de l’enregistrement. Ajoutez-la depuis l’éditeur d’enregistrement.',
      },
    },
  },

  samplingPolygonOptions: {
    circle: 'Cercle',
    controlPointOffsetEast: 'Décalage Est du point de référence (m)',
    controlPointOffsetNorth: 'Décalage Nord du point de référence (m)',
    lengthLatitude: 'Longueur Latitude (m)',
    lengthLongitude: 'Longueur Longitude (m)',
    numberOfControlPoints: 'Nombre de points de contrôle',
    numberOfPointsEast: 'Nombre de points de contrôle Est',
    numberOfPointsNorth: 'Nombre de points de contrôle Nord',
    offsetEast: 'Décalage Est (m)',
    offsetNorth: 'Décalage Nord (m)',
    radius: 'Rayon (m)',
    rectangle: 'Rectangle',
    samplingPolygon: "Polygone d'échantillonnage",
    shape: 'Forme',
  },

  surveysView: {
    chains: 'Chaînes',
    confirmUpdateSurveyOwner: `Changer le propriétaire du formulaire "{{surveyName}}" en "{{ownerName}}" ?`,
    cycles: 'Cycles',
    datePublished: 'Date de publication',
    editUserExtraProps: "Modifier les propriétés supplémentaires de l'utilisateur",
    editUserExtraPropsForSurvey:
      'Modifier les propriétés supplémentaires de l\'utilisateur pour le formulaire "{{surveyName}}"',
    filter: 'Filtrer',
    filterPlaceholder: 'Filtrer par nom, étiquette ou propriétaire',
    languages: 'Langues',
    nodes: 'Nœuds',
    noSurveysMatchingFilter: 'Aucun formulaire ne correspond au filtre spécifié',
    onlyOwn: 'Uniquement mes formulaires',
    records: 'Enregistrements',
    recordsCreatedWithMoreApps: 'Enregistrements créés avec plusieurs applications :',
    status: {
      published: 'Publié',
      draft: 'Brouillon',
      'published-draft': 'Publié/Brouillon',
    },
  },
  usersAccessRequestView: {
    status: {
      ACCEPTED: 'Accepté',
      CREATED: 'En attente',
      SELF_REGISTERED: 'Auto-inscrit',
    },
    acceptedBy: 'Acceptée par',
    dateAccepted: "Date d'acceptation",
    createdSurvey: 'Formulaire créé',
    registrationComplete: 'Inscription terminée',
    acceptRequest: {
      accept: 'Accepter',
      acceptRequestAndCreateSurvey: 'Accepter la demande et créer le formulaire',
      confirmAcceptRequestAndCreateSurvey:
        "Accepter la demande d'accès pour **{{email}}** en tant que **{{role}}** et créer un nouveau formulaire **{{surveyName}}** ?",
      error: "Erreur lors de l'acceptation de la demande d'accès : {{error}}",
      requestAcceptedSuccessfully: "Demande d'accès acceptée avec succès. $t(common.emailSentConfirmation)",
      surveyLabelInitial: "(Modifiez le nom et l'étiquette du formulaire si nécessaire)",
      surveyName: 'Nom du formulaire',
      newSurvey: 'Nouveau formulaire',
      requestDetails: 'Détails de la demande',
      template: 'Modèle',
    },
  },
  userView: {
    scale: 'Échelle',
    rotate: 'Faire pivoter',
    dragAndDrop: 'Déposez une image ci-dessus ou',
    upload: 'Téléverser',
    remove: 'Supprimer la photo de profil ?',
    sendNewInvitation: 'Envoyer une nouvelle invitation',
    removeFromSurvey: 'Retirer du formulaire',
    confirmRemove: "Êtes-vous sûr(e) de vouloir révoquer l'accès de {{user}} au formulaire {{survey}} ?",
    removeUserConfirmation: "L'utilisateur {{user}} a été retiré du formulaire {{survey}}",
    maxSurveysUserCanCreate: "Nombre maximum de formulaires que l'utilisateur peut créer",
    preferredUILanguage: {
      label: "Langue d'interface préférée",
      auto: 'Détectée automatiquement ({{detectedLanguage}})',
    },
    newPassword: 'Mot de passe',
    confirmPassword: 'Confirmer le mot de passe',
    manageTwoFactorDevices: {
      label: 'Gérer 2FA',
      title: "Gérer les appareils d'authentification à deux facteurs",
    },
  },
  userPasswordChangeView: {
    changingPasswordForUser: "Changement de mot de passe pour l'utilisateur : {{user}}",
    oldPassword: 'Ancien mot de passe',
    newPassword: 'Nouveau mot de passe',
    confirmPassword: 'Confirmer le nouveau mot de passe',
    changePassword: 'Changer le mot de passe',
    passwordChangedSuccessfully: 'Mot de passe changé avec succès !',
    notAuthorizedToChangePasswordOfAnotherUser:
      "Vous n'êtes pas autorisé(e) à changer le mot de passe d'un autre utilisateur",
  },
  userInviteView: {
    confirmInviteSystemAdmin: "Inviter l'utilisateur {{email}} en tant qu'Administrateur système ?",
    confirmInviteSystemAdmin_other: "Inviter les utilisateurs {{email}} en tant qu'Administrateurs système ?",
    emailSentConfirmationWithSkippedEmails: `$t(common.emailSentConfirmation)

    $t(userInviteView.skippedEmailsNotice)`,
    skippedEmailsNotice: `{{skppedEmailsCount}} adresses ont été ignorées (elles ont déjà été invitées à ce formulaire précédemment) : {{skippedEmails}}`,
    invalidEmailsWarning:
      "L'adresse e-mail {{emails}} n'a pas pu être jointe et n'existe peut-être pas. Elle a été conservée dans la liste ci-dessous : veuillez la corriger ou la supprimer, puis réessayer l'invitation.",
    invalidEmailsWarning_other:
      "Les adresses e-mail {{emails}} n'ont pas pu être jointes et n'existent peut-être pas. Elles ont été conservées dans la liste ci-dessous : veuillez les corriger ou les supprimer, puis réessayer l'invitation.",
    groupPermissions: {
      label: 'Permissions',
      systemAdmin: `
        <li>Droits d'accès complets au système</li>`,
      surveyManager: `
        <li>Formulaires : 
          <ul>
            <li>créer</li>
            <li>cloner</li>
            <li>modifier ses propres formulaires</li>
            <li>supprimer ses propres formulaires</li>
          </ul>
        </li>
        <li>Utilisateurs :
          <ul>
            <li>inviter des utilisateurs dans ses propres formulaires</li>
          </ul>
        </li>
        $t(userInviteView.groupPermissions.dataAnalyst)`,
      surveyAdmin: `
        <li>Formulaires : 
          <ul>
            <li>cloner</li>
            <li>modifier ses propres formulaires</li>
            <li>supprimer ses propres formulaires</li>
          </ul>
        </li>
        <li>Utilisateurs :
          <ul>
            <li>inviter des utilisateurs dans ses propres formulaires</li>
          </ul>
        </li>
        $t(userInviteView.groupPermissions.dataAnalyst)`,
      surveyEditor: `
        <li>Formulaires : 
          <ul>
            <li>modifier ses propres formulaires</li>
          </ul>
        </li>
        $t(userInviteView.groupPermissions.dataAnalyst)`,
      dataAnalyst: `
        <li>Données : 
          <ul>
            $t(userInviteView.groupPermissions.dataCleanserData)
            <li>accès à l'outil Carte</li>
          </ul>
        </li>
        <li>Analyse :
          <ul>
            <li>accès complet à tous les outils</li>
          </ul>
        </li>`,
      dataCleanser: `
        <li>Données : 
          <ul>
            $t(userInviteView.groupPermissions.dataCleanserData)
          </ul>
        </li>`,
      dataCleanserData: `
        $t(userInviteView.groupPermissions.dataEditorData)
        <li>accès aux outils de validation des données</li>
        <li>soumettre des enregistrements à la phase "Analyse"</li>`,
      dataEditor: `
        <li>Données : 
          <ul>$t(userInviteView.groupPermissions.dataEditorData)</ul>
        </li>`,
      dataEditorData: `
        <li>ajouter de nouveaux enregistrements (ses propres formulaires)</li>
        <li>modifier les enregistrements existants (ses propres formulaires)</li>
        <li>soumettre des enregistrements à la phase "Nettoyage"</li>`,
      surveyGuest: `
        <li>Données :
          <ul>
            <li>consulter les enregistrements (ses propres formulaires), sans les modifier</li>
          </ul>
        </li>`,
    },
    messageOptional: 'Message (optionnel)',
    messageInfo: `Le message apparaîtra dans l'e-mail envoyé à l'utilisateur. 
Il peut être du texte simple ou du langage Markdown (https://www.markdownguide.org).`,
    sendInvitation: "Envoyer l'invitation",
    surveyNotPublishedWarning: `**Attention** : le formulaire n\'est pas publié.
      Les utilisateurs ne peuvent être invités qu\'avec les rôles d'***$t(auth:authGroups.systemAdmin.label)*** et ***$t(auth:authGroups.surveyAdmin.label)***.
      Si vous souhaitez inviter des utilisateurs avec d'autres rôles, vous devez d'abord publier le formulaire.`,
    typeEmail: 'Saisissez une adresse e-mail, puis appuyez sur le bouton Ajouter',
  },
  user: {
    mapApiKeys: {
      title: 'Clés API de carte',
      mapProviders: {
        planet: 'Planet',
      },
      keyIsCorrect: 'Cette clé API est valide',
      keyIsNotCorrect: "Cette clé API n'est PAS valide",
    },
    title: 'Titre',
    titleValues: {
      mr: 'M.',
      ms: 'Mme',
      preferNotToSay: 'Préfère ne pas préciser',
    },
  },
  chainView: {
    baseUnit: {
      confirmDelete:
        'En supprimant l\'unité de base, vous décocherez toutes les sélections "variable basée sur la surface". Continuer ?',
    },
    downloadSummaryJSON: 'Télécharger le résumé (JSON)',
    mauFile: {
      upload: 'Importer MAU.zip',
      download: 'Télécharger MAU.zip',
      delete: 'Supprimer MAU.zip',
      confirmCycleAssociation: 'Le fichier MAU.zip sera associé au cycle actuel ({{cycle}}). Voulez-vous continuer ?',
      confirmReplace: 'Un fichier MAU.zip a déjà été importé pour cette chaîne. Voulez-vous le remplacer ?',
      confirmDelete: 'Supprimer le fichier MAU.zip importé pour cette chaîne ?',
      uploadComplete: 'Fichier MAU.zip importé avec succès',
      deleteComplete: 'Fichier MAU.zip supprimé',
      invalidFileExtension: 'Veuillez sélectionner un fichier .zip',
    },
    phase1Category: 'Catégorie de 1ère phase',
    phase1CategoryInfo: 'Sélectionnez la catégorie contenant les échantillons de la 1ère phase.',
    phase2JoinEntity: {
      label: 'Entité de jointure (2e phase)',
      info: "Entité utilisée pour joindre l'unité de base à la catégorie de 1ère phase : l'entité de l'unité de base elle-même, ou l'une de ses entités parentes.",
    },
    phase2AsSamplingPointData: {
      label: 'Joindre en utilisant le lien Sampling Point Data',
      info: "La ou les clés de l'entité de 2e phase sont lues dans la table Sampling Point Data, qui est la même table utilisée pour la 1ère phase.",
    },
    phase1JoinAttribute: {
      label: 'Attribut de jointure (1ère phase)',
      info: "Sélectionnez la colonne de la table $t(chainView.phase1Category) (une propriété supplémentaire, ou « code ») utilisée pour la joindre à l'entité de jointure de la 2e phase.",
    },
    phase2JoinAttribute: {
      label: 'Attribut de jointure (2e phase)',
      info: "Sélectionnez l'attribut (de l'entité de 2e phase) à joindre avec la table de 1ère phase ; sa valeur est comparée à l'attribut de jointure de la 1ère phase précédent.",
    },
    formLabel: 'Étiquette de la chaîne de traitement',
    formName: 'Nom de la chaîne de traitement',
    nameDuplicateNotSaved:
      "Le nom « {{name}} » est déjà utilisé par une autre chaîne de traitement, il n'a donc pas été enregistré : modifiez-le avant de quitter l'éditeur.",
    createChain: {
      dialogTitle: 'Nouvelle chaîne de traitement',
    },
    basic: 'Basique',
    records: 'Enregistrements',
    recordsInStepCount: '{{step}} : {{recordsCount}}',
    submitOnlyAnalysisStepDataIntoR: "Soumettre uniquement les données de l'étape d'analyse à RStudio",
    submitOnlySelectedRecordsIntoR: 'Soumettre uniquement les enregistrements sélectionnés à RStudio',
    includeEntitiesWithoutData: 'Inclure les entités sans données',
    cannotStartRStudio: {
      common: 'Impossible de démarrer RStudio',
      noRecords: "$t(chainView.cannotStartRStudio.common) : il n'y a aucun enregistrement à soumettre",
      surveyNotPublished: "$t(chainView.cannotStartRStudio.common) : publiez d'abord le formulaire",
    },
    nonResponseBiasCorrection: 'Correction du biais de non-réponse',
    nonResponseBiasCorrectionInfo: `Pour implémenter la méthode d'ajustement par classes de pondération, ajoutez 'design_psu' et 'design_ssu' dans la table de catégories de strate comme propriétés numériques supplémentaires.`,
    pValue: 'Valeur P',
    resultsBackFromRStudio: 'Résultats relus depuis RStudio',
    resultsBackFromRStudioInfo: `Activez cette option si les attributs de résultat calculés dans RStudio doivent être réimportés dans le serveur Arena.
Ce processus peut être lent.`,
    samplingDesign: "Plan d'échantillonnage",
    samplingDesignDetails: "Détails du plan d'échantillonnage",
    samplingStrategyLabel: "Stratégie d'échantillonnage",
    samplingStrategy: {
      simpleRandom: 'Échantillonnage aléatoire simple',
      systematic: 'Échantillonnage systématique',
      stratifiedRandom: 'Échantillonnage aléatoire stratifié',
      stratifiedSystematic: 'Échantillonnage systématique stratifié',
      twoPhase: 'Échantillonnage en deux phases',
    },
    statisticalAnalysis: {
      header: 'Analyse statistique',
      entityToReport: 'Entité à rapporter',
      entityWithoutData: "L'entité {{name}} n'a pas de données",
      filter: 'Filtre (script R)',
      reportingMethod: 'Méthode de rapport',
      reportingMethods: {
        dimensionsCombined: 'Combinaison des dimensions',
        dimensionsSeparate: 'Dimensions séparément',
      },
      reportingArea: 'Surface totale de rapport (ha) (Optionnel)',
      reportingAreaInfo: `Avec un échantillonnage stratifié, indiquez les superficies des strates dans la table de catégories de l'attribut de strate (nom de la colonne 'area')`,
    },
    stratumAttribute: 'Attribut de strate',
    stratumAttributeInfo: "Sélectionnez la variable utilisée pour stratifier l'échantillon.",
    stratumAttribute2ndPhaseInfo: `Sélectionnez la variable utilisée pour sous-stratifier l'échantillon de la 1ère phase avant de tirer le sous-échantillon final et détaillé. Seuls les attributs dont le nom apparaît également comme colonne de la catégorie de la 1ère phase sont affichés.`,
    postStratificationAttribute: 'Attribut de post-stratification',
    areaWeightingMethod: 'Méthode de pondération par surface',
    clusteringEntity: 'Entité de regroupement',
    clusteringEntityInfo: `L'entité définissant les unités primaires d'échantillonnage. Remarque : utilisée exclusivement pour l'analyse en grappes dans le cadre du package R survey.`,
    clusteringOnlyVariances: 'Regroupement uniquement pour les variances',
    errorNoLabel: 'La chaîne doit avoir une étiquette valide',
    dateExecuted: "Date d'exécution",
    deleteChain: 'Supprimer la chaîne',
    deleteConfirm: `Supprimer cette chaîne de traitement ?
    
$t(common.cantUndoWarning)`,
    deleteComplete: 'Chaîne de traitement supprimée',
    cloneFromAnotherSurvey: 'Cloner depuis une autre enquête',
    cloneFromAnotherSurveyDialog: {
      title: 'Cloner la chaîne depuis une autre enquête',
      sourceSurvey: 'Enquête source',
      sourceChain: 'Chaîne source',
      entityCheck: 'Compatibilité des entités',
      entityMissing: "absente dans l'enquête cible",
      skipMissingEntities: "Ignorer les attributs d'analyse des entités absentes dans l'enquête cible",
      noAnalysisAttributes: "Cette chaîne n'a pas d'attributs d'analyse",
      cloneComplete: 'Chaîne clonée avec succès',
      missingEntities:
        "Impossible de cloner : les entités suivantes n'existent pas dans l'enquête cible : {{entities}}",
    },
    cannotSelectNodeDefNotBelongingToCycles: `La définition de nœud "{{label}}" ne peut pas être sélectionnée car elle n'appartient pas à tous les cycles de la chaîne de traitement`,
    cannotSelectCycle:
      "Ce cycle ne peut pas être sélectionné car certaines définitions de nœud n'appartiennent pas à ce cycle",
    copyRStudioCode: `#### Vous êtes sur le point d'ouvrir un serveur RStudio ####  

##### Cliquez sur le bouton OK et ces commandes seront copiées dans votre presse-papiers. #####  

###### RStudio Server sera ouvert ; une fois la console RStudio active, collez et exécutez les lignes suivantes pour importer le code de la chaîne : ######  

{{rStudioCode}}
`,
    copyRStudioCodeLocal: `#### Chaîne de traitement vers RStudio ####  

###### Cliquez sur le bouton OK et ces commandes seront copiées dans votre presse-papiers. ######  

###### Démarrez RStudio sur votre machine (vous devez avoir le package 'rstudioapi' installé). ######  

###### Une fois la console RStudio active, collez et exécutez les lignes suivantes pour importer le code de la chaîne : ######  


{{rStudioCode}}

`,
    entities: {
      new: 'Entité virtuelle',
    },
    reportingDataCategory: 'Nom de la table de catégorie',
    reportingDataAttribute: 'Attribut pour {{level}}',
    reportingDataTableAndJoinsWithAttributes: 'Table de données de rapport et jointures avec les attributs',
    showSamplingAttributes: "Afficher les attributs d'échantillonnage",
  },
  instancesView: {
    title: '$t(appModules.instances)',
    terminate: 'Terminer',
    noSessionRunning: "Aucune session RStudio n'est en cours.",
    noSessionRunningHint: 'Démarrez-en une depuis une chaîne de traitement, avec le bouton RStudio.',
  },
  chain: {
    quantitative: 'Quantitatif',
    categorical: 'Catégoriel',
    addQuantitative: 'Ajouter un attribut quantitatif',
    addCategorical: 'Ajouter un attribut catégoriel',
    emptyNodeDefs: '$t(validationErrors:analysis.analysisNodeDefsRequired)',
    entityExcludedInRStudioScripts:
      "l'entité et toutes les variables de résultats associées seront exclues des scripts RStudio",
    entityWithoutData: "L'entité {{name}} n'a pas de données ; $t(chain.entityExcludedInRStudioScripts)",
    entityNotInCurrentCycle:
      "L'entité {{name}} n'est pas disponible dans le cycle sélectionné ; $t(chain.entityExcludedInRStudioScripts)",
    error: {
      invalidToken: 'Jeton invalide ou expiré',
    },
  },
  itemsTable: {
    unused: 'Inutilisé',
    noItemsAdded: 'Aucun élément ajouté',
    selectedItemsCount: '{{count}} élément sélectionné',
    selectedItemsCount_other: '{{count}} éléments sélectionnés',
  },
  expression: {
    areaOfInterestNotFound: 'Zone d\'intérêt "{{name}}" introuvable : définissez-la dans Infos de l\'enquête → Carte',
    functionHasTooFewArguments: 'La fonction {{fnName}} nécessite au moins {{minArity}} arguments (reçu {{numArgs}})',
    functionHasTooManyArguments: 'La fonction {{fnName}} accepte au maximum {{maxArity}} arguments (reçu {{numArgs}})',
    identifierNotFound: 'Attribut ou entité "{{name}}" introuvable',
    invalid: 'Expression invalide : {{details}}',
    invalidAttributeValuePropertyName:
      "Nom de propriété de valeur d'attribut invalide : {{attributeName}}.{{propName}}",
    invalidCategoryExtraProp: 'Nom de propriété supplémentaire invalide : {{propName}}',
    invalidCategotyName: 'Nom de catégorie invalide : {{name}}',
    invalidTaxonomyExtraProp: 'Nom de propriété supplémentaire de taxonomie invalide : {{propName}}',
    invalidTaxonomyName: 'Nom de taxonomie invalide : {{name}}',
    invalidTaxonVernacularNameLanguageCode:
      'Code de langue de nom vernaculaire de taxon invalide : {{vernacularLangCode}}',
    missingFunctionParameters: 'Paramètres de fonction manquants',
    notSupported:
      'Expression non prise en charge : vérifiez sa syntaxe (par ex. un opérateur manquant entre deux valeurs)',
    undefinedFunction: 'Fonction non définie : {{name}}',
  },

  // ====== Help views
  helpView: {
    about: {
      text: `
À propos
========

$t(common.appNameFull)
--------
 
 * Développé par $t(links.openforis)
 * Version: {{version}}
 * Site web: $t(links.openforisArenaWebsite)
 * Tutoriels vidéo Arena dans l'Académie FAO elearning: $t(links.arenaVideoTutorialsInFaoElearningAcademy)
 * Tutoriels vidéo Arena sur YouTube: $t(links.arenaVideoTutorialsInYouTube)
 * Forum de support: $t(links.supportForum)
 * Arena sur GitHub: $t(links.arenaInGitHub)
 * Scripts R Arena sur GitHub: $t(links.arenaRScriptsInGitHub)
`,
    },
    changelog: {
      title: '$t(appModules.changelog)',
    },
  },

  // ====== Vues du formulaire
  languagesEditor: {
    languages: 'Langue(s)',
  },
  importTemplate: {
    download: 'Télécharger',
    fileFormat: 'Format de fichier',
    fileFormatInfo:
      'Format du tableau du modèle : CSV (fichier texte, valeurs séparées par des virgules) ou Excel (.xlsx).',
    fileFormats: {
      csv: 'CSV',
      xlsx: 'Excel',
    },
    templateType: 'Modèle',
    withImages: 'Inclure les images',
    withImagesInfo:
      'Télécharge un fichier ZIP avec le tableau et un dossier d’images : le tableau contient les colonnes des images (nom de fichier, type d’image, légende et crédit), avec des images d’exemple.',
  },
  taxonomy: {
    header: 'Taxonomie',
    createTaxonomy: {
      dialogTitle: 'Nouvelle taxonomie',
    },
    cantBeDeleted: `$t(common.cantBeDeletedUsedItem, {'item': 'taxonomie'})`,
    confirmDelete: 'Supprimer la taxonomie {{taxonomyName}} ?\n$t(common.cantUndoWarning)',
    cloneFromAnotherSurvey: {
      title: 'Cloner une taxonomie depuis une autre enquête',
      sourceSurvey: 'Enquête source',
      sourceTaxonomy: 'Taxonomie source',
      loadingSurveys: 'Chargement des enquêtes...',
      noSurveysAvailable: 'Aucune enquête disponible',
      selectSurveyFirst: "Sélectionnez d'abord une enquête",
      loadingTaxonomies: 'Chargement des taxonomies...',
      noTaxonomiesAvailable: "Aucune taxonomie disponible dans l'enquête sélectionnée",
    },
    edit: {
      nameDuplicateNotSaved:
        "Le nom « {{name}} » est déjà utilisé par une autre taxonomie, il n'a donc pas été enregistré : modifiez-le avant de quitter l'éditeur.",
      taxonomyListName: 'Nom de la liste de taxonomie',
      taxaNotImported: 'Taxons non importés',
      family: 'Famille',
      genus: 'Genre',
      scientificName: '$t(surveyForm:nodeDefTaxon.scientificName)',
      synonym: 'Synonyme / Latin',
      importMissingPublishedTaxa:
        '{{count}} taxon(s) publié(s) introuvable(s) dans le fichier importé : laissé(s) inchangé(s), après ceux importés. Codes : {{codes}}',
      importMissingPublishedTaxaTruncated: '$t(taxonomy.edit.importMissingPublishedTaxa) (+{{extra}} de plus)',
      addTaxon: 'Ajouter un taxon',
      deleteTaxonConfirm: 'Supprimer le taxon {{code}} - {{scientificName}} ?\n$t(common.cantUndoWarning)',
      filterTaxa: 'Filtre',
      filterTaxaInfo:
        'N’affiche que les taxons dont le code, la famille, le genre, le nom scientifique ou un nom vernaculaire contient le texte saisi (sans tenir compte des majuscules). Tant que les taxons sont filtrés, ils ne peuvent pas être déplacés vers le haut ou le bas : utilisez Position dans le formulaire du taxon.',
      noTaxaMatchingFilter: 'Aucun taxon ne correspond au filtre',
      importTemplate: {
        templateTypeInfo:
          'Spécifique : les colonnes de cette taxonomie (ses langues vernaculaires et propriétés supplémentaires). Générique : des colonnes d’exemple (synonyme, quelques langues vernaculaires et propriétés supplémentaires) à adapter à n’importe quelle taxonomie.',
        templateTypes: {
          generic: 'Générique',
          specific: 'Spécifique à cette taxonomie',
        },
      },
      sortTaxa: 'Trier',
      sortTaxaBy: {
        code: 'Par code',
        scientificName: 'Par nom scientifique',
      },
      sortTaxaConfirm: {
        code: 'Trier tous les taxons par code ? Les taxons prédéfinis (Inconnu, Non listé) restent à la fin.',
        scientificName:
          'Trier tous les taxons par nom scientifique ? Les taxons prédéfinis (Inconnu, Non listé) restent à la fin.',
      },
      vernacularLanguages: {
        confirmDeleteWithNames:
          'Retirer la langue {{language}} ? {{count}} nom(s) vernaculaire(s) dans cette langue seront supprimés.\n$t(common.cantUndoWarning)',
        confirmDelete: 'Retirer la langue {{language}} ?',
        empty: 'Aucune langue',
        info: 'Langues des noms vernaculaires des taxons. Une langue utilisée par des noms vernaculaires publiés ne peut pas être retirée ; les noms non publiés sont supprimés avec elle.',
        title: 'Langues vernaculaires',
      },
      taxonEditor: {
        addVernacularName: 'Ajouter un nom',
        deleteVernacularName: 'Supprimer le nom',
        vernacularNamePublished: 'Nom publié : il peut être renommé mais pas supprimé',
        codePublished: "Le code d'un taxon publié ne peut pas être modifié",
        position: 'Position',
        title: 'Taxon',
        titleNew: 'Nouveau taxon',
        vernacularNames: 'Noms vernaculaires',
      },
    },
    taxaCount: 'Nombre de taxons',
    vernacularNameLabel: 'Étiquette du nom vernaculaire',
  },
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
  itemImages: {
    title: 'Images',
    add: 'Ajouter une image',
    addHint:
      "Cliquez, déposez ou collez une image (JPEG, PNG ou WebP). Elle est redimensionnée automatiquement avant l'envoi.",
    caption: 'Légende',
    credit: 'Crédit',
    creditPlaceholder: 'Photographe, licence...',
    delete: "Supprimer l'image",
    deleteConfirm: 'Supprimer cette image ?',
    download: "Télécharger l'image",
    enlarge: 'Cliquez pour agrandir',
    errors: {
      formatNotSupported:
        "Format non pris en charge : utilisez JPEG, PNG ou WebP (les photos HEIC doivent d'abord être converties)",
      maxCountReached: "Nombre maximal d'images atteint ({{maxCount}})",
      originalTooBig: 'Le fichier est trop volumineux ({{size}}) : le maximum est {{maxSize}}',
      readError: "L'image n'a pas pu être lue",
    },
    maxCount: 'Images max. par élément',
    pictureType: "Type d'image",
    pictureTypes: {
      wholePlant: 'Arbre / plante entière',
      leaf: 'Feuille',
      bark: 'Écorce',
      flower: 'Fleur',
      fruit: 'Fruit',
      seed: 'Graine',
      general: 'Général',
      detail: 'Détail',
      other: 'Autre',
    },
    quality: "Qualité d'image",
    qualities: {
      standard: 'Standard (1280 px, ~200 Ko)',
      compact: 'Compacte (800 px, ~80 Ko)',
    },
    settingsTitle: 'Images des éléments',
    uploading: "Envoi de l'image...",
    viewerTitle: 'Images de {{item}}',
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
      columnTypeSummary: 'Niveau {{level}} $t(categoryEdit.importSummary.columnType.{{type}})',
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
  extraProp: {
    label: 'Propriété supplémentaire',
    label_other: 'Propriétés supplémentaires',
    addExtraProp: 'Ajouter une propriété supplémentaire',
    dataTypes: {
      geometryPoint: 'Point géométrique',
      number: 'Nombre',
      text: 'Texte',
    },
    editor: {
      title: 'Modifier les $t(extraProp.label_other)',
      confirmDelete: 'Supprimer la propriété supplémentaire "{{name}}" ?',
      confirmSave: `Sauvegarder les modifications des définitions des propriétés supplémentaires ?

  **Avertissements** :

  {{warnings}}`,
      warnings: {
        nameChanged: 'Nom modifié de {{nameOld}} à {{nameNew}}',
        dataTypeChanged: 'Type de données modifié de {{dataTypeOld}} à {{dataTypeNew}}',
      },
    },
    name: 'Nom de la propriété {{position}}',
    value: 'Valeur',
  },
  record: {
    ancestorNotFound: "Nœud ancêtre introuvable dans l'enregistrement",
    keyDuplicate: "Clé d'enregistrement dupliquée",
    oneOrMoreInvalidValues: 'Une ou plusieurs valeurs sont invalides',
    uniqueAttributeDuplicate: 'Valeur dupliquée',

    attribute: {
      customValidation: 'Valeur invalide',
      uniqueDuplicate: 'Valeur dupliquée',
      valueInvalid: 'Valeur invalide',
      valueRequired: 'Valeur requise',
    },
    entity: {
      keyDuplicate: "Clé d'entité dupliquée",
    },
    nodes: {
      count: {
        invalid: 'Les nœuds {{nodeDefName}} doivent être exactement {{count}}',
        maxExceeded: 'Les nœuds {{nodeDefName}} doivent être inférieurs ou égaux à {{maxCount}}',
        minNotReached: 'Les nœuds {{nodeDefName}} doivent être supérieurs ou égaux à {{minCount}}',
      },
    },
  },

  // ====== Composants communs
  expressionEditor: {
    and: 'ET',
    or: 'OU',
    group: 'Groupe ()',
    var: 'Variable',
    ancestorEntities: 'Entités ancêtres',
    node: 'Nœud (attribut ou entité)',
    const: 'Valeur constante',
    call: 'Fonction',
    operator: 'Opérateur',

    geoCoordinateAtDistanceEditor: {
      coordinateAttributeOrigin: "Attribut de coordonnée d'origine",
      distanceAttribute: 'Attribut de distance',
      bearingAttribute: 'Attribut de cap',
    },
    areaOfInterestEditor: {
      areaOfInterest: "Zone d'intérêt",
      areasOfInterestNotDefined:
        "Aucune zone d'intérêt n'est encore définie : définissez-les dans Infos de l'enquête → Carte",
    },
    coordinateAttribute: 'Attribut de coordonnées',
    coordinateAttributeWithPosition: 'Attribut de coordonnée {{position}}',

    dateTimeDiffEditor: {
      firstDateAttribute: 'Premier attribut de date',
      firstTimeAttribute: "Premier attribut d'heure",
      secondDateAttribute: 'Deuxième attribut de date',
      secondTimeAttribute: "Deuxième attribut d'heure",
    },
    error: {
      selectOneVariable: 'Veuillez sélectionner une variable',
    },

    header: {
      editingExpressionForNodeDefinition: 'Modification de l\'expression {{qualifier}} pour "{{nodeDef}}"',
      editingFunctionForNodeDefinition: 'Modification de la fonction "{{functionName}}" pour "{{nodeDef}}"',
    },

    qualifier: {
      'default-values': 'valeur par défaut',
      'default-values-apply-if': 'valeur par défaut appliquer si',
      'editable-if': 'modifiable si',
      'max-count': 'nombre maximum',
      'min-count': 'nombre minimum',
      'relevant-if': 'pertinent si',
      validations: 'règle de validation',
      'validations-apply-if': 'règle de validation appliquer si',
      'visible-if': 'visible si',
    },

    selectAFunction: 'Sélectionnez une fonction',

    valueType: {
      constant: 'Constante',
      expression: 'Expression',
    },
  },
  urls: {
    openforisWebsite: 'https://www.openforis.org',
    openforisArenaWebsite: '$t(urls.openforisWebsite)/tools/arena',
    supportForum: 'https://openforis.support',
  },
  links: {
    openforis: `<a href="$t(urls.openforisWebsite)" target="_blank">$t(common.openForis)</a>`,
    openforisArenaWebsite: `<a href="$t(urls.openforisArenaWebsite)" target="_blank">$t(urls.openforisArenaWebsite)</a>`,
    supportForum: `<a href="$t(urls.supportForum)" target="_blank">$t(urls.supportForum)</a>`,
    arenaVideoTutorialsInFaoElearningAcademy:
      '<a href="https://elearning.fao.org/course/view.php?id=1455" target="_blank" rel="noopener noreferrer">FAO elearning Academy</a>',
    arenaVideoTutorialsInYouTube:
      '<a href="https://www.youtube.com/playlist?list=PL0Rrgop7D4QAWSJMtRQojzKuhF4vPS6Rs" target="_blank" rel="noopener noreferrer">YouTube</a>',
    arenaInGitHub:
      '<a href="https://github.com/openforis/arena" target="_blank" rel="noopener noreferrer">https://github.com/openforis/arena</a>',
    arenaRScriptsInGitHub:
      '<a href="https://github.com/openforis/arena-r" target="_blank" rel="noopener noreferrer">https://github.com/openforis/arena-r</a>',
  },
  aiExpression: {
    title: 'Générer une expression à partir d’une description',
    hint: "Décrivez en langage courant ce que l'expression doit faire. L'IA la traduira en syntaxe Arena. Appuyez sur Ctrl+Entrée pour générer.",
    placeholder: "par ex. la hauteur de l'arbre doit être supérieure à 0 et inférieure à 200",
    generate: 'Générer',
    generating: 'Génération en cours…',
    use: 'Utiliser cette expression',
    useAnyway: 'Utiliser quand même',
    tryAgain: 'Essayer une autre description',
    parseError:
      "L'expression générée n'a pas pu être analysée correctement : {{message}}. Vous pouvez tout de même l'appliquer et la modifier à la main, ou essayer de reformuler.",
    explain: {
      title: 'Expliquer cette expression',
      thinking: "Demande à l'IA d'expliquer cette expression…",
      error: "Échec de la récupération de l'explication : {{message}}",
      timeout: "L'IA a mis trop de temps à répondre. Veuillez réessayer.",
    },
  },

  aiBatch: {
    translateTitle: 'IA : Traduire les étiquettes',
    dataDictionaryTitle: 'IA : Descriptions des champs',
    preparing: 'Préparation…',
    progress: '{{done}} requêtes IA terminées sur {{total}}',
    stop: 'Arrêter',
    stopping: 'Arrêt en cours…',
    confirmStop: "Arrêter l'exécution de l'IA ? Les résultats obtenus jusqu'ici sont conservés.",
    keepRunning: 'Continuer',
    stoppedCancelled:
      "Arrêté après {{done}} requêtes IA sur {{total}}. Les résultats obtenus jusqu'ici sont conservés.",
    stoppedError:
      "Arrêté après {{done}} requêtes IA sur {{total}} ({{message}}). Les résultats obtenus jusqu'ici sont conservés.",
  },

  aiTranslation: {
    translateButton_one: 'Traduire dans {{count}} autre langue',
    translateButton_other: 'Traduire dans {{count}} autres langues',
    translateButton: "Traduire dans d'autres langues",
    success_one: 'Traduit dans {{count}} langue. Vérifiez et enregistrez.',
    success_other: 'Traduit dans {{count}} langues. Vérifiez et enregistrez.',
    success: 'Traduit. Vérifiez et enregistrez.',
    failed: 'Échec de la traduction : {{message}}',
    sourceChanged: "Le texte a changé pendant sa traduction, la traduction n'a donc pas été appliquée.",
  },
  aiActivityLog: {
    title: "Résumé du journal d'activité",
    summarizeButton: 'Résumer',
    thinking: "Agrégation des événements et demande de résumé à l'IA…",
    error: 'Échec de la récupération du résumé : {{message}}',
  },

  aiEngine: {
    unavailableTitle: 'Non disponible',
    unavailable: {
      policyForbids: "La politique d'IA de l'enquête n'autorise pas ce fournisseur pour ces données.",
      notAvailable: "Le fournisseur d'IA choisi n'est pas disponible pour le moment.",
      missingOnThisBrowser: 'Votre fournisseur par défaut est sur un autre ordinateur.',
      notSetUp: "Aucun fournisseur d'IA n'est configuré. Ajoutez-en un dans les paramètres d'IA.",
      invalidAddress:
        "L'adresse de votre serveur d'IA local n'est pas valide (sans nom d'utilisateur, mot de passe, ? ni #). Corrigez-la dans vos paramètres d'IA.",
    },
    localAddressInvalid: "L'adresse ne peut pas contenir de nom d'utilisateur, de mot de passe, de ? ni de #.",
    action: {
      retry: 'Réessayer',
      changePolicy: "Modifier la politique d'IA de l'enquête",
      openSettings: "Ouvrir les paramètres d'IA",
    },
    consent: {
      title: "Utiliser votre serveur d'IA local ?",
      destination: 'Les requêtes de cette enquête seront envoyées à {{baseUrl}} ({{location}}).',
      destinationNoSurvey: 'Les requêtes seront envoyées à {{baseUrl}} ({{location}}).',
      model: 'Modèle : {{modelId}}',
      continue: 'Continuer',
      chooseOther: 'Choisir un autre fournisseur',
      sends: 'Cela enverra {{what}}.',
      revokeHint: 'Vous avez autorisé Arena à envoyer des requêtes à ce serveur.',
      revoke: "Révoquer l'autorisation",
      revoked: 'Autorisation révoquée. Arena demandera de nouveau avant la prochaine requête.',
    },
  },

  aiAnalysis: {
    area: 'Analyse',
    empty:
      "Posez une question sur les données de l'enquête : par exemple, « Hauteur moyenne des arbres par placette ». Je propose des requêtes que vous pouvez ouvrir dans l'Explorateur.",
    mapLayerCard: {
      title: 'Couche de carte {{label}}',
      titleLocation: 'Emplacement sur la carte',
      search: 'Rechercher : {{text}}',
      showOnMap: 'Afficher sur la carte',
      missing: "Cette couche n'est plus disponible.",
      noPermission: 'Vous ne pouvez pas ouvrir la carte de cette enquête.',
    },
    queryCard: {
      title: 'Requête {{queryId}}',
      columns: 'Colonnes',
      filter: 'Filtre',
      openInExplorer: "Ouvrir dans l'Explorateur",
      showAsChart: 'Afficher en graphique',
      missing: "Cette requête n'est plus disponible.",
    },
    recordDataNotice: {
      message:
        "Cette conversation contient des données d'enregistrements. Continuez avec un serveur d'IA local ou commencez une nouvelle conversation.",
      newConversation: 'Nouvelle conversation',
    },
  },

  aiCleaning: {
    area: 'Nettoyage',
    empty:
      "Interrogez-moi sur les erreurs de validation ou les valeurs suspectes. Je propose des modifications d'enregistrements ; vous les vérifiez et les appliquez.",
    rowAction: {
      askAssistant: "Demander à l'assistant",
      question: "Pourquoi cette valeur n'est-elle pas valide et comment la corriger ?",
      busy: "L'assistant répond encore. Attendez la fin de sa réponse ou arrêtez-le d'abord.",
    },
    card: {
      empty: '(vide)',
      newErrors: 'Nouvelles erreurs dans cet enregistrement : {{count}}',
      applySelected: 'Appliquer la sélection ({{count}})',
      retryFailed: 'Réessayer les échecs ({{count}})',
      applying: 'Application… {{done}} sur {{total}}',
      counts: 'Appliquées : {{applied}} · Conflits : {{conflict}} · Échecs : {{failed}}',
    },
    badge: {
      fixes: "Corrige l'erreur",
      stillInvalid: 'Toujours invalide',
      noErrors: 'Aucune erreur',
    },
    result: {
      applied: 'Appliquée',
      conflict: 'Non appliquée : la valeur a changé depuis la proposition',
      failed: 'Échec : {{message}}',
      skipped: 'Ignorée',
    },
  },
  aiAssistant: {
    open: 'Assistant IA',
    title: 'Assistant IA',
    close: 'Fermer',
    resize: 'Redimensionner le panneau',
    providerChip: {
      answerWith: 'Répondre avec',
      makeDefault: 'En faire mon fournisseur par défaut',
      manage: 'Gérer les fournisseurs…',
      none: 'Aucun fournisseur · En ajouter un',
      missing: "Le fournisseur par défaut n'est pas sur cet ordinateur",
      removedNotice: 'Le fournisseur de cette conversation a été supprimé. Votre fournisseur par défaut est utilisé.',
      chooseAnother: 'Choisir un autre fournisseur',
      defaultFailed: "Le fournisseur par défaut n'a pas pu être modifié : {{message}}",
      title: "Fournisseur d'IA de cette conversation : {{name}}",
      isDefault: 'par défaut',
    },
    tabs: {
      design: 'Conception',
      help: 'Aide',
    },
    unavailable: {
      noSurvey: 'Ouvrez un formulaire pour utiliser cet espace.',
      policy: "La politique IA du formulaire n'autorise pas le fournisseur IA configuré.",
    },
    off: {
      message: "Toutes les fonctionnalités de l'assistant sont désactivées dans vos paramètres IA.",
      hint: 'Activez les fonctionnalités que vous souhaitez utiliser dans la section Fonctionnalités IA de votre profil.',
      openSettings: 'Ouvrir les paramètres IA',
      loadFailed: "Vos paramètres IA n'ont pas pu être chargés. Réessayez plus tard.",
    },
    menu: {
      label: "Menu de l'assistant",
      newConversation: 'Nouvelle conversation',
      aiSettings: 'Paramètres IA…',
      deleteAll: 'Supprimer toutes les conversations…',
    },
    historyTitle: 'Conversations',
    newConversationTitle: 'Nouvelle conversation',
    noSuggestions: 'Aucune suggestion.',
    historyEmpty: 'Aucune conversation enregistrée.',
    historyKept:
      "Les {{count}} dernières conversations de chaque formulaire sont conservées dans ce navigateur jusqu'à ce que vous les supprimiez.",
    back: 'Retour',
    deleteAllConfirm:
      "Supprimer toutes vos conversations avec l'assistant IA, dans tous les formulaires et tous les domaines ? Cette action est irréversible.",
    start: {
      suggestions: 'Suggestions',
      recent: 'Conversations récentes',
      seeAll_one: 'Voir {{count}} conversation',
      seeAll_many: 'Voir les {{count}} conversations',
      seeAll_other: 'Voir les {{count}} conversations',
      seeAllSuggestions_one: 'Voir {{count}} suggestion',
      seeAllSuggestions_many: 'Voir les {{count}} suggestions',
      seeAllSuggestions_other: 'Voir les {{count}} suggestions',
    },
    searchConversations: 'Rechercher des conversations',
    historyNoMatch: 'Aucune conversation ne correspond.',
    deleteConversation: 'Supprimer la conversation',
    deleteConversationConfirm: 'Supprimer cette conversation ? Cette action est irréversible.',
    discardConfirm: 'Ignorer ces modifications proposées ? Elles ne seront pas appliquées.',
    deleteConversationFailed: "La conversation n'a pas pu être supprimée.",
    deleteAllFailed: "Les conversations n'ont pas pu être supprimées.",
    day: {
      today: "Aujourd'hui",
      yesterday: 'Hier',
      earlier: 'Plus ancien',
    },
    sentData: {
      ariaLabel: 'Données envoyées : {{label}}',
      questions: {
        label: 'Questions uniquement',
        tooltip:
          "Seules vos questions sont envoyées, avec des extraits du manuel d'Arena. Aucun contenu du formulaire.",
      },
      schema: {
        label: 'Conception du formulaire',
        tooltip:
          'La conception du formulaire est envoyée : entités, attributs, catégories et libellés. Aucune donnée des enregistrements.',
      },
      data: {
        label: 'Données des enregistrements',
        tooltip: 'Des données des enregistrements sont envoyées, avec la conception du formulaire.',
      },
    },
    emptyDesign:
      "Demandez-moi d'ajouter des attributs, ou d'écrire des libellés ou des expressions. Je propose les modifications ; vous les appliquez.",
    emptyHelp: "Posez-moi n'importe quelle question sur Open Foris Arena. Je réponds à partir du manuel d'utilisation.",
    placeholder: 'Saisissez votre message…',
    send: 'Envoyer',
    stop: 'Arrêter',
    retry: 'Réessayer',
    stopped: 'Arrêté.',
    thinking: 'Réflexion',
    thinkingActive: 'Réflexion en cours…',
    inMemoryOnly:
      'Ce navigateur ne peut pas enregistrer les conversations : elles sont perdues au rechargement de la page.',
    context: {
      label: 'Contexte utilisé par cette conversation',
      tokens: '{{used}} tokens',
      tokensOfWindow: '{{used}} / {{window}} tokens',
      assumed: '(supposé)',
      nearLimit: 'Proche de la limite.',
      trimmed: 'Les messages les plus anciens ne sont plus envoyés au modèle.',
    },
    missingTextsBatch: {
      start_one:
        '{{count}} texte manque en {{lang}}. Je le traduis : vous relirez la traduction avant tout enregistrement.',
      start_other:
        '{{count}} textes manquent en {{lang}}. Je les traduis par lots de {{size}} : cela peut prendre quelques minutes. Vous relirez les traductions avant tout enregistrement.',
      start_many:
        '{{count}} textes manquent en {{lang}}. Je les traduis par lots de {{size}} : cela peut prendre quelques minutes. Vous relirez les traductions avant tout enregistrement.',
      summary: 'Traductions des textes manquants en {{lang}}',
      done_one: '{{count}} texte traduit : relisez-le sur la carte, puis appliquez-le.',
      done_other: '{{count}} textes traduits : relisez-les sur la carte, puis appliquez-les.',
      done_many: '{{count}} textes traduits : relisez-les sur la carte, puis appliquez-les.',
      failed_one: "{{count}} texte n'a pas pu être traduit.",
      failed_other: "{{count}} textes n'ont pas pu être traduits.",
      failed_many: "{{count}} textes n'ont pas pu être traduits.",
      nothing: 'Aucun texte à traduire : les textes manquants ne sont renseignés dans aucune autre langue.',
      categoryStart_one:
        '{{count}} libellé de catégorie manque en {{lang}}. Je le traduis : vous relirez la traduction avant tout enregistrement.',
      categoryStart_other:
        '{{count}} libellés de catégorie manquent en {{lang}}. Je les traduis par lots de {{size}} : cela peut prendre quelques minutes. Vous relirez les traductions avant tout enregistrement.',
      categorySummary: 'Traductions des libellés de catégorie manquants en {{lang}}',
      categoryStart_many:
        '{{count}} libellés de catégorie manquent en {{lang}}. Je les traduis par lots de {{size}} : cela peut prendre quelques minutes. Vous relirez les traductions avant tout enregistrement.',
      progressTitle_one: 'Traduction de {{count}} texte en {{lang}}',
      progressTitle_other: 'Traduction de {{count}} textes en {{lang}}',
      categoryProgressTitle_one: 'Traduction de {{count}} libellé de catégorie en {{lang}}',
      categoryProgressTitle_other: 'Traduction de {{count}} libellés de catégorie en {{lang}}',
      minutesLeft: 'environ {{minutes}} min restantes',
      lessThanMinuteLeft: "moins d'une minute restante",
      progressTitle_many: 'Traduction de {{count}} textes en {{lang}}',
      categoryProgressTitle_many: 'Traduction de {{count}} libellés de catégorie en {{lang}}',
      descriptionsStart_one:
        "{{count}} entrée n'a pas de description. Je la rédige en {{lang}} : vous la relirez avant tout enregistrement.",
      descriptionsStart_many:
        "{{count}} entrées n'ont pas de description. Je les rédige en {{lang}}, par lots : cela peut prendre quelques minutes. Vous relirez les descriptions avant tout enregistrement.",
      descriptionsStart_other:
        "{{count}} entrées n'ont pas de description. Je les rédige en {{lang}}, par lots : cela peut prendre quelques minutes. Vous relirez les descriptions avant tout enregistrement.",
      descriptionsDone_one: '{{count}} description rédigée : relisez-la sur la carte, puis appliquez-la.',
      descriptionsDone_many: '{{count}} descriptions rédigées : relisez-les sur la carte, puis appliquez-les.',
      descriptionsDone_other: '{{count}} descriptions rédigées : relisez-les sur la carte, puis appliquez-les.',
      descriptionsFailed_one: "{{count}} description n'a pas pu être rédigée.",
      descriptionsFailed_many: "{{count}} descriptions n'ont pas pu être rédigées.",
      descriptionsFailed_other: "{{count}} descriptions n'ont pas pu être rédigées.",
      descriptionsProgressTitle_one: 'Rédaction de la description de {{count}} entrée',
      descriptionsProgressTitle_many: 'Rédaction des descriptions de {{count}} entrées',
      descriptionsProgressTitle_other: 'Rédaction des descriptions de {{count}} entrées',
      descriptionsSummary: "Descriptions des entrées qui n'en ont pas",
      descriptionsNothing: 'Aucune entrée à décrire : elles ont toutes une description.',
    },
    tools: {
      survey_getOverview: 'A lu la structure du formulaire',
      nodeDef_get: 'A consulté {{name}}',
      nodeDef_search: 'A recherché « {{text}} »',
      survey_getValidation: 'A vérifié les erreurs de conception',
      view_getCurrent: 'A vérifié la vue actuelle',
      conversation_setTitle: 'A donné un titre à la conversation',
      expression_check: 'A vérifié une expression',
      nodeDef_proposeCreate: 'A préparé de nouveaux éléments',
      nodeDef_proposeUpdate: 'A préparé des modifications de propriétés',
      labels_proposeSet: 'A préparé des libellés',
      missingTexts_translate: 'A traduit les textes manquants en {{name}}',
      missingTexts_translateRunning: 'Traduction des textes manquants en {{name}}',
      categoryItemLabels_translate: 'A traduit les libellés de catégorie manquants en {{name}}',
      categoryItemLabels_translateRunning: 'Traduction des libellés de catégorie manquants en {{name}}',
      descriptions_write: 'A rédigé les descriptions manquantes ({{name}})',
      descriptions_writeRunning: 'Rédaction des descriptions manquantes ({{name}})',
      expressions_proposeSet: 'A préparé des expressions',
      survey_listMissingTexts: 'A listé les textes manquants',
      categories_list: 'A listé les catégories',
      taxonomies_list: 'A listé les taxonomies',
      docs_search: 'A recherché « {{query}} » dans le manuel',
      query_listEntities: 'A listé les entités',
      category_findItems: 'A recherché des éléments de catégorie',
      query_propose: 'A préparé une requête',
      map_proposeLayer: 'A préparé une couche de carte',
      query_count: "A compté les lignes d'une requête",
      query_run: 'A exécuté une requête',
      records_countByStep: 'A compté les enregistrements par étape',
      records_countOverTime: 'A compté les enregistrements dans le temps',
      validation_summarize: 'A résumé les erreurs de validation',
      validation_list: 'A listé les erreurs de validation',
      record_getValues: "A lu les valeurs de l'enregistrement",
      records_proposeEdits: "A préparé des modifications d'enregistrements",
      categoryItems_listMissingLabels: 'A listé des libellés de catégories à traduire',
      categoryItemLabels_proposeSet: 'A préparé des libellés de catégories',
      default: 'A utilisé un outil',
      failed: 'Échec',
      interrupted: 'Interrompu',
    },
    card: {
      title: 'Modifications proposées',
      stale: 'Le formulaire a changé depuis cette proposition.',
      reason: {
        nodeDefMissing: "Cet attribut ou cette entité n'existe plus.",
        valueChanged: 'La valeur actuelle est différente de celle dont cette proposition est partie.',
        parentMissing: "L'entité parente n'existe plus.",
        nameTaken: 'Un autre attribut ou une autre entité utilise déjà ce nom.',
        alreadyExists: 'Cet attribut ou cette entité existe déjà.',
        refMissing: "La catégorie ou la taxonomie à affecter n'existe plus.",
        itemMissing: "Cet élément de la catégorie n'existe plus.",
        surveyDirty: 'Le formulaire a une modification non enregistrée.',
        surveyChanged: 'Un autre formulaire a été ouvert entre-temps.',
        dependencyNotApplied: "Il dépend d'un changement qui n'a pas été appliqué.",
        notSupported: 'Ce type de changement ne peut pas être appliqué ici.',
        missingResult: "Le serveur n'a pas répondu pour ce changement.",
      },
      applySelected: 'Appliquer la sélection',
      applying: 'Application… {{done}} sur {{total}}',
      discard: 'Ignorer',
      discarded: 'Ignoré.',
      applyFailed: "Les modifications n'ont pas pu être appliquées : {{message}}",
      discardFailed: "La proposition n'a pas pu être ignorée : {{message}}",
      saveCurrentEditFirst: "Enregistrez ou annulez d'abord votre modification en cours.",
      empty: '(vide)',
      yes: 'Oui',
      no: 'Non',
      newItem: 'Nouveau : {{type}}',
      categoryItem: 'Élément {{ref}} ({{level}})',
      replaces: 'Remplace',
      kind: {
        label: 'Libellé',
        description: 'Description',
      },
      changes_one: '{{count}} modification',
      changes_many: '{{count}} modifications',
      changes_other: '{{count}} modifications',
      more: '+ {{count}} de plus',
      reviewAll: 'Tout examiner ({{count}})',
      applyAll: 'Tout appliquer',
      applySelectedCount: 'Appliquer la sélection ({{count}})',
      confirm: {
        title: 'Confirmer Tout appliquer',
        text: "Vous n'avez pas ouvert l'examen. Modifications à appliquer : {{count}}",
        review: "Examiner d'abord",
        apply: 'Appliquer ({{count}})',
        cancel: 'Annuler',
      },
      behaviourUnselected:
        "Les modifications d'expressions ou de propriétés ne sont pas sélectionnées tant que vous ne les avez pas examinées : {{count}}",
      review: {
        title: 'Examiner les modifications proposées',
        search: 'Rechercher',
        groupBy: 'Grouper par',
        byEntity: 'Entité',
        byField: 'Modification',
        show: 'Afficher',
        groups: 'Groupes',
        all: 'Toutes ({{count}})',
        selected: 'Sélectionnées ({{count}})',
        conflicts: 'Conflits ({{count}})',
        allChanges: 'Toutes les modifications',
        item: 'Élément',
        change: 'Modification',
        original: 'Original',
        current: 'Actuel',
        proposed: 'Proposé',
        status: 'État',
        selectShown: 'Sélectionner les modifications affichées',
        selectGroup: 'Sélectionner {{name}}',
        selectedOf: '{{selected}} sur {{total}} sélectionnées',
        noMatch: 'Aucune modification ne correspond.',
        close: 'Fermer',
        discardAll: 'Tout rejeter',
        categoryGroup: 'Catégorie {{name}}',
      },
      label: 'Libellé ({{lang}})',
      description: 'Description ({{lang}})',
      status: {
        applied: 'Appliqué',
        conflict: 'Conflit',
        failed: 'Échec',
        skipped: 'Ignoré',
      },
      props: {
        name: 'Nom',
        key: 'Clé',
        multiple: 'Multiple',
        readOnly: 'Lecture seule',
        categoryUuid: 'Catégorie',
        taxonomyUuid: 'Taxonomie',
      },
      expressionProps: {
        defaultValues: 'Valeurs par défaut',
        applicable: 'Pertinent si',
        validations: 'Validations',
        visibleIf: 'Visible si',
        editableIf: 'Modifiable si',
      },
    },
    issues: {
      typeNotAllowed: "L'assistant ne peut pas créer d'éléments de type {{type}}.",
      parentNotFound: "Il n'existe aucune entité nommée {{name}}.",
      parentNotEntity: "{{name}} n'est pas une entité.",
      entityUnderTable: "Impossible d'ajouter une entité à {{name}}, affichée sous forme de tableau.",
      nodeDefNotFound: "Il n'existe aucun élément nommé {{name}}.",
      languageNotInSurvey: "Le formulaire n'a pas la langue {{lang}}.",
      entityMultipleChange: "Modifiez « multiple » d'une entité dans le concepteur de formulaire.",
      multipleWithDefaultValues: 'Un attribut avec des valeurs par défaut ne peut pas être multiple.',
      multipleNotAllowed: "Le réglage « multiple » de {{name}} ne peut pas être utilisé pour ce type d'élément.",
      multipleEditDisabled:
        'Le réglage « multiple » de {{name}} ne peut pas être modifié (publié, clé, en lecture seule ou dans un tableau).',
      keyNotAllowed: '{{name}} ne peut pas être un attribut clé.',
      keyEditDisabled:
        "{{name}} ne peut pas devenir clé ni cesser de l'être (il est multiple, ou la limite de clés est atteinte).",
      duplicateOperation: 'La même propriété de {{name}} est modifiée deux fois.',
      singleExpressionOnly: "Cette propriété n'accepte qu'une seule expression.",
      expressionEmpty: 'Une expression est vide.',
      rootEntity: "L'assistant ne peut pas modifier l'entité racine.",
      categoryNotFound: "Il n'existe pas de catégorie {{name}}.",
      refEditDisabled:
        '{{name}} ne peut pas changer de catégorie ou de taxonomie (il est publié, ou un autre attribut code en dépend).',
      refHasParentCode:
        "{{name}} dépend d'un attribut code parent : sa catégorie ne peut pas être changée ici. Changez-la dans le concepteur.",
      nodeDefInvalid: "{{name}} ne serait plus valide avec ces changements : aucun de ses changements n'est appliqué.",
      expressionInvalid: 'Expression invalide : {{text}}',
    },
  },

  aiPolicy: {
    dataClass: {
      schema: 'la conception du formulaire',
      data: 'les données des enregistrements',
    },
    hostingClass: {
      onDevice: 'cet appareil',
      orgHosted: "le serveur de l'organisation",
      cloud: 'le cloud',
      unknown: "un service d'IA inconnu",
    },
    level: {
      off: 'Désactivé',
      onDevice: 'Sur cet appareil',
      orgHosted: "Serveur de l'organisation",
      cloud: 'Cloud',
    },
    blocked: {
      schema: {
        off: "La politique d'IA de ce formulaire n'autorise pas l'IA sur la conception du formulaire.",
        onDevice: "La politique d'IA de ce formulaire garde la conception du formulaire sur cet appareil.",
        orgHosted:
          "La politique d'IA de ce formulaire garde la conception du formulaire sur le serveur de l'organisation.",
      },
      data: {
        off: "La politique d'IA de ce formulaire n'autorise pas l'IA sur les données des enregistrements.",
        onDevice: "La politique d'IA de ce formulaire garde les données des enregistrements sur cet appareil.",
        orgHosted:
          "La politique d'IA de ce formulaire garde les données des enregistrements sur le serveur de l'organisation.",
      },
    },
    blockedByInstance: {
      schema: "Cette instance d'Arena n'autorise pas l'envoi de la conception du formulaire vers ce service d'IA.",
      data: "Cette instance d'Arena n'autorise pas l'envoi des données des enregistrements vers ce service d'IA.",
    },
    openPolicyTab: "Ouvrir la politique d'IA",
  },

  aiDataLocation: {
    cloud: 'Cloud',
    cloudWithProvider: 'Cloud · {{provider}}',
    orgHosted: "Serveur de l'organisation",
    onDevice: 'Sur cet appareil',
    onDeviceWithEngine: 'Sur cet appareil · {{engine}}',
    orgHostedWithEngine: "Serveur de l'organisation · {{engine}}",
    ariaLabel: 'Données traitées par : {{location}}',
    modelTitle: '{{location}} ({{model}})',
  },
}
