export default {
  accessRequestView: {
    whatHappensNext: 'Et ensuite ?',
    alreadyHaveAnAccount: 'Vous avez déjà un compte ?',
    steps: {
      sendRequest: {
        title: 'Envoyez la demande',
        description: "Proposez un nom pour votre première enquête : partez d'une enquête vierge ou d'un modèle.",
      },
      review: {
        title: 'Nous l’examinons',
        description: 'Merci de nous laisser quelques jours pour traiter votre demande.',
      },
      invitation: {
        title: 'Recevez votre invitation',
        description:
          "Vous recevrez un e-mail de **{{senderEmail}}** avec le lien pour accéder à $t(common.appName). Vous ne le trouvez pas dans votre boîte de réception ? Vérifiez le dossier Spam/Courrier indésirable, puis ajoutez l'expéditeur à vos contacts ou marquez l'e-mail comme non indésirable.",
        descriptionWithoutSender:
          "Vous recevrez un e-mail avec le lien pour accéder à $t(common.appName). Vous ne le trouvez pas dans votre boîte de réception ? Vérifiez le dossier Spam/Courrier indésirable, puis ajoutez l'expéditeur à vos contacts ou marquez l'e-mail comme non indésirable.",
      },
      startWorking: {
        title: 'Commencez à travailler',
        description: "Vous serez Administrateur de la nouvelle enquête et pourrez créer jusqu'à 5 enquêtes.",
      },
    },
    error: "Erreur lors de la demande d'accès : {{error}}",
    fields: {
      email: '$t(common.email)',
      props: {
        title: '$t(usersView:user.title)',
        firstName: 'Prénom',
        lastName: 'Nom de famille',
        institution: 'Institution',
        country: 'Pays',
        purpose: 'Pour quoi en avez-vous besoin ?',
        surveyName: 'Proposez un nom de formulaire',
        templateUuid: "Commencer à partir d'un modèle ?",
      },
    },
    introduction:
      "Nos ressources sont limitées, l'accès est donc accordé sur demande. Dites-nous ce que vous souhaitez faire avec $t(common.appName) !",
    reCaptchaNotAnswered: 'ReCaptcha non répondu',
    requestSent: "Demande d'accès envoyée correctement",
    requestSentMessage: `$t(common.emailSentToSelfConfirmation)
$t(guest:accessRequestView.whitelistSenderSuggestion)

Veuillez nous accorder quelques jours pour traiter votre demande.
Une fois celle-ci acceptée, nous vous enverrons un autre e-mail à **{{email}}** avec les instructions pour accéder à $t(common.appName).
Merci et profitez de **$t(common.appNameFull)** !`,
    surveyNameHint:
      "Le nom identifie l'enquête dans toute la plateforme $t(common.appName) et doit être **unique** : choisissez un nom précis, par ex. en combinant votre organisation ou votre pays, le projet et l'année, pas un nom générique comme « survey » ou « test ». Uniquement des lettres minuscules, des chiffres et des tirets bas.",
    sendRequest: 'Envoyer la demande',
    sendRequestConfirm: "Demander l'accès à $t(common.appNameFull) ?",
    templateNotSelected: 'Non sélectionné (commencer de zéro)',
    title: "Demander l'accès",
    whitelistSenderSuggestion:
      "Si vous le trouvez dans le dossier Spam/Courrier indésirable, veuillez ajouter **{{senderEmail}}** à vos contacts (carnet d'adresses) ou le marquer comme sûr/non indésirable, afin que nos prochains e-mails arrivent directement dans votre boîte de réception.",
  },
  externalLogin: {
    signInWith: 'Se connecter avec {{provider}}',
    continueWith: 'Continuer avec {{provider}}',
    registeredUsersOnly: 'Utilisateurs enregistrés uniquement',
    errors: {
      providerNotAvailable:
        "Cette option de connexion n'est pas disponible. Réessayez plus tard ou connectez-vous avec votre e-mail et votre mot de passe.",
      flowInvalid: 'La connexion a expiré ou a été commencée dans un autre navigateur. Veuillez réessayer.',
      providerError: 'La connexion avec le fournisseur externe a échoué. Veuillez réessayer.',
      emailNotVerified:
        "Le fournisseur n'a pas confirmé votre adresse e-mail : elle ne peut donc pas être associée à un compte. Connectez-vous avec votre mot de passe et liez le fournisseur depuis votre profil.",
      emailDomainNotAllowed: 'Les comptes avec ce domaine e-mail ne peuvent pas utiliser cette option de connexion.',
      userNotFound:
        "Aucun compte n'existe avec cette adresse e-mail. Demandez une invitation à un administrateur de l'enquête ou demandez un accès.",
      userNotFoundCreateAccount:
        "Aucun compte n'existe avec cette adresse e-mail. Créez d'abord un compte ou demandez une invitation à un administrateur de l'enquête.",
      ambiguousEmail:
        'Plusieurs comptes correspondent à cette adresse e-mail. Connectez-vous avec votre mot de passe et liez le fournisseur depuis votre profil.',
      identityAlreadyLinked: 'Ce compte du fournisseur est déjà lié à un autre utilisateur.',
      providerAlreadyLinked:
        "Un autre compte de ce fournisseur est déjà lié à votre utilisateur : déliez-le d'abord depuis votre profil.",
      invitationInvalid:
        "L'invitation n'est pas valide ou a expiré. Demandez-en une nouvelle à l'administrateur de l'enquête.",
      invalidTwoFactorCode: 'Code de vérification non valide.',
    },
  },
  footer: {
    website: 'À propos de $t(common.appName)',
    userManual: "Manuel d'utilisation",
    supportForum: 'Forum de support',
    version: 'Version {{version}}',
  },
  forgotPasswordView: {
    title: 'Réinitialiser votre mot de passe',
    description:
      "Saisissez l'adresse e-mail de votre compte et nous vous enverrons un lien pour choisir un nouveau mot de passe.",
    emailSent: `Si un compte existe pour {{email}}, vous recevrez un e-mail avec un lien pour réinitialiser votre mot de passe.

Veuillez également vérifier le dossier Spam/Courrier indésirable.`,
  },
  loginView: {
    title: 'Connexion',
    subtitle: 'Bienvenue ! Saisissez vos identifiants pour accéder à $t(common.appNameFull).',
    backToLogin: 'Retour à la connexion',
    noAccountYet: 'Pas encore de compte ?',
    createAccount: 'Créer un compte',
    invitedToSurvey:
      "Invité à une enquête ? Vous n'avez pas besoin de créer un compte : ouvrez le lien de l'e-mail d'invitation et suivez ses étapes.",
    or: 'ou',
    twoFactorTitle: 'Vérification en deux étapes',
    verify: 'Vérifier',
    lostYourDevice: "Vous ne pouvez pas utiliser votre application d'authentification ?",
    yourName: 'Votre nom',
    yourEmail: 'Votre e-mail',
    email: '$t(common.email)',
    password: 'Mot de passe',
    repeatPassword: 'Répéter le mot de passe',
    yourNewPassword: 'Votre nouveau mot de passe',
    repeatYourNewPassword: 'Répétez votre nouveau mot de passe',
    requestAccess: "Demander l'accès",
    resetPassword: 'Réinitialiser le mot de passe',
    login: 'Connexion',
    loginUsingBackupCode: 'Utiliser un code de sauvegarde',
    forgotPassword: 'Mot de passe oublié ?',
    sendPasswordResetEmail: "Envoyer l'e-mail de réinitialisation du mot de passe",
    twoFactorBackupCode: 'Code de sauvegarde 2FA',
    twoFactorToken: 'Code de vérification',
    twoFactorTokenDescription: `Pour assurer la sécurité de votre compte, nous vérifions votre identité.

Entrez le code généré par votre application d'authentification.`,
  },
  pitch: {
    default: {
      title: 'Les données de terrain, de la collecte à l’analyse.',
      description:
        'Concevez des formulaires multilingues, gérez des inventaires multi-cycles, validez la qualité des données et analysez les résultats avec RStudio intégré.',
    },
    accessRequest: {
      title: 'Créez votre première enquête dans $t(common.appName).',
    },
    tags: {
      forestInventories: 'Inventaires forestiers',
      questionnaires: 'Questionnaires',
      multiCycle: 'Multi-cycles',
      statisticalAnalysis: 'Analyse statistique',
    },
  },
  registrationView: {
    title: 'Créer un compte',
    introduction:
      'Créez votre compte et votre première enquête : dites-nous ce que vous voulez faire avec $t(common.appName) !',
    createAccount: 'Créer le compte',
    createAccountConfirm: 'Créer votre compte dans $t(common.appNameFull) ?',
    accountCreated: 'Compte créé',
    accountCreatedMessage: `$t(common.emailSentToSelfConfirmation)
$t(guest:accessRequestView.whitelistSenderSuggestion)

Ouvrez le lien de l'e-mail pour confirmer votre adresse e-mail et terminer votre inscription : choisissez votre mot de passe ou connectez-vous avec l'une des options de connexion disponibles (par ex. Google).

Merci et profitez bien de **$t(common.appNameFull)** !`,
    error: 'Erreur lors de la création du compte : {{error}}',
    steps: {
      createAccount: {
        title: 'Créez votre compte',
        description: '$t(guest:accessRequestView.steps.sendRequest.description)',
      },
      confirmEmail: {
        title: 'Confirmez votre e-mail',
        description:
          "Vous recevrez un e-mail de **{{senderEmail}}** avec le lien pour terminer votre inscription. Pas dans votre boîte de réception ? Vérifiez le dossier Spam/Courrier indésirable, puis ajoutez l'expéditeur à vos contacts ou marquez l'e-mail comme non indésirable.",
        descriptionWithoutSender:
          "Vous recevrez un e-mail avec le lien pour terminer votre inscription. Pas dans votre boîte de réception ? Vérifiez le dossier Spam/Courrier indésirable, puis ajoutez l'expéditeur à vos contacts ou marquez l'e-mail comme non indésirable.",
      },
      startWorking: {
        title: '$t(guest:accessRequestView.steps.startWorking.title)',
        description: '$t(guest:accessRequestView.steps.startWorking.description)',
      },
    },
  },
  resetPasswordView: {
    description: {
      completeRegistration: 'Configurez votre compte pour commencer.',
      setYourNewPassword: 'Choisissez un nouveau mot de passe pour votre compte.',
    },
    title: {
      completeRegistration: 'Complétez votre inscription à Arena',
      setYourNewPassword: 'Définissez votre nouveau mot de passe',
    },
    setNewPassword: 'Définir un nouveau mot de passe',
    forgotPasswordLinkInvalid: "La page à laquelle vous avez essayé d'accéder n'existe pas ou n'est plus valide",
    passwordSuccessfullyReset: 'Votre mot de passe a été réinitialisé avec succès',
    passwordStrengthChecksTitle: 'Vérifications de la solidité du mot de passe',
    passwordStrengthChecks: {
      noWhiteSpaces: "Pas d'espaces",
      atLeast8CharactersLong: 'Au moins 8 caractères',
      containsLowerCaseLetters: 'Contient des lettres minuscules',
      containsUpperCaseLetters: 'Contient des lettres majuscules',
      containsNumbers: 'Contient des chiffres',
    },
    completeRegistration: "Compléter l'inscription",
    completeRegistrationWith: "Terminer l'inscription avec {{provider}}",
    definePassword: 'Définir un mot de passe',
  },
}
