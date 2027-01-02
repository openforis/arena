export default {
  aggregateFunctionInvalid: `La fonction d'agrégation personnalisée "{{name}}" n'est pas valide : modifiez-la pour la corriger`,
  aiApiKeyMissing: 'Une clé API est requise pour le fournisseur {{provider}}.',
  aiApiKeyUnreadable:
    'La clé API enregistrée de ce fournisseur ne peut plus être lue (le secret de chiffrement du serveur a changé). Modifiez le fournisseur dans vos paramètres IA et saisissez de nouveau la clé.',
  aiApplyTimeout:
    "Le serveur n'a pas répondu à temps. Certaines modifications ont peut-être été appliquées : rechargez pour vérifier.",
  aiAssistantContextFull:
    "Le contexte du modèle s'est rempli avant que l'assistant puisse répondre. Démarrez une nouvelle conversation, posez une question plus ciblée ou utilisez un modèle avec un contexte plus grand.",
  aiAssistantNoAnswer: "L'assistant s'est arrêté sans rédiger de réponse. Réessayez ou posez une question plus ciblée.",
  aiAssistantToolCallText:
    "Le modèle a écrit un appel d'outil sous forme de texte au lieu d'appeler l'outil. Réessayez ou utilisez un modèle plus grand.",
  aiBaseUrlMissing: 'Une URL de base est requise pour le fournisseur compatible OpenAI.',
  aiBaseUrlNotAllowed:
    "Cette URL de base pointe vers une adresse interne, que le serveur Arena n'appelle pas. Pour un modèle sur votre ordinateur, utilisez le Serveur d'IA local. Pour un serveur de votre organisation, demandez à votre administrateur de l'ajouter aux serveurs de modèles de l'organisation.",
  aiCallInvalid: "La requête IA n'est pas valide ({{reason}}).",
  aiDailyBudgetExceeded:
    "Vous avez atteint la limite du jour du fournisseur IA par défaut d'Arena. Elle est réinitialisée à minuit UTC. Vous pouvez continuer avec votre propre fournisseur dans les paramètres IA.",
  aiDataDictionaryInvalid: "L'IA n'a pas renvoyé de descriptions de champs exploitables.",
  aiDataQueryDescriptionMissing: 'Veuillez décrire en langage naturel les données que vous souhaitez voir.',
  aiDataQueryEmpty: "Sélectionnez d'abord une entité et des attributs (ou des dimensions et des mesures).",
  aiDataQueryInvalid: "L'IA n'a pas pu générer une requête valide pour cette demande : {{errors}}",
  aiDataQueryNoEntities: 'Ce formulaire ne contient aucune entité pouvant être interrogée.',
  aiDataQuerySummaryInvalid:
    "L'IA n'a pas pu suggérer un nom et une description pour cette requête. Veuillez réessayer.",
  aiDescriptionsInvalid: "Les descriptions de champs de l'IA envoyées avec l'export ne sont pas valides.",
  aiEncryptionMissing:
    "Les clés API ne peuvent pas être enregistrées : le serveur n'a pas de secret de chiffrement. Demandez à votre administrateur de définir AI_USER_KEY_ENCRYPTION_SECRET.",
  aiExpressionDescriptionMissing: "Veuillez décrire en langage courant l'expression souhaitée.",
  aiExpressionExpressionMissing: "Impossible d'expliquer une expression vide.",
  aiExpressionNodeDefMissing: 'Impossible de générer une expression sans champ cible.',
  aiExpressionNodeDefNotFound: 'Champ cible introuvable (uuid {{nodeDefUuid}}).',
  aiExpressionTypeInvalid: "Type d'expression inconnu : {{expressionType}}.",
  aiFeatureDisabled: 'La fonctionnalité IA "{{feature}}" est désactivée.',
  aiFeaturesDisabled: 'Les fonctionnalités IA sont désactivées sur ce déploiement.',
  aiFeatureUnknown: 'Fonction IA inconnue « {{feature}} ».',
  aiIncludeAiDescriptionsRemoved: "Cette page n'est plus à jour. Rechargez-la et exportez à nouveau.",
  aiInputTooLong: 'Le champ de saisie IA "{{field}}" dépasse la limite de {{limit}} caractères.',
  aiLocalServerConsentCancelled: 'La requête a été annulée.',
  aiLocalServerContextExceeded:
    'La requête est trop longue pour la taille de contexte du modèle local. Chargez le modèle avec un contexte plus grand dans LM Studio ou raccourcissez la requête.',
  aiLocalServerError: "Le serveur d'IA local a renvoyé une erreur (HTTP {{status}}).",
  aiLocalServerModelMissing:
    "Le modèle « {{modelId}} » n'est pas disponible sur le serveur d'IA local. Chargez-le dans LM Studio ou choisissez un autre modèle dans vos paramètres d'IA.",
  aiLocalServerUnreachable:
    "Le serveur d'IA à l'adresse {{baseUrl}} est injoignable. Est-il démarré, avec CORS activé ? Le navigateur a-t-il bloqué l'accès aux appareils du réseau local ?",
  aiModelListFailed: 'Impossible de lister les modèles du fournisseur.',
  aiModelMissing: "L'identifiant du modèle IA est requis.",
  aiNoEngineAvailable: "Aucun moteur d'IA ne peut être utilisé pour cette requête.",
  aiNotAuthorized: "Vous n'êtes pas autorisé à utiliser cette fonction IA ici.",
  aiNotConfigured:
    "L'IA n'est pas configurée. Définissez un fournisseur personnel dans les paramètres IA ou demandez à votre administrateur de configurer un fournisseur par défaut.",
  aiPolicyAboveCeiling:
    "« $t(ai:policy.level.{{level}}) » n'est pas autorisé pour $t(ai:policy.dataClass.{{dataClass}}) sur cette instance d'Arena (maximum : « $t(ai:policy.level.{{ceiling}}) »).",
  aiPolicyDataAboveSchema:
    'Les données des enregistrements ne peuvent pas être plus permissives que la conception du formulaire (conception : « $t(ai:policy.level.{{schema}}) », données : « $t(ai:policy.level.{{data}}) »).',
  aiPolicyInvalid:
    "La politique d'IA n'est pas valide : choisissez un niveau pour la conception du formulaire et un pour les données des enregistrements.",
  aiPolicyRefused:
    "La politique d'IA de ce formulaire ne permet pas d'envoyer $t(ai:policy.dataClass.{{dataClass}}) vers $t(ai:policy.hostingClass.{{hostingClass}}).",
  aiPromptTooLarge: 'Le prompt IA est trop volumineux ({{size}} caractères ; limite {{limit}}).',
  aiProviderAuth:
    "Le fournisseur d'IA a refusé les identifiants. Vérifiez la clé API dans les paramètres IA ou contactez votre administrateur.",
  aiProviderChanged:
    "Ce fournisseur d'IA a été modifié ou supprimé pendant sa vérification. Rechargez les paramètres d'IA et réessayez.",
  aiProviderChooseAnother: "La requête n'a pas été envoyée. Choisissez un autre fournisseur d'IA.",
  aiProviderFieldNames: { model: 'Modèle', baseUrl: 'URL de base', apiKey: 'Clé API' },
  aiProviderFieldTooLong:
    'Une valeur du fournisseur est trop longue : $t(appErrors:aiProviderFieldNames.{{field}}) peut avoir {{max}} caractères au plus.',
  aiProviderInvalid: 'Fournisseur IA non pris en charge : {{provider}}.',
  aiProviderLimitReached:
    "Vous pouvez enregistrer au plus {{max}} fournisseurs d'IA. Supprimez-en un pour en ajouter un autre.",
  aiProviderNotFound: "Ce fournisseur d'IA n'existe pas ou ne vous appartient pas. Choisissez un autre fournisseur.",
  aiProviderNotGateway:
    'Un fournisseur enregistré dans ce navigateur est appelé depuis le navigateur, jamais via le serveur Arena.',
  aiProviderRateLimited: "Le fournisseur d'IA limite les requêtes. Réessayez dans un instant.",
  aiProviderRejected: "Le fournisseur d'IA a refusé la requête (vérifiez le nom du modèle dans les paramètres IA).",
  aiProviderResponseTooLarge:
    'Le fournisseur IA a envoyé une réponse trop volumineuse, qui a été interrompue. Veuillez réessayer ou choisir un autre fournisseur.',
  aiProviderUnavailable: "Le fournisseur d'IA est injoignable. Veuillez réessayer plus tard.",
  aiRateLimited: 'Trop de requêtes IA. Patientez une minute puis réessayez.',
  aiRequestTimeout: "L'IA a mis trop de temps à répondre. Veuillez réessayer.",
  aiSessionExpired: 'Votre session a expiré. Veuillez vous reconnecter.',
  aiSurveyChanged:
    "L'enquête a changé pendant que l'assistant travaillait. Posez à nouveau votre question pour utiliser l'enquête actuelle.",
  aiToolNotOffered:
    "L'IA a demandé un outil qu'elle n'avait pas le droit d'utiliser ; sa réponse a été écartée. Veuillez réessayer.",
  aiTranslationInvalid: "L'IA n'a pas renvoyé de traduction exploitable. Veuillez réessayer.",
  aiTranslationItemsMissing: 'Rien à traduire.',
  aiTranslationSourceLangMissing: 'La langue source est requise pour la traduction.',
  aiTranslationTargetLangsMissing: 'Au moins une langue cible est requise pour la traduction.',
  aiTranslationTooManyItems: "Trop d'éléments dans un seul lot ({{count}}) ; la limite est de {{limit}}.",
  authProvider: {
    notFound: 'Fournisseur de connexion introuvable',
    readOnly: 'Ce fournisseur est défini dans la configuration du serveur et ne peut pas être modifié ici',
    idAlreadyUsed: "L'identifiant « {{id}} » est déjà utilisé par un autre fournisseur",
    encryptionKeyMissing:
      "La clé de chiffrement des secrets client (AUTH_PROVIDER_SECRET_ENCRYPTION_KEY) n'est pas configurée",
    validation: 'Certains champs ne sont pas valides',
    iconInvalid: 'Icône non valide : utilisez un fichier PNG ou SVG de 100 Ko au maximum',
    identityNotFound: 'Compte lié introuvable',
    lastSignInMethod:
      "C'est la dernière méthode de connexion : définissez d'abord un mot de passe ou liez un autre fournisseur",
    idInvalid:
      'Identifiant non valide : utilisez des lettres minuscules, des chiffres et des tirets (64 caractères au maximum)',
    typeInvalid: 'Type de fournisseur non valide',
    labelInvalid: 'Le libellé du bouton est obligatoire (64 caractères au maximum)',
    issuerInvalid: "URL de l'émetteur non valide (https est requis)",
    tenantInvalid: 'Locataire non valide',
    clientIdRequired: "L'ID client est obligatoire",
    scopesMissingOpenid: 'Les portées doivent inclure « openid »',
    emailDomainInvalid: 'Domaine e-mail non valide',
    clientSecretRequired: 'Le secret client est obligatoire',
  },
  cannotGetChild: `Impossible d'obtenir l'enfant '{{childName}}' depuis l'attribut {{name}}`,
  cannotImportFilesExceedingQuota:
    "Impossible d'importer les fichiers d'enregistrement : le quota de stockage serait dépassé",
  cannotInsertFileExceedingQuota: "Impossible d'insérer le fichier : le quota de stockage serait dépassé",
  cannotOverridePublishedTaxa: "Impossible d'écraser les taxons publiés",
  cantUpdateStep: `Impossible de mettre à jour l'étape`,
  categoryItemLabelsInvalid: 'Requête de libellés de catégories invalide ({{reason}}).',
  categoryItemLabelsTooLarge:
    'Cette catégorie est trop grande pour vérifier les libellés manquants ; réessayez plus tard ou utilisez une catégorie plus petite.',
  chainCannotBeSaved: 'La chaîne est invalide et ne peut pas être sauvegardée',
  csv: {
    duplicateHeaders: 'En-têtes en double trouvés : {{headers}}',
    emptyHeaderFound: 'En-tête vide trouvé à la colonne {{columnPosition}}',
    emptyHeaders: 'En-têtes vides trouvés',
  },
  dataExport: {
    excelMaxCellsLimitExceeded:
      "Erreur lors de l'export des données (trop d'éléments). Essayez d'exporter en format CSV.",
    noRecordsMatchingSearchCriteria: 'Aucun enregistrement ne correspond aux critères de recherche',
  },
  dataImport: {
    importFromMobileNotAllawed: "L'importation de données depuis Arena Mobile n'est pas autorisée",
    invalidNodeInRecord:
      'Nœud invalide dans l\'enregistrement "{{recordUuid}}", nœud "{{nodeUuid}}" avec la définition de nœud "{{nodeDefName}}" (uuid "{{nodeDefUuid}}"): {{details}}',
    noRecordsFound: "Aucun enregistrement trouvé dans le fichier d'importation ou format de fichier incorrect",
    pendingImportFileNotFoundOrExpired:
      'Le fichier précédemment téléchargé est introuvable ; il a peut-être expiré. Veuillez le télécharger à nouveau.',
    recordMergeWithSameKeysNotAllowed:
      'Impossible d’importer l’enregistrement "{{recordKeyValues}}" : un autre enregistrement avec les mêmes clés existe déjà et la fusion des enregistrements avec les mêmes clés n’est pas autorisée dans cette enquête',
    recordOfAnotherUserGroup:
      'Impossible de mettre à jour l’enregistrement "{{recordKeyValues}}" car il appartient à un autre groupe d’utilisateurs',
    recordOwnedByAnotherUser:
      'Impossible de mettre à jour l’enregistrement "{{recordKeyValues}}" car il appartient à un autre utilisateur',
  },
  emailServiceNotConfigured: "Le service d'e-mail n'est pas configuré sur le serveur",
  entryDataNotFound: "Données d'entrée non trouvées : {{entryName}}",
  expression: {
    identifierNotFound: '$t(expression.identifierNotFound)',
    undefinedFunction: '$t(expression.undefinedFunction)',
  },
  fileStorageTestNotAvailable:
    "Les fichiers sont stockés dans la base de données : il n'y a pas d'autre stockage de fichiers à tester",
  forbidden: "Vous n'êtes pas autorisé à effectuer cette action.",
  functionHasTooFewArguments: 'La fonction {{fnName}} nécessite au moins {{minArity}} arguments (reçu {{numArgs}})',
  functionHasTooManyArguments: 'La fonction {{fnName}} accepte au maximum {{maxArity}} arguments (reçu {{numArgs}})',
  generic: 'Erreur inattendue : {{text}}',
  geoWhispApiError: 'Le service Whisp est temporairement indisponible.',
  geoWhispSamplingPointDataCategoryMissing: "Catégorie de données de points d'échantillonnage introuvable.",
  geoWhispSamplingPointDataLocationsMissing:
    "Aucun élément de données de points d'échantillonnage avec une localisation valide n'a été trouvé.",
  importingDataIntoWrongCollectSurvey:
    'Importation de données dans le mauvais formulaire. URI attendu : {{collectSurveyUri}}',
  invalidParams: 'Paramètres de requête invalides.',
  invalidSyntax: "La syntaxe de l'expression est invalide",
  invalidType: 'Type invalide {{type}}',
  jobCanceledOrErrorsFound: 'Tâche annulée ou erreurs trouvées ; annulation de la transaction',
  jobOrphanedOnRestart: 'La tâche a été interrompue par un redémarrage du serveur. Veuillez réessayer.',
  jobOutputFileNotFoundOrExpired:
    "Le fichier à télécharger est introuvable ; il a peut-être expiré. Veuillez relancer l'export.",
  mapCustomLayers: {
    urlInvalid: 'L’URL du service n’est pas valide',
    urlNotAllowed: 'Seules les adresses http et https publiques peuvent être utilisées',
    hostNotFound: 'Hôte introuvable : {{host}}',
    redirectNotFollowed: 'Le service redirige vers {{location}} : utilisez plutôt cette URL',
    responseTooLarge: 'La réponse du service dépasse {{limitMb}} Mo',
    timeout: 'Le service n’a pas répondu en {{seconds}} secondes',
    fetchFailed: 'Le service a répondu avec le statut HTTP {{status}}',
    unreachable: 'Le service est injoignable',
    notCapabilities: 'Aucune capabilities WMS ou WMTS trouvée à cette URL',
    noLayers: 'Le service n’a aucune couche affichable',
    invalidLayers: 'Les couches cartographiques ne sont pas valides',
    tooManyLayers: 'Au plus {{max}} couches cartographiques personnalisées peuvent être ajoutées',
    busy: 'Le serveur est occupé à charger d’autres services : réessayez dans un instant',
  },
  mobileAppVersionNotSupported:
    "Cette version d'Arena Mobile n'est pas prise en charge par le serveur : mettez-la à jour vers la version {{minVersion}} ou ultérieure",
  networkError: 'Erreur de communication avec le serveur',
  nodeDefConversionNotAllowed: `'{{name}}' ne peut pas être converti en {{toType}}`,
  nodeDefTypeInvalid: 'Type de définition de nœud non valide : {{type}}',
  paramIsRequired: 'Le paramètre {{param}} est requis',
  paramMustBeInteger: 'Le paramètre {{param}} doit être un nombre entier',
  propUpdateNotAllowed: 'La propriété "{{key}}" ne peut pas être modifiée',
  record: {
    errorUpdating: "Erreur lors de la mise à jour de l'enregistrement",
    entityNotFound: 'Entité "{{entityName}}" avec les clés "{{keyValues}}" introuvable',
    updateSelfAndDependentsDefaultValues:
      "$t(appErrors:record.errorUpdating) ; erreur lors de l'évaluation de l'expression dans le nœud {{nodeDefName}} : {{details}}",
    lockTimeout: "L'enregistrement est occupé ; réessayez dans quelques secondes.",
    nodeNotInRecord: "Le nœud n'appartient pas à l'enregistrement {{recordUuid}}.",
    nodesBatchInvalid: 'Requête de modification groupée invalide ({{reason}}).',
    nodesBatchBusy: 'Une autre modification groupée est en cours ; réessayez dans quelques secondes.',
    nodesBatchInvalidValue: "La nouvelle valeur de « {{attributeName}} » n'est pas valide pour cet attribut.",
    nodesBatchWouldClearValues:
      "Cette modification effacerait d'autres valeurs qui ne sont plus applicables ; modifiez cette valeur dans le formulaire pour confirmer.",
    nodesBatchUnexpected: "La modification n'a pas pu être appliquée à cause d'une erreur inattendue du serveur.",
    nodesBatchRolledBack:
      "La modification n'a pas été appliquée car une autre modification du même enregistrement a échoué.",
  },
  recordPrintableExport: {
    missingEntityParams: "L'export de la page actuelle nécessite entityDefUuid et entityNodeUuid",
    entityNotFound: "Entité introuvable pour l'export spécifié",
    missingServerUrl: "L'URL publique du serveur est requise lors de l'export avec un code QR",
    qrTokenMismatch: "Impossible de finaliser l'export avec code QR ; veuillez réessayer",
  },
  sessionExpiredRefreshPage: `La session a peut-être expiré.
Essayez de rafraîchir la page.`,
  survey: {
    nodeDefNameNotFound: 'Définition de nœud introuvable : {{name}}',
    dataMigrationInProgress: 'Ce formulaire est en cours de mise à niveau ; veuillez réessayer sous peu.',
    fileNotFound: 'Fichier introuvable',
    nodeDefRefLocked: '{{name}} ne peut pas changer de catégorie ni de taxonomie : il est publié.',
    languageCodeInvalid: "Le code de langue n'est pas valide : {{lang}}",
    cycleKeysInvalid: 'Les cycles doivent être numérotés de façon consécutive, à partir de 1',
    srsCodeInvalid: "Le code du système de référence spatiale n'est pas valide : {{code}}",
    itemImageFormatNotSupported: "Format d'image non pris en charge : utilisez JPEG, PNG ou WebP",
    itemImageTooBig: 'Image trop volumineuse ({{size}}) : la taille maximale est {{maxSize}}',
    filesSpaceExceeded: "Espace insuffisant pour les fichiers de l'enquête",
  },
  surveyCompareFileTooLarge:
    'Le fichier du formulaire est trop volumineux (max {{maxSize}} Mo) : exportez le formulaire sans données, les enregistrements et leurs fichiers ne sont pas nécessaires pour comparer des formulaires',
  taxonomyEdit: {
    vernacularLanguagePublishedInUse:
      "La langue {{lang}} ne peut pas être retirée : {{count}} nom(s) vernaculaire(s) publié(s) l'utilisent",
    extraPropNameReserved:
      'Le nom de propriété supplémentaire "{{name}}" est réservé : c\'est une colonne du fichier des taxons (code, family, genus, scientific_name) ou un code de langue',
    vernacularLanguageInUse:
      "La langue {{lang}} ne peut pas être retirée : {{count}} nom(s) vernaculaire(s) l'utilisent",
    invalidSortBy: 'Champ de tri non valide : {{sortBy}}',
    predefinedTaxonNotEditable: 'Les taxons prédéfinis (Inconnu, Non listé) ne peuvent être ni modifiés ni supprimés',
    publishedTaxonNotDeletable: 'Un taxon publié ne peut pas être supprimé',
    taxonNotFound: 'Taxon introuvable',
  },
  tooManyRequests: 'Trop de requêtes. Patientez quelques minutes puis réessayez.',
  unableToFindNode: 'Impossible de trouver le nœud avec le nom {{name}}',
  unableToFindParent: 'Impossible de trouver le parent de {{name}}',
  unableToFindSibling: 'Impossible de trouver le sibling avec le nom {{name}}',
  undefinedFunction: `Fonction '{{fnName}}' non définie ou types de paramètres incorrects`,
  unexpectedServerError: "Une erreur inattendue s'est produite sur le serveur.",
  unsupportedFunctionType: 'Type de fonction non pris en charge : {{exprType}}',
  userCannotDeleteHasMessages:
    "Cet utilisateur ne peut pas être supprimé : il est l'auteur de {{count}} message(s) ; supprimez-les ou réattribuez-les d'abord",
  userCannotDeleteLastSystemAdmin:
    'Cet utilisateur ne peut pas être supprimé : il est le dernier administrateur système',
  userCannotDeleteOwnsSurveys:
    "Cet utilisateur ne peut pas être supprimé : il est propriétaire de {{count}} formulaire(s) ; transférez-en d'abord la propriété",
  userCannotDeleteSelf: 'Vous ne pouvez pas supprimer votre propre compte utilisateur',
  userEmailInvalid:
    "L'e-mail d'invitation n'a pas pu être remis à {{email}} ; veuillez vérifier que l'adresse est correcte",
  userHasPendingInvitation: `Il existe déjà une invitation en attente pour l'utilisateur avec l'email '{{email}}' ; il/elle ne peut pas être invité(e) à ce formulaire jusqu'à ce qu'elle soit acceptée`,
  userHasRole: "L'utilisateur a déjà un rôle dans ce formulaire",
  userHasRole_other: 'Les utilisateurs ont déjà un rôle dans ce formulaire',
  userInvalid: 'Utilisateur invalide',
  userInvitationLinkNotAvailable:
    "Seul un administrateur système peut copier le lien d'invitation de cet utilisateur, car l'utilisateur a des rôles ou des invitations en dehors de ce formulaire",
  userIsAdmin: "L'utilisateur est déjà administrateur système",
  userNotAllowedToChangePref: 'Utilisateur non autorisé à modifier les préférences',
  userNotAuthorized: 'Utilisateur {{userName}} non autorisé',
  userNotFound: 'Utilisateur introuvable : {{userUuid}}',
  userNotInvitedToSurvey: "L'utilisateur n'a aucune invitation en attente pour ce formulaire",
  userPrefsInvalid: "Les préférences de l'utilisateur ne sont pas valides",
  usersBackupImport: {
    invalidFile: "Le fichier n'est pas une sauvegarde d'utilisateurs Arena valide",
  },
}
