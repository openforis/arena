export default {
  // Common
  invalidEmail: 'Invalid email',
  invalidField: '"{{field}}" is invalid',
  invalidNumber: 'Invalid number',
  invalidDate: 'Invalid date',
  minLengthNotRespected: 'Minimum length of {{minLength}} characters not respected',
  nameDuplicate: 'Name is duplicate',
  nameCannotBeKeyword: `Name "{{value}}" cannot be used: it's a reserved word`,
  nameInvalid:
    'Name "{{name}}" is invalid: it must be maximum 40 characters long and contain only lowercase letters, numbers and only "-" and "_" symbols, starting with a letter',
  nameRequired: 'Name is required',
  requiredField: '{{field}} is required',
  rowsDuplicate: 'row: {{row}} duplicate row: {{duplicateRow}}',

  aggregateFunction: {
    expressionFunctionNotAllowed: `Function "{{name}}" is not allowed`,
    expressionInvalid: `"{{text}}" is not allowed in the expression`,
    expressionRequired: 'Expression required',
    expressionUnbalancedParentheses: 'Unbalanced parentheses',
    expressionUnknownColumn: `"{{name}}" is not a column of the entity`,
    expressionUnterminatedQuote: 'Unterminated quoted text',
  },

  analysis: {
    labelDefaultLangRequired: 'Label in survey default language is required',
    analysisNodeDefsRequired: 'At least one calculated attribute is required',
    nameDuplicate: 'A processing chain with the same name already exists: {{name}}',
  },

  categoryEdit: {
    childrenEmpty: '$t(common.childrenEmpty)',
    childrenInvalid: 'At least one invalid child',
    codeCannotBeKeyword: `Code "{{value}}" cannot be used: it's a reserved word`,
    codeDuplicate: 'Code is duplicate',
    codeRequired: 'Code is required',
    itemExtraPropDataTypeRequired: 'Data type required for $t(extraProp.label) "{{key}}"',
    itemExtraPropNameInvalid: 'Invalid name for $t(extraProp.label) "{{key}}"',
    itemExtraPropInvalidNumber: 'Invalid number for $t(extraProp.label) "{{key}}"',
    itemExtraPropInvalidGeometryPoint: 'Invalid geometry point for $t(extraProp.label) "{{key}}"',
    itemsInvalid: 'At least one invalid item',
    itemsEmpty: 'Define at least one item',
    levelDuplicate: 'Level name is duplicate',
    levelsInvalid: 'At least one invalid level',
    nameNotSpecified: 'Category name not specified',
  },

  category: {
    samplingPointDataCategoryAlreadyExists:
      'A Sampling Point Data category already exists in this survey; there can be only one.',
  },

  categoryImport: {
    cannotDeleteItemsOfPublishedCategory:
      'Cannot delete published category items. Items missing in imported file: {{deletedItemCodes}}',
    cannotDeleteLevelsOfPublishedCategory:
      'Cannot delete levels of published category. Levels missing in imported file: {{deletedLevelNames}}',
    codeColumnMissing: 'There should be at least one "code" column',
    codeRequired: '{{columnName}}: a code is required',
    codeDuplicate: '{{columnName}}: duplicate code "{{code}}"',
    columnMissing: 'Missing column: {{columnNameMissing}}',
    emptyHeaderFound: 'The file contains an empty header',
    emptyFile: '$t(validationErrors:dataImport.emptyFile)',
    invalidImportFile:
      'ZIP file must contain only .csv or .xlsx files (one for each category), without any directories',
    invalidParentItemOrder: 'Item with codes {{parentItemCodes}} must come before its children',
    nameDuplicate: 'A category with the same name already exists: {{name}}',
    srsNotDefined: 'SRS with code {{srs}} not defined in survey',
    uuidDuplicate:
      'This category has already been cloned into this survey (currently named "{{name}}"). It cannot be cloned again.',
  },

  dataImport: {
    emptyFile: 'The file you are trying to import is empty',
    emptyFileName: 'Empty file name in column {{headers}}',
    invalidHeaders: 'Invalid columns: {{invalidHeaders}}',
    invalidBoolean: 'Invalid boolean value in column {{headers}}: {{value}}',
    invalidCode: `Invalid code for attribute '{{attributeName}}': {{code}}`,
    invalidCoordinate: 'Invalid coordinate in column {{headers}}: {{value}}',
    invalidDate:
      'Invalid date in column {{headers}}: {{value}}. Dates should be formatted as YYYY-MM-DD or DD/MM/YYYY. E.g. 2023-01-15 or 15/01/2023',
    invalidNumber: 'Invalid number in column {{headers}}: {{value}}',
    invalidTaxonCode: 'Invalid code in column {{headers}}: {{value}}',
    invalidTime:
      'Invalid time in column {{headers}}: {{value}}. Time should be formatted as HH:mm or HH:mm:ss. E.g. 09:45, 16:30 or 09:45:30',
    missingRequiredHeaders: 'Missing required columns: {{missingRequiredHeaders}}',
    errorUpdatingValues: 'Error updating values: {{details}}',
    multipleRecordsMatchingKeys: 'Multiple records found matching keys "{{keyValues}}"',
    recordAlreadyExisting: 'Record with keys "{{keyValues}}" already existing',
    recordInAnalysisStepCannotBeUpdated: 'Record with keys "{{keyValues}}" is in Analysis step and cannot be updated',
    recordKeyMissingOrInvalid: 'Missing or invalid value for key attribute "{{keyName}}"',
    recordNotEditable: 'Record with keys "{{keyValues}}" cannot be updated: you are not allowed to edit it',
    recordNotFound: 'Record with keys "{{keyValues}}" not found',
  },

  expressions: {
    cannotGetChildOfAttribute: 'cannot get child node {{childName}} of attribute {{parentName}}',
    cannotUseCurrentNode: 'cannot use current node {{name}} in this expression',
    circularDependencyError: 'cannot reference node {{name}} because it references the current node',
    expressionInvalid: 'Invalid expression: {{details}}',
    unableToFindNode: 'unable to find node: {{name}}',
    unableToFindNodeChild: 'unable to find child node: {{name}}',
    unableToFindNodeParent: 'unable to find parent node: {{name}}',
    unableToFindNodeSibling: 'unable to find sibling node: {{name}}',
  },

  extraPropEdit: {
    nameInvalid: 'Invalid name',
    nameRequired: 'Name required',
    dataTypeRequired: 'Data type required',
    valueRequired: 'Value required',
  },

  message: {
    bodyRequired: 'Body is required',
    subjectRequired: 'Subject is required',
    notificationTypeRequired: 'Notification type is required',
    targetsRequired: 'At least one target is required',
  },

  nodeValueParser: {
    attributeNotEditable: '"{{attributeName}}" cannot be edited (read-only or calculated).',
    unsupportedType: '"{{attributeName}}": values of type {{type}} cannot be set here.',
  },
  nodeDefEdit: {
    analysisParentEntityRequired: 'Entity is required',
    applyIfDuplicate: '"$t(nodeDefEdit:expressionsProp.applyIf)" condition is duplicate',
    applyIfInvalid: 'Invalid "$t(nodeDefEdit:advancedProps.relevantIf)" condition',
    columnWidthCannotBeGreaterThan: 'Column width cannot be greater than {{max}}',
    columnWidthCannotBeLessThan: 'Column width cannot be less than {{min}}',
    countMaxMustBePositiveNumber: 'Max Count must be a positive integer',
    countMinMustBePositiveNumber: 'Min Count must be a positive integer',
    categoryRequired: 'Category is required',
    childrenEmpty: '$t(common.childrenEmpty)',
    defaultValuesInvalid: 'Invalid "Default Values"',
    defaultValuesNotSpecified: 'Default value not specified',
    entitySourceRequired: 'Entity Source required',
    expressionApplyIfOnlyLastOneCanBeEmpty:
      'Only last expression can have empty "$t(nodeDefEdit:expressionsProp.applyIf)" condition',
    expressionDuplicate: 'Expression duplicate',
    expressionRequired: 'Expression required',
    formulaInvalid: 'Formula is invalid',
    keysEmpty: 'Define at least one key attribute',

    keysExceedingMax: 'Exceeding maximum number of key attributes',
    mapMarkerColorInvalid: 'Map marker color must be a color code like #ff0000',
    maxFileSizeInvalid: 'Max file size must be greater than 0 and less than {{max}}',
    nameInvalid:
      'Name is invalid (it must contain only lowercase letters, numbers and underscores, starting with a letter)',
    taxonomyRequired: 'Taxonomy is required',
    validationsInvalid: 'Invalid "Validations"',
    countMaxInvalid: 'Invalid "Max count"',
    countMinInvalid: 'Invalid "Min count"',
    readOnlyCannotHaveEditableIf: 'Read-only node cannot have "Editable if" condition',
    requiredIfInvalid: 'Invalid "Required if" condition',
    requiredIfNotAllowed: '"Required if" condition allowed only for single, non-key attributes not always required',
    qualifierCannotHaveApplicableExpression:
      'Qualifier attribute cannot have "$t(nodeDefEdit:advancedProps.relevantIf)" condition',
    qualifierCannotHaveEditabilityRule: 'Qualifier attribute cannot have editability rules defined',
    qualifierCannotHaveDefaultValues: 'Qualifier attribute cannot have default values',
    qualifierCannotHaveValidations: 'Qualifier attribute cannot have validation rules defined',
    nameCannotBeRootKeyReservedWord:
      'Name "{{value}}" cannot be used for a key or qualifier attribute of the root entity: it\'s a reserved word',
  },

  record: {
    keyDuplicate: 'Duplicate record key',
    entityKeyDuplicate: 'Duplicate key',
    entityKeyValueNotSpecified: 'Key value for "{{keyDefName}}" not specified',
    missingAncestorForEntity: 'Cannot find "{{ancestorName}}" with these keys: {{keyValues}}',
    oneOrMoreInvalidValues: 'One or more values are invalid',
    uniqueAttributeDuplicate: 'Duplicate value',
    valueInvalid: 'Invalid value',
    valueRequired: 'Required value',
  },

  recordClone: {
    differentKeyAttributes: 'Key attributes are different in Cycle {{cycleFrom}} and Cycle {{cycleTo}}',
  },

  surveyInfoEdit: {
    langRequired: 'Language is required',
    langInvalid: 'Language code is not valid: {{lang}}',
    srsInvalid: 'Spatial reference system code is not valid: {{code}}',
    srsRequired: 'Spatial Reference System is required',
    cycleRequired: 'Cycle is required',
    cyclesRequired: 'At least one cycle must be defined',
    cyclesExceedingMax: 'A survey can have at most 10 cycles',
    cycleKeysInvalid: 'Cycles must be numbered consecutively, starting from 1',
    cycleDateStartBeforeDateEnd: 'Cycle start date must be before its end date',
    cycleDateStartAfterPrevDateEnd: 'Cycle start date must be after previous cycle end date',
    cycleDateStartInvalid: 'Cycle start date is invalid',
    cycleDateStartMandatory: 'Cycle start date is mandatory',
    cycleDateEndInvalid: 'Cycle end date is invalid',
    cycleDateEndMandatoryExceptForLastCycle: 'Cycle end date is mandatory for all but the last cycle',
    fieldManualLinksInvalid: 'Field manual link is invalid',
    areaOfInterestInvalid: 'Area of interest must be a polygon in GeoJSON format with WGS84 coordinates',
  },

  surveyAreaOfInterest: {
    fileRequired: 'File is required',
    nameDuplicate: 'Another area of interest with the same name already exists',
    nameRequired: 'Name is required',
  },

  surveyPreloadedMapLayer: {
    fileRequired: 'File is required',
    fileNameDuplicate: 'Another file with the same name already exists',
    labelsRequired: 'At least one label is required',
  },

  surveyDocImage: {
    documentPlaceRequired: 'Document place is required',
    fileRequired: 'File is required',
    fileNameDuplicate: 'Another file with the same name already exists',
    labelsRequired: 'At least one label is required',
  },

  surveyLabelsImport: {
    invalidHeaders: 'Invalid columns: {{invalidHeaders}}',
    cannotFindNodeDef: "Cannot find attribute or entity definition with name '{{name}}'",
  },

  taxonomyEdit: {
    codeInUse: 'Code {{value}} is already used by another taxon',
    codeReserved: 'Code {{value}} is reserved for the predefined taxa',
    scientificNameInUse: 'Scientific name {{value}} is already used by another taxon',
    vernacularNamePublishedDeleted: 'Published vernacular names cannot be deleted',
    codeChangedAfterPublishing: `Published code has changed: '{{oldCode}}' => '{{newCode}}'`,
    codeDuplicate: 'Duplicate code {{value}}; $t(validationErrors:rowsDuplicate)',
    codeRequired: 'Code is required',
    familyRequired: 'Family is required',
    genusRequired: 'Genus is required',
    scientificNameDuplicate: 'Duplicate scientific name {{value}}; $t(validationErrors:rowsDuplicate)',
    scientificNameRequired: 'Scientific name is required',
    taxaEmpty: 'Empty taxa',
    vernacularNamesDuplicate: `Duplicate vernacular name '{{name}}' for language '{{lang}}'`,
  },

  taxonomyImport: {
    nameDuplicate: 'A taxonomy with the same name already exists: {{name}}',
    uuidDuplicate:
      'This taxonomy has already been cloned into this survey (currently named "{{name}}"). It cannot be cloned again.',
  },

  itemImagesImport: {
    fileNotFound: 'Image file not found in the ZIP file: {{fileName}}',
    fileTooBig: 'Image {{fileName}} too big ({{size}}): the maximum size is {{maxSize}}',
    filesSpaceExceeded: 'Not enough space available for the survey files (image {{fileName}})',
    formatNotSupported: 'Image format not supported ({{fileName}}): use JPEG, PNG or WebP',
    invalidPictureType: 'Invalid picture type "{{pictureType}}" for image {{fileName}}',
    tableFileNotFound: 'No CSV or Excel file found in the root folder of the ZIP file',
    tooManyImages: 'Too many images: maximum {{maxCount}} allowed',
  },

  taxonomyImportJob: {
    duplicateExtraPropsColumns: 'Duplicate Extra Info columns: {{duplicateColumns}}',
    invalidExtraPropColumn: 'Invalid Extra Info column name "{{columnName}}": it cannot be a reserved word',
    missingRequiredColumns: 'Missing required column(s): {{columns}}',
    reservedScientificName:
      'Scientific name "{{scientificName}}" is reserved and cannot be used; it will be inserted automatically into the taxonomy.',
  },

  user: {
    emailDuplicate: 'User with same email already exists',
    emailRequired: 'Email is required',
    emailInvalid: 'Email is invalid',
    emailNotFound: 'Email not found',
    invalidReCaptcha: '$t(validationErrors:userAccessRequest.invalidReCaptcha)',
    groupRequired: 'Group is required',
    nameRequired: 'Name is required',
    titleRequired: 'Title is required',
    passwordRequired: 'Password is required',
    passwordInvalid: 'Password should not contain white spaces',
    passwordUnsafe:
      'Password should be at least 8 characters long and contain lowercase characters, uppercase characters and numbers',
    passwordsDoNotMatch: `Passwords don't match`,

    userNotFound: 'User not found. Make sure email and password are correct',
    passwordChangeRequired: 'Password change required',
    passwordResetNotAllowedWithPendingInvitation: `Password reset not allowed: user has been invited to a survey but the invitation hasn't been accepted yet`,
    twoFactorTokenRequired: 'Verification code is required',
  },

  userAccessRequest: {
    countryRequired: 'Country is required',
    emailRequired: '$t(validationErrors:user.emailRequired)',
    emailInvalid: '$t(validationErrors:user.emailInvalid)',
    firstNameRequired: 'First name is required',
    institutionRequired: 'Institution is required',
    lastNameRequired: 'Last name is required',
    purposeRequired: 'Purpose is required',
    surveyNameRequired: 'Survey name is required',
    invalidRequest: 'Invalid user access request',
    userAlreadyExisting: 'User with email {{email}} already existing',
    requestAlreadySent: `Access request for user with email {{email}} already sent`,
    emailNotReachable:
      'The confirmation email could not be delivered to {{email}}; please check that the address is correct',
    invalidReCaptcha: 'Invalid ReCaptcha',
    surveyNameAlreadyUsed: 'A survey named {{surveyName}} already exists: please propose another survey name',
    registrationNotAvailable: 'The registration is not available at the moment; please try again later',
  },

  userAccessRequestAccept: {
    accessRequestAlreadyProcessed: 'User access request already processed',
    accessRequestNotFound: 'User access request not found',
    emailRequired: '$t(validationErrors:user.emailRequired)',
    emailInvalid: '$t(validationErrors:user.emailInvalid)',
    roleRequired: 'Role is required',
    surveyNameRequired: 'Survey name is required',
  },

  userGroupEdit: {
    nameDuplicate: 'A group with the same name already exists: {{name}}',
    qualifiersInvalid: 'One or more qualifiers have an invalid or duplicate key',
    qualifierNameDuplicate: 'A qualifier with the same name already exists in this group: {{name}}',
    qualifierNameInvalid: 'Invalid qualifier name',
    qualifierNameRequired: 'Qualifier name is required',
  },

  userPasswordChange: {
    oldPasswordRequired: 'Old password is required',
    oldPasswordWrong: 'Old password is wrong',
    newPasswordRequired: 'New password is required',
    confirmPasswordRequired: 'Confirm password is required',
    confirmedPasswordNotMatching: 'New password and confirm password do not match',
  },

  userInvite: {
    messageContainsLinks: 'Invitation message cannot contain links',
    messageTooLong: 'Invitation message is too long (maximum {{maxLength}} characters)',
  },

  user2FADevice: {
    nameDuplicate: 'Device with same name already exists',
    nameRequired: 'Device name is required',
  },
}
