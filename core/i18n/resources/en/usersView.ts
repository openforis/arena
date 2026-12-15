export default {
  accessRequestDate: 'Access request date',
  confirmUserWillBeSystemAdmin: 'User will be a system administrator. Continue?',
  copyInvitationLink: 'Copy invitation link to clipboard',
  copyInvitationLinkConfirmMessage: `If the invited user hasn't received any emails at the address {{email}},
you can copy the invitation link to the clipboard and share it with him in other ways.

Copy the invitation link to the clipboard?`,
  copyPasswordResetLink: 'Copy reset password link to clipboard?',
  copyPasswordResetLinkConfirmMessage: `If the user has reset his password but he hasn't received any emails at the address {{email}},
you can copy the reset password link to the clipboard and share it with him in other ways.

Copy the reset password link to the clipboard?`,
  editSurveyUserExtraPropsForUser: 'Edit survey user extra properties for user "{{userName}}"',
  filterPlaceholder: 'Filter by name or email',
  invitationExpiredClickToSendAgainTheInvitation: 'Invitation expired: click to send again the invitation',
  invitationLinkCopiedToClipboard: 'Invitation link copied to your clipboard',
  invitedBy: 'Invited by',
  invitedDate: 'Invited date',
  inviteUser: 'Invite',
  lastLogin: 'Last login',
  moreThan30DaysAgo: 'More than 30 days ago',
  notAcceptedYet: 'Invitation not accepted yet',
  passwordResetLink: 'Password reset link',
  passwordResetLinkCopiedToClipboard: 'Password reset link copied to your clipboard',
  prefs: {
    title: 'Notification preferences',
    notifyOnUserAccessRequest: 'New user access requests',
    notifyOnUserSelfRegistration: 'New user self-registrations',
  },
  profile: {
    sectionsNav: 'Profile sections',
    newUser: 'New user',
    changePicture: 'Change picture',
    profilePicture: 'Profile picture',
    unsavedChanges: 'You have unsaved changes',
    invitationExpired: 'The invitation expired before the user accepted it.',
    invitationExpiredShort: 'Invitation expired',
    systemAdminDescription: 'Full access to every survey and to user management.',
    surveyManagerDescription: 'Can create new surveys.',
    twoFactorDescription: 'Devices that generate the verification codes asked at sign-in.',
    notifyOnUserAccessRequestDescription: 'Email me when someone requests access to Arena.',
    notifyOnUserSelfRegistrationDescription: 'Email me when someone creates an account in Arena.',
    removeFromSurveyDescription: 'The user will no longer have access to the survey "{{survey}}".',
    sections: {
      personal: 'Personal information',
      personalDescription: 'How the user appears to the other users.',
      personalDescriptionOwn: 'How you appear to the other users.',
      access: 'Access & permissions',
      accessDescription: 'What the user can do in the current survey and in Arena.',
      security: 'Sign-in & security',
      securityDescription: 'Ways the user can sign in to Arena.',
      securityDescriptionOwn: 'Ways you can sign in to Arena and protect your account.',
      integrations: 'Integrations',
      integrationsDescription: 'Your personal keys for the map services.',
      aiFeaturesDescription: 'AI assistance in Arena and the AI provider it uses for your requests.',
      notificationsDescription: 'Emails Arena sends you.',
      activity: 'Sign-in activity',
      activityDescription: 'Where and when your account is used: open sessions and sign-ins of the last 90 days.',
    },
  },
  registered: 'Registered',
  registrationCompleted: 'Registration completed',
  roleInCurrentSurvey: 'Role in current survey',
  roleInSurvey: 'Role in survey',
  signInActivity: {
    sessions: 'Open sessions ({{count}})',
    signIns: 'Latest sign-ins ({{count}})',
    noSessions: 'No open sessions.',
    noSignIns: 'No sign-ins recorded yet.',
    lastActivity: 'Last activity: {{date}}',
    emailAndPassword: 'Email and password',
    unknownApp: 'Unknown app',
    browser: 'Browser',
    operatingSystem: 'Operating system',
    device: 'Device',
    loadError: 'The sign-in activity could not be loaded.',
    retentionInfo: 'Sign-ins are kept for 90 days. Country estimated from the IP address.',
    ipGeolocationCredit: 'IP Geolocation by DB-IP',
  },
  signInMethods: {
    title: 'Sign-in methods',
    password: 'Password',
    passwordSet: 'Set',
    passwordNotSet: 'Not set: signs in with an external provider',
    setPassword: 'Set a password',
    linkWith: 'Link {{provider}}',
    unlink: 'Unlink',
    lastUsed: 'last used {{date}}',
    lastMethodHint: 'Set a password or link another provider before unlinking the last sign-in method.',
    unlinkConfirm: 'Unlink {{provider}}? It can no longer be used to sign in to this account.',
    unlinkLastMethodConfirm:
      'Unlink {{provider}}? It is the last sign-in method of this user: they will be able to get back in only with "Forgot password?".',
    linked: 'Provider linked to your account.',
    unlinked: 'Provider unlinked.',
  },
  surveyExtraProp: {
    label: 'Survey extra property',
    label_other: 'Survey extra properties',
  },
  surveyName: 'Survey name',
  surveysDraft: 'Surveys (draft)',
  surveysPublished: 'Surveys (published)',
  updateUserConfirmation: 'User {{name}} has been updated',
  user: {
    mapApiKeys: {
      title: 'Map API Keys',
      mapProviders: {
        planet: 'Planet',
      },
      keyIsCorrect: 'This API key is valid',
      keyIsNotCorrect: 'This API key is NOT valid',
    },
    title: 'Title',
    titleValues: {
      mr: 'Mr',
      ms: 'Ms',
      preferNotToSay: 'Prefer not to say',
    },
  },
  userGroup: {
    new: 'New Group',
    edit: 'Edit Group',
    name: 'Name',
    label: 'Label',
    qualifier: 'Qualifier {{index}}',
    qualifier_other: 'Qualifiers',
    qualifierKey: 'Key',
    qualifierValue: 'Value',
    addQualifier: 'Add qualifier',
    members: 'Members',
    addMember: 'Add member',
    noMembers: 'No members yet',
    memberAlreadyInGroup: 'Currently in "{{groupName}}"',
    tabs: {
      groups: 'User Groups',
      assignments: 'Group Assignments',
      report: 'Members Report',
    },
    memberName: 'Member Name',
    memberEmail: 'Member Email',
    memberRole: 'Survey Role',
    memberStatus: 'Status',
    status: {
      INVITED: 'Invited',
      ACCEPTED: 'Accepted',
      FORCE_CHANGE_PASSWORD: 'Password change required',
    },
    unassigned: 'Unassigned',
    confirmDelete: 'Delete group "{{name}}"? Its members will become unassigned. Continue?',
    deleteConfirmed: 'Group "{{name}}" has been deleted',
    saveConfirmed: 'Group "{{name}}" has been saved',
    confirmReassign: '{{userName}} is currently in group "{{groupName}}". Move them to this group instead?',
    notFound: 'Group not found',
    readableGroups: 'Can view the records of',
    readableGroupsInfo:
      'Members of this group can view, export and download (also in Arena Mobile) the records of the selected groups, but cannot edit them',
  },
  userInviteView: {
    confirmInviteSystemAdmin: 'Invite the user {{email}} as System Administrator?',
    confirmInviteSystemAdmin_other: 'Invite the users {{email}} as System Administrators?',
    emailSentConfirmationWithSkippedEmails: `$t(common.emailSentConfirmation)

    $t(usersView:userInviteView.skippedEmailsNotice)`,
    skippedEmailsNotice: `{{skppedEmailsCount}} addresses have been skipped (they have been already invited to this survey previously): {{skippedEmails}}`,
    invalidEmailsWarning: `The email address {{emails}} could not be reached and may not exist. It has been kept in the list below: please correct it or remove it and try inviting again.`,
    invalidEmailsWarning_other: `The email addresses {{emails}} could not be reached and may not exist. They have been kept in the list below: please correct or remove them and try inviting again.`,
    groupPermissions: {
      label: 'Permissions',
      systemAdmin: `
        <li>Full system access rights</li>`,
      surveyManager: `
        <li>Surveys: 
          <ul>
            <li>create</li>
            <li>clone</li>
            <li>edit own surveys</li>
            <li>delete own surveys</li>
          </ul>
        </li>
        <li>Users:
          <ul>
            <li>invite users to own surveys</li>
          </ul>
        </li>
        $t(usersView:userInviteView.groupPermissions.dataAnalyst)`,
      surveyAdmin: `
        <li>Surveys: 
          <ul>
            <li>clone</li>
            <li>edit own surveys</li>
            <li>delete own surveys</li>
          </ul>
        </li>
        <li>Users:
          <ul>
            <li>invite users to own surveys</li>
          </ul>
        </li>
        $t(usersView:userInviteView.groupPermissions.dataAnalyst)`,
      surveyEditor: `
        <li>Surveys: 
          <ul>
            <li>edit own surveys</li>
          </ul>
        </li>
        $t(usersView:userInviteView.groupPermissions.dataAnalyst)`,
      dataAnalyst: `
        <li>Data: 
          <ul>
            $t(usersView:userInviteView.groupPermissions.dataCleanserData)
            <li>access Map tool</li>
          </ul>
        </li>
        <li>Analysis:
          <ul>
            <li>full access rights to all tools</li>
          </ul>
        </li>`,
      dataCleanser: `
        <li>Data: 
          <ul>
            $t(usersView:userInviteView.groupPermissions.dataCleanserData)
          </ul>
        </li>`,
      dataCleanserData: `
        $t(usersView:userInviteView.groupPermissions.dataEditorData)
        <li>access data Validation tools</li>
        <li>submit records to “Analysis” phase</li>`,
      dataEditor: `
        <li>Data: 
          <ul>$t(usersView:userInviteView.groupPermissions.dataEditorData)</ul>
        </li>`,
      dataEditorData: `
        <li>add new records (own surveys)</li>
        <li>edit existing records (own surveys)</li>
        <li>submit records to “Cleansing” phase</li>`,
      surveyGuest: `
        <li>Data: 
          <ul>
            <li>view the records (own surveys), without editing them</li>
          </ul>
        </li>`,
    },
    messageOptional: 'Message (optional)',
    messageInfo: `The message will appear in the email sent to the user. 
It can be simple text or Markdown language (https://www.markdownguide.org).`,
    sendInvitation: 'Send invitation',
    surveyNotPublishedWarning: `**Warning**: survey is not published.
      Users can be invited only with the roles of ***$t(auth:authGroups.systemAdmin.label)*** and ***$t(auth:authGroups.surveyAdmin.label)***.
      If you want to invite users with other roles you should first publish the survey.`,
    typeEmail: 'Type an email address, then press the Add button',
  },
  userNotInvitedToAnySurvey: `User not invited to any survey`,
  userPasswordChangeView: {
    changingPasswordForUser: 'Changing password for user: {{user}}',
    oldPassword: 'Old password',
    newPassword: 'New password',
    confirmPassword: 'Confirm new password',
    changePassword: 'Change password',
    passwordChangedSuccessfully: 'Password changed successfully!',
    notAuthorizedToChangePasswordOfAnotherUser: 'You are not authorized to change the password of another user',
  },
  userRemovedFromSurveyGoToSurveysRequired: `You have been removed from this survey.  
Press Go to surveys to open the surveys list.`,
  userRoleUpdatedRefreshRequired: `Your role in this survey has been updated.  
$t(common.pressRefreshToReloadPage)`,
  usersAccessRequestView: {
    status: {
      ACCEPTED: 'Accepted',
      CREATED: 'Pending',
      SELF_REGISTERED: 'Self-registered',
    },
    acceptedBy: 'Accepted by',
    dateAccepted: 'Date accepted',
    createdSurvey: 'Created survey',
    registrationComplete: 'Registration complete',
    acceptRequest: {
      accept: 'Accept',
      acceptRequestAndCreateSurvey: 'Accept request and create survey',
      confirmAcceptRequestAndCreateSurvey:
        'Accept the access request for **{{email}}** as **{{role}}** and create a new survey **{{surveyName}}**?',
      error: 'Error accepting the access request: {{error}}',
      requestAcceptedSuccessfully: 'Access request accepted successfully. $t(common.emailSentConfirmation)',
      surveyLabelInitial: '(Change survey name and label as needed)',
      surveyName: 'Survey Name',
      newSurvey: 'New survey',
      requestDetails: 'Request details',
      template: 'Template',
    },
  },
  usersBackup: {
    menu: 'Backup / Restore',
    backup: 'Backup users',
    backupTitle: 'Backup users',
    backupInfo:
      'The users will be exported with their survey roles and user groups, so that they can be restored into another Arena server. 2FA devices are not exported.',
    exportScope: {
      all: 'All users',
      selected: 'Selected users ({{count}})',
      emails: 'Users with these emails',
      emailsPlaceholder: 'One email per line (or separated by commas)',
    },
    includePasswords: 'Include passwords',
    passwordsWarning:
      'The backup file will contain the password hashes: keep it in a safe place and delete it after use.',
    restore: 'Restore users',
    restoreTitle: 'Restore users from backup',
    restoreInfo: `- Users are matched by email
- Survey roles and user groups are matched by survey name and group name
- Roles and user groups of surveys not existing in this server are ignored
- After pressing "Restore users", you can choose what to do with every user`,
    backupFileInfo: 'Backup generated by {{email}} on {{date}} (server: {{serverUrl}})',
    passwordsNotIncluded: 'Passwords are not included in this backup: new users will have to reset their password',
    allNewUsers: 'All new users ({{count}})',
    allExistingUsers: 'All existing users ({{count}})',
    userStatus: 'Status',
    userActionHeader: 'Action',
    userNew: 'New',
    userExisting: 'Existing',
    userAction: {
      insert: 'Add',
      skip: 'Skip',
      updateRoles: 'Update survey roles',
      updateAll: 'Update survey roles and details',
    },
    sysAdmin: 'Sys. admin',
    restorePassword: 'Password',
    restorePasswordInfo:
      'Restore the password stored in the backup (only when adding the user or updating its details)',
    userActionShort: {
      insert: 'Add',
      skip: 'Skip',
      updateRoles: 'Roles',
      updateAll: 'Roles + details',
    },
    details: {
      survey: 'Survey',
      roleInBackup: 'Role in backup',
      currentRole: 'Current role',
      notFoundInThisServer: '(not found in this server)',
      userGroup: 'User group',
      inBackup: 'In backup',
      currentMember: 'Current member',
    },
    summaryImported: 'Users restored',
    summary: {
      usersTotal: 'Users in backup: {{count}}',
      usersInserted: 'New users: {{count}}',
      usersUpdated: 'Updated users: {{count}}',
      usersSkipped: 'Skipped users: {{count}}',
      authGroupsAdded: 'Survey roles added: {{count}}',
      userGroupsAdded: 'User group memberships added: {{count}}',
    },
    surveysNotFound: 'Surveys not found (roles ignored): {{names}}',
    userGroupsNotFound: 'User groups not found (memberships ignored): {{names}}',
  },
  userSurveys: 'User Surveys',
  userView: {
    scale: 'Scale',
    rotate: 'Rotate',
    dragAndDrop: 'Drop an image above or',
    upload: 'Upload',
    remove: 'Remove the profile picture?',
    sendNewInvitation: 'Send new invitation',
    removeFromSurvey: 'Remove from survey',
    confirmRemove: 'Are you sure you want to revoke access to {{user}} from survey {{survey}}?',
    removeUserConfirmation: 'User {{user}} has been removed from survey {{survey}}',
    maxSurveysUserCanCreate: 'Max surveys user can create',
    preferredUILanguage: {
      label: 'Preferred UI language',
      auto: 'Automatically detected ({{detectedLanguage}})',
    },
    newPassword: 'Password',
    confirmPassword: 'Confirm password',
    manageTwoFactorDevices: {
      label: 'Manage 2FA',
      title: 'Manage Two-Factor Authentication Devices',
    },
  },
}
