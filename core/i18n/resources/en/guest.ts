export default {
  accessRequestView: {
    whatHappensNext: 'What happens next?',
    alreadyHaveAnAccount: 'Already have an account?',
    steps: {
      sendRequest: {
        title: 'Send the request',
        description: 'Suggest a name for your first survey: start from a blank survey or from a template.',
      },
      review: { title: 'We review it', description: 'Please give us a couple of days to process your request.' },
      invitation: {
        title: 'Get your invitation',
        description:
          "You'll receive an email from **{{senderEmail}}** with the link to access $t(common.appName). Not in your inbox? Check the Spam/Junk folder, then add the sender to your contacts or mark the email as not spam.",
        descriptionWithoutSender:
          "You'll receive an email with the link to access $t(common.appName). Not in your inbox? Check the Spam/Junk folder, then add the sender to your contacts or mark the email as not spam.",
      },
      startWorking: {
        title: 'Start working',
        description: "You'll be Survey Administrator of the new survey and you'll be able to create up to 5 surveys.",
      },
    },
    error: 'Error requesting access: {{error}}',
    fields: {
      email: '$t(common.email)',
      props: {
        title: '$t(usersView:user.title)',
        firstName: 'First Name',
        lastName: 'Last Name',
        institution: 'Institution',
        country: 'Country',
        purpose: 'What do you need it for?',
        surveyName: 'Propose a Survey Name',
        templateUuid: 'Start from a template?',
      },
    },
    introduction:
      "$t(common.appName)'s resources are limited, so access is granted on request. Tell us what you want to do with it!",
    reCaptchaNotAnswered: 'ReCaptcha not answered',
    requestSent: 'Access Request sent correctly',
    requestSentMessage: `$t(common.emailSentToSelfConfirmation)
$t(guest:accessRequestView.whitelistSenderSuggestion)

Please give us a couple of days to process your request.
We will send you another email to **{{email}}** with the instructions on how to access $t(common.appName), once it's accepted.
Thank you and enjoy **$t(common.appNameFull)**!`,
    surveyNameHint:
      'The name identifies the survey in the whole $t(common.appName) platform and must be **unique**: choose a specific name, e.g. combining your organization or country, the project and the year, not a generic one like "survey" or "test". Only lowercase letters, numbers and underscores.',
    sendRequest: 'Send Request',
    sendRequestConfirm: 'Request access to $t(common.appNameFull)?',
    templateNotSelected: 'Not selected (start from scratch)',
    title: 'Request access',
    whitelistSenderSuggestion: `If you find it in the Spam/Junk folder, please add **{{senderEmail}}** to your contacts (address book) or mark it as safe/not spam, so that future emails from us reach your inbox directly.`,
  },
  externalLogin: {
    signInWith: 'Sign in with {{provider}}',
    continueWith: 'Continue with {{provider}}',
    registeredUsersOnly: 'Registered users only',
    errors: {
      providerNotAvailable:
        'This sign-in option is not available. Please try again later or sign in with your email and password.',
      flowInvalid: 'The sign-in has expired or was started in another browser. Please try again.',
      providerError: 'The sign-in with the external provider failed. Please try again.',
      emailNotVerified:
        'The provider did not confirm your email address, so it cannot be matched to an account. Sign in with your password and link the provider from your profile.',
      emailDomainNotAllowed: 'Accounts with this email domain cannot use this sign-in option.',
      userNotFound:
        'There is no account with this email address. Ask a survey administrator for an invitation or request access.',
      userNotFoundCreateAccount:
        'There is no account with this email address. Create an account first, or ask a survey administrator for an invitation.',
      ambiguousEmail:
        'More than one account matches this email address. Sign in with your password and link the provider from your profile.',
      identityAlreadyLinked: 'This account of the provider is already linked to another user.',
      providerAlreadyLinked:
        'Another account of this provider is already linked to your user: unlink it first from your profile.',
      invitationInvalid: 'The invitation is not valid or has expired. Ask the survey administrator for a new one.',
      invalidTwoFactorCode: 'Invalid verification code.',
    },
  },
  footer: {
    website: 'About $t(common.appName)',
    userManual: 'User manual',
    supportForum: 'Support forum',
    version: 'Version {{version}}',
  },
  forgotPasswordView: {
    title: 'Reset your password',
    description: "Enter the email address of your account and we'll send you a link to choose a new password.",
    emailSent: `If an account exists for {{email}}, you will receive an email with a link to reset your password.

Please check also the Spam/Junk mail folder.`,
  },
  loginView: {
    title: 'Log in',
    subtitle: 'Welcome! Enter your credentials to continue to $t(common.appNameFull).',
    backToLogin: 'Back to login',
    noAccountYet: 'No account yet?',
    createAccount: 'Create an account',
    invitedToSurvey:
      'Invited to a survey? You do not need to create an account: open the link in the invitation email and follow its steps.',
    or: 'or',
    twoFactorTitle: 'Two-step verification',
    verify: 'Verify',
    lostYourDevice: "Can't use your authenticator app?",
    yourName: 'Your name',
    yourEmail: 'Your email',
    email: '$t(common.email)',
    password: 'Password',
    repeatPassword: 'Repeat password',
    yourNewPassword: 'Your new password',
    repeatYourNewPassword: 'Repeat your new password',
    requestAccess: 'Request access',
    resetPassword: 'Reset password',
    login: 'Login',
    loginUsingBackupCode: 'Use a backup code',
    forgotPassword: 'Forgot password?',
    sendPasswordResetEmail: 'Send password reset email',
    twoFactorBackupCode: '2FA backup code',
    twoFactorToken: 'Verification code',
    twoFactorTokenDescription: `To keep your account secure, we verify your identity.

Enter the code generated by your authenticator app.`,
  },
  pitch: {
    default: {
      title: 'Field data, from collection to analysis.',
      description:
        'Design multilingual forms, manage multi-cycle inventories, validate data quality and analyse the results with integrated RStudio.',
    },
    accessRequest: {
      title: 'Start your first survey in $t(common.appName).',
    },
    tags: {
      forestInventories: 'Forest inventories',
      questionnaires: 'Questionnaires',
      multiCycle: 'Multi-cycle',
      statisticalAnalysis: 'Statistical analysis',
    },
  },
  registrationView: {
    title: 'Create an account',
    introduction: 'Create your account and your first survey: tell us what you want to do with $t(common.appName)!',
    createAccount: 'Create account',
    createAccountConfirm: 'Create your account in $t(common.appNameFull)?',
    accountCreated: 'Account created',
    accountCreatedMessage: `$t(common.emailSentToSelfConfirmation)
$t(guest:accessRequestView.whitelistSenderSuggestion)

Open the link in the email to confirm your email address and complete your registration: choose your password, or sign in with one of the available sign-in options (e.g. Google).

Thank you and enjoy **$t(common.appNameFull)**!`,
    error: 'Error creating the account: {{error}}',
    steps: {
      createAccount: {
        title: 'Create your account',
        description: '$t(guest:accessRequestView.steps.sendRequest.description)',
      },
      confirmEmail: {
        title: 'Confirm your email',
        description:
          "You'll receive an email from **{{senderEmail}}** with the link to complete your registration. Not in your inbox? Check the Spam/Junk folder, then add the sender to your contacts or mark the email as not spam.",
        descriptionWithoutSender:
          "You'll receive an email with the link to complete your registration. Not in your inbox? Check the Spam/Junk folder, then add the sender to your contacts or mark the email as not spam.",
      },
      startWorking: {
        title: '$t(guest:accessRequestView.steps.startWorking.title)',
        description: '$t(guest:accessRequestView.steps.startWorking.description)',
      },
    },
  },
  resetPasswordView: {
    description: {
      completeRegistration: 'Set up your account to get started.',
      setYourNewPassword: 'Choose a new password for your account.',
    },
    title: {
      completeRegistration: 'Complete your registration to Arena',
      setYourNewPassword: 'Set your new password',
    },
    setNewPassword: 'Set new password',
    forgotPasswordLinkInvalid: 'The page you have tried to access does not exist or is no longer valid',
    passwordSuccessfullyReset: 'Your password has been successfully reset',
    passwordStrengthChecksTitle: 'Password strength checks',
    passwordStrengthChecks: {
      noWhiteSpaces: 'No white spaces',
      atLeast8CharactersLong: 'At least 8 characters long',
      containsLowerCaseLetters: 'Contains lowercase letters',
      containsUpperCaseLetters: 'Contains uppercase letters',
      containsNumbers: 'Contains numbers',
    },
    completeRegistration: 'Complete registration',
    completeRegistrationWith: 'Complete registration with {{provider}}',
    definePassword: 'Define a password',
  },
}
