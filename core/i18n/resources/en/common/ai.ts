export default {
  aiExpression: {
    title: 'Generate expression from description',
    hint: 'Describe in plain language what the expression should do. The AI will translate it into Arena syntax. Press Ctrl+Enter to generate.',
    placeholder: 'e.g. tree height must be greater than 0 and less than 200',

    generate: 'Generate',
    generating: 'Generating…',
    use: 'Use this expression',
    useAnyway: 'Use anyway',
    tryAgain: 'Try a different description',
    parseError:
      'The generated expression did not parse cleanly: {{message}}. You can still apply it and edit by hand, or try rephrasing.',

    explain: {
      title: 'Explain this expression',
      thinking: 'Asking the AI to explain this expression…',
      error: 'Failed to fetch explanation: {{message}}',
      timeout: 'The AI took too long to respond. Please try again.',
    },
  },

  aiBatch: {
    translateTitle: 'AI: Translate labels',
    dataDictionaryTitle: 'AI: Field descriptions',
    preparing: 'Preparing…',
    progress: '{{done}} of {{total}} AI requests done',
    stop: 'Stop',
    stopping: 'Stopping…',
    confirmStop: 'Stop the AI run? The results so far are kept.',
    keepRunning: 'Keep running',
    stoppedCancelled: 'Stopped after {{done}} of {{total}} AI requests. The results so far are kept.',
    stoppedError: 'Stopped after {{done}} of {{total}} AI requests ({{message}}). The results so far are kept.',
  },

  aiTranslation: {
    translateButton_one: 'Translate to {{count}} other language',
    translateButton_other: 'Translate to {{count}} other languages',
    translateButton: 'Translate to other languages',

    success_one: 'Translated to {{count}} language. Review and save.',
    success_other: 'Translated to {{count}} languages. Review and save.',
    success: 'Translated. Review and save.',

    failed: 'Translation failed: {{message}}',
    sourceChanged: 'The text changed while it was being translated, so the translation was not applied.',
  },
  aiActivityLog: {
    title: 'Activity log summary',
    summarizeButton: 'Summarize',
    thinking: 'Aggregating events and asking the AI to summarize…',
    error: 'Failed to fetch summary: {{message}}',
  },

  aiEngine: {
    unavailableTitle: 'Not available',
    unavailable: {
      policyForbids: "The survey AI policy doesn't allow this provider for this data.",
      notAvailable: 'The selected AI provider is not available right now.',
      missingOnThisBrowser: 'Your default provider is on another computer.',
      notSetUp: 'No AI provider is set up. Add one in your AI settings.',
      invalidAddress:
        'The address of your local AI server is not valid (no user name, password, ? or #). Fix it in your AI settings.',
    },
    localAddressInvalid: 'The address cannot contain a user name, a password, ? or #.',
    action: {
      retry: 'Retry',
      changePolicy: 'Change the survey AI policy',
      openSettings: 'Open the AI settings',
    },
    consent: {
      title: 'Use your local AI server?',
      destination: 'Requests for this survey will go to {{baseUrl}} ({{location}}).',
      destinationNoSurvey: 'Requests will go to {{baseUrl}} ({{location}}).',
      model: 'Model: {{modelId}}',
      continue: 'Continue',
      chooseOther: 'Choose another provider',
      sends: 'It will send {{what}}.',
      revokeHint: 'You allowed Arena to send requests to this server.',
      revoke: 'Revoke permission',
      revoked: 'Permission revoked. Arena will ask again before the next request.',
    },
  },

  aiAnalysis: {
    area: 'Analysis',
    empty:
      'Ask about the survey data: for example, "Average tree height by plot". I propose queries that you can open in the Explorer.',
    mapLayerCard: {
      title: 'Map layer {{label}}',
      titleLocation: 'Map location',
      search: 'Search: {{text}}',
      showOnMap: 'Show on map',
      missing: 'This layer is no longer available.',
      noPermission: 'You cannot open the map of this survey.',
    },
    queryCard: {
      title: 'Query {{queryId}}',
      columns: 'Columns',
      filter: 'Filter',
      openInExplorer: 'Open in Explorer',
      showAsChart: 'Show as chart',
      missing: 'This query is no longer available.',
    },
    recordDataNotice: {
      message: 'This conversation contains record data. Continue with a local AI server, or start a new conversation.',
      newConversation: 'New conversation',
    },
  },

  aiCleaning: {
    area: 'Cleaning',
    empty: 'Ask me about validation errors or suspicious values. I propose record edits; you review and apply them.',
    rowAction: {
      askAssistant: 'Ask the assistant',
      question: 'Why is this value invalid, and how can I fix it?',
      busy: 'The assistant is still answering. Wait for it to finish or stop it first.',
    },
    card: {
      empty: '(empty)',
      newErrors: 'New errors in this record: {{count}}',
      applySelected: 'Apply selected ({{count}})',
      retryFailed: 'Retry failed ({{count}})',
      applying: 'Applying… {{done}} of {{total}}',
      counts: 'Applied: {{applied}} · Conflicts: {{conflict}} · Failed: {{failed}}',
    },
    badge: {
      fixes: 'Fixes the error',
      stillInvalid: 'Still invalid',
      noErrors: 'No errors',
    },
    result: {
      applied: 'Applied',
      conflict: 'Not applied: the value changed since the proposal',
      failed: 'Failed: {{message}}',
      skipped: 'Skipped',
    },
  },
  aiPolicy: {
    dataClass: {
      schema: 'the survey design',
      data: 'record data',
    },
    // used inside appErrors:aiPolicyRefused ("… sending X to <hostingClass>")
    hostingClass: {
      onDevice: 'this device',
      orgHosted: 'the organisation server',
      cloud: 'the cloud',
      unknown: 'an unknown AI service',
    },
    level: {
      off: 'Off',
      onDevice: 'On this device',
      orgHosted: 'Organisation server',
      cloud: 'Cloud',
    },
    blocked: {
      schema: {
        off: "This survey's AI policy doesn't allow AI on the survey design.",
        onDevice: "This survey's AI policy keeps the survey design on this device.",
        orgHosted: "This survey's AI policy keeps the survey design on the organisation server.",
      },
      data: {
        off: "This survey's AI policy doesn't allow AI on record data.",
        onDevice: "This survey's AI policy keeps record data on this device.",
        orgHosted: "This survey's AI policy keeps record data on the organisation server.",
      },
    },
    blockedByInstance: {
      schema: "This Arena instance doesn't allow sending the survey design to this AI service.",
      data: "This Arena instance doesn't allow sending record data to this AI service.",
    },
    openPolicyTab: 'Open the AI policy',
  },

  aiDataLocation: {
    cloud: 'Cloud',
    cloudWithProvider: 'Cloud · {{provider}}',
    orgHosted: 'Organisation server',
    onDevice: 'On this device',
    onDeviceWithEngine: 'On this device · {{engine}}',
    orgHostedWithEngine: 'Organisation server · {{engine}}',
    ariaLabel: 'Data is processed by: {{location}}',
    modelTitle: '{{location}} ({{model}})',
  },
}
