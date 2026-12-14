export default {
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
