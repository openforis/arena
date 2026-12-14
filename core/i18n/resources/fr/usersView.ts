export default {
  accessRequestDate: "Date de la demande d'accès",
  confirmUserWillBeSystemAdmin: "L'utilisateur sera administrateur système. Continuer ?",
  copyInvitationLink: "Copier le lien d'invitation dans le presse-papiers",
  copyInvitationLinkConfirmMessage: `Si l'utilisateur invité n'a reçu aucun e-mail à l'adresse {{email}},
vous pouvez copier le lien d'invitation dans le presse-papiers et le partager avec lui d'autres façons.

Copier le lien d'invitation dans le presse-papiers ?`,
  copyPasswordResetLink: 'Copier le lien de réinitialisation du mot de passe dans le presse-papiers ?',
  copyPasswordResetLinkConfirmMessage: `Si l'utilisateur a réinitialisé son mot de passe mais n'a reçu aucun e-mail à l'adresse {{email}},
vous pouvez copier le lien de réinitialisation du mot de passe dans le presse-papiers et le partager avec lui d'autres façons.

Copier le lien de réinitialisation du mot de passe dans le presse-papiers ?`,
  editSurveyUserExtraPropsForUser:
    'Modifier les propriétés supplémentaires de l\'utilisateur du formulaire pour l\'utilisateur "{{userName}}"',
  inviteUser: 'Inviter',
  invitationExpiredClickToSendAgainTheInvitation: "Invitation expirée : cliquez pour envoyer à nouveau l'invitation",
  invitationLinkCopiedToClipboard: "Lien d'invitation copié dans votre presse-papiers",
  invitedBy: 'Invité(e) par',
  invitedDate: "Date d'invitation",
  lastLogin: 'Dernière connexion',
  moreThan30DaysAgo: 'Il y a plus de 30 jours',
  notAcceptedYet: 'Invitation non encore acceptée',
  passwordResetLinkCopiedToClipboard: 'Lien de réinitialisation du mot de passe copié dans votre presse-papiers',
  passwordResetLink: 'Lien de réinitialisation du mot de passe',
  registered: 'Inscrit',
  registrationCompleted: 'Inscription terminée',
  signInMethods: {
    title: 'Méthodes de connexion',
    password: 'Mot de passe',
    passwordSet: 'Défini',
    passwordNotSet: 'Non défini : se connecte avec un fournisseur externe',
    setPassword: 'Définir un mot de passe',
    linkWith: 'Lier {{provider}}',
    unlink: 'Délier',
    lastUsed: 'dernière utilisation le {{date}}',
    lastMethodHint:
      'Définissez un mot de passe ou liez un autre fournisseur avant de délier la dernière méthode de connexion.',
    unlinkConfirm: 'Délier {{provider}} ? Il ne pourra plus être utilisé pour se connecter à ce compte.',
    unlinkLastMethodConfirm:
      "Délier {{provider}} ? C'est la dernière méthode de connexion de cet utilisateur : il ne pourra revenir qu'avec « Mot de passe oublié ? ».",
    linked: 'Fournisseur lié à votre compte.',
    unlinked: 'Fournisseur délié.',
  },
  profile: {
    sectionsNav: 'Sections du profil',
    newUser: 'Nouvel utilisateur',
    changePicture: 'Changer la photo',
    profilePicture: 'Photo de profil',
    unsavedChanges: 'Vous avez des modifications non enregistrées',
    invitationExpired: "L'invitation a expiré avant que l'utilisateur ne l'accepte.",
    invitationExpiredShort: 'Invitation expirée',
    systemAdminDescription: 'Accès complet à toutes les enquêtes et à la gestion des utilisateurs.',
    surveyManagerDescription: 'Peut créer de nouvelles enquêtes.',
    twoFactorDescription: 'Appareils qui génèrent les codes de vérification demandés à la connexion.',
    notifyOnUserAccessRequestDescription: "M'envoyer un e-mail lorsque quelqu'un demande l'accès à Arena.",
    notifyOnUserSelfRegistrationDescription: "M'envoyer un e-mail lorsque quelqu'un crée un compte dans Arena.",
    removeFromSurveyDescription: "L'utilisateur n'aura plus accès à l'enquête « {{survey}} ».",
    sections: {
      personal: 'Informations personnelles',
      personalDescription: "Comment l'utilisateur apparaît aux autres utilisateurs.",
      personalDescriptionOwn: 'Comment vous apparaissez aux autres utilisateurs.',
      access: 'Accès et autorisations',
      accessDescription: "Ce que l'utilisateur peut faire dans l'enquête actuelle et dans Arena.",
      security: 'Connexion et sécurité',
      securityDescription: "Moyens dont l'utilisateur dispose pour se connecter à Arena.",
      securityDescriptionOwn: 'Moyens de vous connecter à Arena et de protéger votre compte.',
      integrations: 'Intégrations',
      integrationsDescription: 'Vos clés personnelles pour les services de cartes.',
      aiFeaturesDescription: "L'assistance IA dans Arena et le fournisseur d'IA utilisé pour vos requêtes.",
      notificationsDescription: "E-mails qu'Arena vous envoie.",
      activity: 'Activité de connexion',
      activityDescription:
        'Où et quand votre compte est utilisé : sessions ouvertes et connexions des 90 derniers jours.',
    },
  },
  signInActivity: {
    sessions: 'Sessions ouvertes ({{count}})',
    signIns: 'Dernières connexions ({{count}})',
    noSessions: 'Aucune session ouverte.',
    noSignIns: 'Aucune connexion enregistrée pour le moment.',
    lastActivity: 'Dernière activité : {{date}}',
    emailAndPassword: 'E-mail et mot de passe',
    unknownApp: 'Application inconnue',
    browser: 'Navigateur',
    operatingSystem: "Système d'exploitation",
    device: 'Appareil',
    loadError: "L'activité de connexion n'a pas pu être chargée.",
    retentionInfo: "Les connexions sont conservées pendant 90 jours. Pays estimé à partir de l'adresse IP.",
    ipGeolocationCredit: 'Géolocalisation IP par DB-IP',
  },
  prefs: {
    title: 'Préférences de notification',
    notifyOnUserAccessRequest: "Nouvelles demandes d'accès des utilisateurs",
    notifyOnUserSelfRegistration: 'Nouvelles auto-inscriptions des utilisateurs',
  },
  roleInCurrentSurvey: 'Rôle dans le formulaire actuel',
  roleInSurvey: 'Rôle dans le formulaire',
  filterPlaceholder: 'Filtrer par nom ou e-mail',
  surveyName: 'Nom du formulaire',
  surveyExtraProp: {
    label: 'Propriété supplémentaire du formulaire',
    label_other: 'Propriétés supplémentaires du formulaire',
  },
  surveysDraft: 'Formulaires (brouillon)',
  surveysPublished: 'Formulaires (publiés)',
  userRemovedFromSurveyGoToSurveysRequired: `Vous avez été retiré de ce formulaire.  
Appuyez sur Aller aux formulaires pour ouvrir la liste des formulaires.`,
  userRoleUpdatedRefreshRequired: `Votre rôle dans ce formulaire a été mis à jour.  
$t(common.pressRefreshToReloadPage)`,
  userGroup: {
    new: 'Nouveau groupe',
    edit: 'Modifier le groupe',
    name: 'Nom',
    label: 'Libellé',
    qualifier: 'Qualificatif {{index}}',
    qualifier_other: 'Qualificatifs',
    qualifierKey: 'Clé',
    qualifierValue: 'Valeur',
    addQualifier: 'Ajouter un qualificatif',
    members: 'Membres',
    addMember: 'Ajouter un membre',
    noMembers: "Aucun membre pour l'instant",
    memberAlreadyInGroup: 'Actuellement dans "{{groupName}}"',
    tabs: {
      groups: "Groupes d'utilisateurs",
      assignments: 'Attribution des groupes',
      report: 'Rapport des membres',
    },
    memberName: 'Nom du membre',
    memberEmail: 'E-mail du membre',
    memberRole: 'Rôle dans le formulaire',
    memberStatus: 'Statut',
    status: {
      INVITED: 'Invité',
      ACCEPTED: 'Accepté',
      FORCE_CHANGE_PASSWORD: 'Changement de mot de passe requis',
    },
    unassigned: 'Non assigné',
    confirmDelete: 'Supprimer le groupe "{{name}}" ? Ses membres deviendront non assignés. Continuer ?',
    deleteConfirmed: 'Le groupe "{{name}}" a été supprimé',
    saveConfirmed: 'Le groupe "{{name}}" a été enregistré',
    confirmReassign:
      '{{userName}} est actuellement dans le groupe "{{groupName}}". Le déplacer vers ce groupe à la place ?',
    notFound: 'Groupe introuvable',
    readableGroups: 'Peut consulter les enregistrements de',
    readableGroupsInfo:
      'Les membres de ce groupe peuvent consulter, exporter et télécharger (aussi dans Arena Mobile) les enregistrements des groupes sélectionnés, mais ne peuvent pas les modifier',
  },
  updateUserConfirmation: "L'utilisateur {{name}} a été mis à jour",
  userNotInvitedToAnySurvey: `Utilisateur non invité à aucun formulaire`,
  userSurveys: "Formulaires de l'utilisateur",
  usersBackup: {
    menu: 'Sauvegarde / Restauration',
    backup: 'Sauvegarder les utilisateurs',
    backupTitle: 'Sauvegarder les utilisateurs',
    backupInfo:
      "Les utilisateurs seront exportés avec leurs rôles dans les formulaires et leurs groupes d'utilisateurs, afin de pouvoir les restaurer sur un autre serveur Arena. Les appareils 2FA ne sont pas exportés.",
    exportScope: {
      all: 'Tous les utilisateurs',
      selected: 'Utilisateurs sélectionnés ({{count}})',
      emails: 'Utilisateurs avec ces adresses e-mail',
      emailsPlaceholder: 'Une adresse e-mail par ligne (ou séparées par des virgules)',
    },
    includePasswords: 'Inclure les mots de passe',
    passwordsWarning:
      'Le fichier de sauvegarde contiendra les hachages des mots de passe : conservez-le en lieu sûr et supprimez-le après utilisation.',
    restore: 'Restaurer les utilisateurs',
    restoreTitle: 'Restaurer les utilisateurs depuis une sauvegarde',
    restoreInfo: `- Les utilisateurs sont identifiés par leur adresse e-mail
- Les rôles dans les formulaires et les groupes d'utilisateurs sont identifiés par le nom du formulaire et le nom du groupe
- Les rôles et groupes d'utilisateurs des formulaires inexistants sur ce serveur sont ignorés
- Après avoir cliqué sur « Restaurer les utilisateurs », vous pourrez choisir quoi faire pour chaque utilisateur`,
    backupFileInfo: 'Sauvegarde générée par {{email}} le {{date}} (serveur : {{serverUrl}})',
    passwordsNotIncluded:
      'Les mots de passe ne sont pas inclus dans cette sauvegarde : les nouveaux utilisateurs devront réinitialiser leur mot de passe',
    allNewUsers: 'Tous les nouveaux utilisateurs ({{count}})',
    allExistingUsers: 'Tous les utilisateurs existants ({{count}})',
    userStatus: 'Statut',
    userActionHeader: 'Action',
    userNew: 'Nouveau',
    userExisting: 'Existant',
    userAction: {
      insert: 'Ajouter',
      skip: 'Ignorer',
      updateRoles: 'Mettre à jour les rôles dans les formulaires',
      updateAll: 'Mettre à jour les rôles dans les formulaires et les informations',
    },
    sysAdmin: 'Admin. sys.',
    restorePassword: 'Mot de passe',
    restorePasswordInfo:
      "Restaurer le mot de passe enregistré dans la sauvegarde (uniquement lors de l'ajout de l'utilisateur ou de la mise à jour de ses informations)",
    userActionShort: {
      insert: 'Ajouter',
      skip: 'Ignorer',
      updateRoles: 'Rôles',
      updateAll: 'Rôles + infos',
    },
    details: {
      survey: 'Formulaire',
      roleInBackup: 'Rôle dans la sauvegarde',
      currentRole: 'Rôle actuel',
      notFoundInThisServer: '(introuvable sur ce serveur)',
      userGroup: "Groupe d'utilisateurs",
      inBackup: 'Dans la sauvegarde',
      currentMember: 'Membre actuel',
    },
    summaryImported: 'Utilisateurs restaurés',
    summary: {
      usersTotal: 'Utilisateurs dans la sauvegarde : {{count}}',
      usersInserted: 'Nouveaux utilisateurs : {{count}}',
      usersUpdated: 'Utilisateurs mis à jour : {{count}}',
      usersSkipped: 'Utilisateurs ignorés : {{count}}',
      authGroupsAdded: 'Rôles dans les formulaires ajoutés : {{count}}',
      userGroupsAdded: "Appartenances aux groupes d'utilisateurs ajoutées : {{count}}",
    },
    surveysNotFound: 'Formulaires introuvables (rôles ignorés) : {{names}}',
    userGroupsNotFound: "Groupes d'utilisateurs introuvables (appartenances ignorées) : {{names}}",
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

    $t(usersView:userInviteView.skippedEmailsNotice)`,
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
        $t(usersView:userInviteView.groupPermissions.dataAnalyst)`,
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
        $t(usersView:userInviteView.groupPermissions.dataAnalyst)`,
      surveyEditor: `
        <li>Formulaires : 
          <ul>
            <li>modifier ses propres formulaires</li>
          </ul>
        </li>
        $t(usersView:userInviteView.groupPermissions.dataAnalyst)`,
      dataAnalyst: `
        <li>Données : 
          <ul>
            $t(usersView:userInviteView.groupPermissions.dataCleanserData)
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
            $t(usersView:userInviteView.groupPermissions.dataCleanserData)
          </ul>
        </li>`,
      dataCleanserData: `
        $t(usersView:userInviteView.groupPermissions.dataEditorData)
        <li>accès aux outils de validation des données</li>
        <li>soumettre des enregistrements à la phase "Analyse"</li>`,
      dataEditor: `
        <li>Données : 
          <ul>$t(usersView:userInviteView.groupPermissions.dataEditorData)</ul>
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
}
