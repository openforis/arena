export default {
  aggregateFunctionInvalid: `La función de agregación personalizada "{{name}}" no es válida: edítela para corregirla`,
  aiApiKeyMissing: 'La clave de API es obligatoria para el proveedor {{provider}}.',
  aiApiKeyUnreadable:
    'La clave de API guardada de este proveedor ya no se puede leer (cambió el secreto de cifrado del servidor). Edite el proveedor en su configuración de IA e introduzca la clave de nuevo.',
  aiApplyTimeout:
    'El servidor no respondió a tiempo. Puede que algunos cambios se hayan aplicado: recargue para comprobarlo.',
  aiAssistantContextFull:
    'El contexto del modelo se llenó antes de que el asistente pudiera responder. Inicie una conversación nueva, haga una pregunta más concreta o use un modelo con un contexto mayor.',
  aiAssistantNoAnswer:
    'El asistente terminó sin escribir una respuesta. Inténtelo de nuevo o haga una pregunta más concreta.',
  aiAssistantToolCallText:
    'El modelo escribió una llamada a una herramienta como texto en lugar de llamar a la herramienta. Inténtelo de nuevo o use un modelo más grande.',
  aiBaseUrlMissing: 'Se requiere una URL base para el proveedor compatible con OpenAI.',
  aiBaseUrlNotAllowed:
    'Esta URL base apunta a una dirección interna, a la que el servidor de Arena no llama. Para un modelo en su equipo, use el Servidor de IA local. Para un servidor de su organización, pida a su administrador que la añada a los servidores de modelos de la organización.',
  aiCallInvalid: 'La solicitud de IA no es válida ({{reason}}).',
  aiDailyBudgetExceeded:
    'Ha alcanzado el límite de hoy del proveedor de IA predeterminado de Arena. Se restablece a medianoche UTC. Puede seguir trabajando con su propio proveedor en la Configuración de IA.',
  aiDataDictionaryInvalid: 'La IA no devolvió descripciones de campos utilizables.',
  aiDataQueryDescriptionMissing: 'Describa en lenguaje natural los datos que desea ver.',
  aiDataQueryEmpty: 'Primero seleccione una entidad y algunos atributos (o dimensiones y medidas).',
  aiDataQueryInvalid: 'La IA no pudo generar una consulta válida para esta solicitud: {{errors}}',
  aiDataQueryNoEntities: 'Esta encuesta no tiene entidades que se puedan consultar.',
  aiDataQuerySummaryInvalid:
    'La IA no pudo sugerir un nombre y una descripción para esta consulta. Inténtelo de nuevo.',
  aiDescriptionsInvalid: 'Las descripciones de campos de la IA enviadas con la exportación no son válidas.',
  aiEncryptionMissing:
    'No se pueden guardar claves de API: el servidor no tiene un secreto de cifrado. Pida a su administrador que configure AI_USER_KEY_ENCRYPTION_SECRET.',
  aiExpressionDescriptionMissing: 'Describa en lenguaje sencillo la expresión que desea.',
  aiExpressionExpressionMissing: 'No se puede explicar una expresión vacía.',
  aiExpressionNodeDefMissing: 'No se puede generar una expresión sin un campo de destino.',
  aiExpressionNodeDefNotFound: 'No se pudo encontrar el campo de destino (uuid {{nodeDefUuid}}).',
  aiExpressionTypeInvalid: 'Tipo de expresión desconocido: {{expressionType}}.',
  aiFeatureDisabled: 'La función de IA "{{feature}}" está deshabilitada.',
  aiFeaturesDisabled: 'Las funciones de IA están deshabilitadas en este despliegue.',
  aiFeatureUnknown: 'Función de IA desconocida "{{feature}}".',
  aiIncludeAiDescriptionsRemoved: 'Esta página está desactualizada. Recárguela y vuelva a exportar.',
  aiInputTooLong: 'El campo de entrada de IA "{{field}}" supera el límite de {{limit}} caracteres.',
  aiLocalServerConsentCancelled: 'La solicitud se canceló.',
  aiLocalServerContextExceeded:
    'La solicitud es demasiado larga para el tamaño de contexto del modelo local. Cargue el modelo con un contexto mayor en LM Studio o acorte la solicitud.',
  aiLocalServerError: 'El servidor de IA local devolvió un error (HTTP {{status}}).',
  aiLocalServerModelMissing:
    'El modelo "{{modelId}}" no está disponible en el servidor de IA local. Cárguelo en LM Studio o elija otro modelo en su configuración de IA.',
  aiLocalServerUnreachable:
    'No se pudo conectar con el servidor de IA en {{baseUrl}}. ¿Está en marcha, con CORS activado? ¿Bloqueó el navegador el acceso a los dispositivos de la red local?',
  aiModelListFailed: 'No se pudieron listar los modelos del proveedor.',
  aiModelMissing: 'El identificador del modelo de IA es obligatorio.',
  aiNoEngineAvailable: 'No se puede usar ningún motor de IA para esta solicitud.',
  aiNotAuthorized: 'No tiene permiso para usar esta función de IA aquí.',
  aiNotConfigured:
    'La IA no está configurada. Configure un proveedor personal en la Configuración de IA o pida a su administrador que configure uno predeterminado.',
  aiPolicyAboveCeiling:
    '«$t(ai:policy.level.{{level}})» no está permitido para $t(ai:policy.dataClass.{{dataClass}}) en esta instancia de Arena (máximo: «$t(ai:policy.level.{{ceiling}})»).',
  aiPolicyDataAboveSchema:
    'Los datos de los registros no pueden ser más permisivos que el diseño de la encuesta (diseño: «$t(ai:policy.level.{{schema}})», datos: «$t(ai:policy.level.{{data}})»).',
  aiPolicyInvalid:
    'La política de IA no es válida: elija un nivel para el diseño de la encuesta y otro para los datos de los registros.',
  aiPolicyRefused:
    'La política de IA de esta encuesta no permite enviar $t(ai:policy.dataClass.{{dataClass}}) a $t(ai:policy.hostingClass.{{hostingClass}}).',
  aiPromptTooLarge: 'El prompt de IA es demasiado grande ({{size}} caracteres; límite {{limit}}).',
  aiProviderAuth:
    'El proveedor de IA rechazó las credenciales. Compruebe la clave API en Ajustes de IA o consulte a su administrador.',
  aiProviderChanged:
    'Este proveedor de IA se modificó o se eliminó mientras se comprobaba. Recargue los ajustes de IA e inténtelo de nuevo.',
  aiProviderChooseAnother: 'La solicitud no se envió. Elija otro proveedor de IA.',
  aiProviderFieldNames: { model: 'Modelo', baseUrl: 'URL base', apiKey: 'Clave de API' },
  aiProviderFieldTooLong:
    'Un valor del proveedor es demasiado largo: $t(appErrors:aiProviderFieldNames.{{field}}) admite como máximo {{max}} caracteres.',
  aiProviderInvalid: 'Proveedor de IA no compatible: {{provider}}.',
  aiProviderLimitReached: 'Puede guardar como máximo {{max}} proveedores de IA. Elimine uno para añadir otro.',
  aiProviderNotFound: 'Este proveedor de IA no existe o no es suyo. Elija otro proveedor.',
  aiProviderNotGateway:
    'Un proveedor guardado en este navegador se llama desde el navegador, nunca a través del servidor de Arena.',
  aiProviderRateLimited: 'El proveedor de IA está limitando las solicitudes. Inténtelo de nuevo en un momento.',
  aiProviderRejected: 'El proveedor de IA rechazó la solicitud (compruebe el nombre del modelo en Ajustes de IA).',
  aiProviderResponseTooLarge:
    'El proveedor de IA envió una respuesta demasiado grande y se interrumpió. Inténtelo de nuevo o elija otro proveedor.',
  aiProviderUnavailable: 'No se pudo contactar con el proveedor de IA. Inténtelo de nuevo más tarde.',
  aiRateLimited: 'Demasiadas solicitudes de IA. Espere un minuto y vuelva a intentarlo.',
  aiRequestTimeout: 'La IA tardó demasiado en responder. Inténtelo de nuevo.',
  aiSessionExpired: 'Su sesión ha caducado. Vuelva a iniciar sesión.',
  aiSurveyChanged:
    'La encuesta cambió mientras el asistente trabajaba. Vuelva a preguntar para usar la encuesta actual.',
  aiToolNotOffered:
    'La IA pidió una herramienta que no tenía permitido usar, por lo que se descartó su respuesta. Inténtelo de nuevo.',
  aiTranslationInvalid: 'La IA no devolvió una traducción utilizable. Inténtelo de nuevo.',
  aiTranslationItemsMissing: 'Nada que traducir.',
  aiTranslationSourceLangMissing: 'El idioma de origen es obligatorio para la traducción.',
  aiTranslationTargetLangsMissing: 'Se requiere al menos un idioma de destino para la traducción.',
  aiTranslationTooManyItems: 'Demasiados elementos en un solo lote ({{count}}); el límite es {{limit}}.',
  authProvider: {
    notFound: 'Proveedor de inicio de sesión no encontrado',
    readOnly: 'Este proveedor está definido en la configuración del servidor y no se puede modificar aquí',
    idAlreadyUsed: 'El identificador "{{id}}" ya lo usa otro proveedor',
    encryptionKeyMissing:
      'La clave de cifrado de los secretos de cliente (AUTH_PROVIDER_SECRET_ENCRYPTION_KEY) no está configurada',
    validation: 'Algunos campos no son válidos',
    iconInvalid: 'Icono no válido: use un archivo PNG o SVG de hasta 100 KB',
    identityNotFound: 'Cuenta vinculada no encontrada',
    lastSignInMethod:
      'Es el último método de inicio de sesión: establezca una contraseña o vincule otro proveedor primero',
    idInvalid: 'Identificador no válido: use letras minúsculas, dígitos y guiones (hasta 64 caracteres)',
    typeInvalid: 'Tipo de proveedor no válido',
    labelInvalid: 'La etiqueta del botón es obligatoria (hasta 64 caracteres)',
    issuerInvalid: 'URL del emisor no válida (se requiere https)',
    tenantInvalid: 'Inquilino no válido',
    clientIdRequired: 'El ID de cliente es obligatorio',
    scopesMissingOpenid: 'Los ámbitos deben incluir "openid"',
    emailDomainInvalid: 'Dominio de correo no válido',
    clientSecretRequired: 'El secreto de cliente es obligatorio',
  },
  cannotGetChild: "No se puede obtener el hijo '{{childName}}' del atributo {{name}}",
  cannotImportFilesExceedingQuota:
    'No se pueden importar archivos de registro: se excedería la cuota de almacenamiento de archivos',
  cannotInsertFileExceedingQuota:
    'No se puede insertar el archivo: se excedería la cuota de almacenamiento de archivos',
  cannotOverridePublishedTaxa: 'No se pueden sobrescribir taxones publicados',
  cantUpdateStep: 'No se puede actualizar el paso',
  categoryItemLabelsInvalid: 'Solicitud de etiquetas de categorías no válida ({{reason}}).',
  categoryItemLabelsTooLarge:
    'Esta categoría es demasiado grande para comprobar las etiquetas que faltan; inténtelo más tarde o use una categoría más pequeña.',
  chainCannotBeSaved: 'La cadena no es válida y no se puede guardar',
  csv: {
    duplicateHeaders: 'Encabezados duplicados encontrados: {{headers}}',
    emptyHeaderFound: 'Encabezado vacío encontrado en la columna {{columnPosition}}',
    emptyHeaders: 'Encabezados vacíos encontrados',
  },
  dataExport: {
    excelMaxCellsLimitExceeded:
      'Error al exportar datos (demasiados elementos). Intente exportar datos usando el formato CSV.',
    noRecordsMatchingSearchCriteria: 'No hay registros que coincidan con los criterios de búsqueda',
  },
  dataImport: {
    importFromMobileNotAllawed: 'No se permite la importación de datos desde Arena Mobile',
    invalidNodeInRecord:
      'Nodo inválido en el registro "{{recordUuid}}", nodo "{{nodeUuid}}" con la definición de nodo "{{nodeDefName}}" (uuid "{{nodeDefUuid}}"): {{details}}',
    noRecordsFound: 'No se encontraron registros en el archivo de importación o formato de archivo incorrecto',
    pendingImportFileNotFoundOrExpired:
      'No se puede encontrar el archivo subido anteriormente; puede haber expirado. Por favor, súbalo de nuevo.',
    recordMergeWithSameKeysNotAllowed:
      'No se puede importar el registro "{{recordKeyValues}}": ya existe otro registro con las mismas claves y la fusión de registros con las mismas claves no está permitida en esta encuesta',
    recordOfAnotherUserGroup:
      'No se puede actualizar el registro "{{recordKeyValues}}" porque pertenece a otro grupo de usuarios',
    recordOwnedByAnotherUser:
      'No se puede actualizar el registro "{{recordKeyValues}}" porque pertenece a otro usuario',
  },
  emailServiceNotConfigured: 'El servicio de correo electrónico no está configurado en el servidor',
  entryDataNotFound: 'Datos de entrada no encontrados: {{entryName}}',
  expression: {
    identifierNotFound: 'Identificador no encontrado',
    undefinedFunction: 'Función indefinida',
  },
  fileStorageTestNotAvailable:
    'Los archivos se guardan en la base de datos: no hay otro almacenamiento de archivos que probar',
  forbidden: 'No tiene permiso para hacer esto.',
  functionHasTooFewArguments: 'La función {{fnName}} requiere al menos {{minArity}} (obtenido {{numArgs}})',
  functionHasTooManyArguments: 'La función {{fnName}} solo acepta un máximo de {{maxArity}} (obtenido {{numArgs}})',
  generic: 'Error inesperado: {{text}}',
  geoWhispApiError: 'El servicio Whisp no está disponible temporalmente.',
  geoWhispSamplingPointDataCategoryMissing: 'No se encontró la categoría de datos de puntos de muestreo.',
  geoWhispSamplingPointDataLocationsMissing:
    'No se encontró ningún elemento de datos de puntos de muestreo con una ubicación válida.',
  importingDataIntoWrongCollectSurvey:
    'Importando datos en la encuesta Collect incorrecta. URI esperado: {{collectSurveyUri}}',
  invalidParams: 'Parámetros de solicitud no válidos.',
  invalidSyntax: 'La sintaxis de la expresión no es válida',
  invalidType: 'Tipo no válido {{type}}',
  jobCanceledOrErrorsFound: 'Trabajo cancelado o errores encontrados; transacción de reversión',
  jobOrphanedOnRestart: 'El trabajo se interrumpió por un reinicio del servidor. Vuelva a intentarlo.',
  jobOutputFileNotFoundOrExpired:
    'El archivo a descargar ya no se encuentra; puede haber caducado. Vuelva a ejecutar la exportación.',
  mapCustomLayers: {
    urlInvalid: 'La URL del servicio no es válida',
    urlNotAllowed: 'Solo se pueden usar direcciones http y https públicas',
    hostNotFound: 'Host no encontrado: {{host}}',
    redirectNotFollowed: 'El servicio redirige a {{location}}: use esa URL',
    responseTooLarge: 'La respuesta del servicio supera los {{limitMb}} MB',
    timeout: 'El servicio no respondió en {{seconds}} segundos',
    fetchFailed: 'El servicio respondió con el estado HTTP {{status}}',
    unreachable: 'No se puede acceder al servicio',
    notCapabilities: 'No se encontraron capabilities WMS o WMTS en esta URL',
    noLayers: 'El servicio no tiene ninguna capa que se pueda mostrar',
    invalidLayers: 'Las capas de mapa no son válidas',
    tooManyLayers: 'Se pueden añadir como máximo {{max}} capas de mapa personalizadas',
    busy: 'El servidor está ocupado cargando otros servicios: inténtelo de nuevo en un momento',
  },
  mobileAppVersionNotSupported:
    'Esta versión de Arena Mobile no es compatible con el servidor: actualícela a la versión {{minVersion}} o posterior',
  networkError: 'Error de comunicación con el servidor',
  nodeDefConversionNotAllowed: `'{{name}}' no se puede convertir en {{toType}}`,
  nodeDefTypeInvalid: 'Tipo de definición de nodo no válido: {{type}}',
  paramIsRequired: 'El parámetro {{param}} es obligatorio',
  paramMustBeInteger: 'El parámetro {{param}} debe ser un número entero',
  propUpdateNotAllowed: 'La propiedad "{{key}}" no se puede actualizar',
  record: {
    errorUpdating: 'Error al actualizar el registro',
    entityNotFound: 'Entidad "{{entityName}}" con claves "{{keyValues}}" no encontrada',
    updateSelfAndDependentsDefaultValues:
      'Error al actualizar el registro; error al evaluar la expresión en el nodo {{nodeDefName}}: {{details}}',
    lockTimeout: 'El registro está ocupado; inténtelo de nuevo en unos segundos.',
    nodeNotInRecord: 'El nodo no pertenece al registro {{recordUuid}}.',
    nodesBatchInvalid: 'Solicitud de edición por lotes no válida ({{reason}}).',
    nodesBatchBusy: 'Otra edición por lotes sigue en curso; inténtelo de nuevo en unos segundos.',
    nodesBatchInvalidValue: 'El nuevo valor de "{{attributeName}}" no es válido para este atributo.',
    nodesBatchWouldClearValues:
      'Esta edición borraría otros valores que dejan de ser aplicables; edite este valor en el formulario para confirmar.',
    nodesBatchUnexpected: 'No se pudo aplicar la edición por un error inesperado en el servidor.',
    nodesBatchRolledBack: 'La edición no se aplicó porque falló otra edición del mismo registro.',
  },
  recordPrintableExport: {
    missingEntityParams: 'La exportación de la página actual requiere entityDefUuid y entityNodeUuid',
    entityNotFound: 'Entidad no encontrada para la exportación especificada',
    missingServerUrl: 'Se requiere la URL pública del servidor al exportar con un código QR',
    qrTokenMismatch: 'No se pudo finalizar la exportación con código QR; inténtelo de nuevo',
  },
  sessionExpiredRefreshPage: 'La sesión podría haber caducado.\nIntente actualizar la página.',
  survey: {
    nodeDefNameNotFound: 'Definición de nodo no encontrada: {{name}}',
    dataMigrationInProgress: 'Esta encuesta se está actualizando; vuelva a intentarlo en breve.',
    fileNotFound: 'Archivo no encontrado',
    nodeDefRefLocked: '{{name}} no puede cambiar de categoría ni de taxonomía: ya está publicado.',
    languageCodeInvalid: 'El código de idioma no es válido: {{lang}}',
    cycleKeysInvalid: 'Los ciclos deben estar numerados de forma consecutiva, empezando por 1',
    srsCodeInvalid: 'El código del sistema de referencia espacial no es válido: {{code}}',
    itemImageFormatNotSupported: 'Formato de imagen no admitido: use JPEG, PNG o WebP',
    itemImageTooBig: 'Imagen demasiado grande ({{size}}): el tamaño máximo es {{maxSize}}',
    filesSpaceExceeded: 'No hay suficiente espacio disponible para los archivos de la encuesta',
  },
  surveyCompareFileTooLarge:
    'El archivo de la encuesta es demasiado grande (máx. {{maxSize}} MB): exporte la encuesta sin datos, los registros y sus archivos no son necesarios para comparar encuestas',
  taxonomyEdit: {
    vernacularLanguagePublishedInUse:
      'No se puede quitar el idioma {{lang}}: lo usan {{count}} nombre(s) vernáculo(s) publicado(s)',
    extraPropNameReserved:
      'El nombre de propiedad adicional "{{name}}" está reservado: es una columna del archivo de taxones (code, family, genus, scientific_name) o un código de idioma',
    vernacularLanguageInUse: 'No se puede quitar el idioma {{lang}}: lo usan {{count}} nombre(s) vernáculo(s)',
    invalidSortBy: 'Campo de ordenación no válido: {{sortBy}}',
    predefinedTaxonNotEditable: 'Los taxones predefinidos (Desconocido, No listado) no se pueden modificar ni eliminar',
    publishedTaxonNotDeletable: 'Un taxón publicado no se puede eliminar',
    taxonNotFound: 'Taxón no encontrado',
  },
  tooManyRequests: 'Demasiadas solicitudes. Espere unos minutos y vuelva a intentarlo.',
  unableToFindNode: 'No se puede encontrar el nodo con el nombre {{name}}',
  unableToFindParent: 'No se puede encontrar el padre de {{name}}',
  unableToFindSibling: 'No se puede encontrar el hermano con el nombre {{name}}',
  undefinedFunction: "Función indefinida '{{fnName}}' o tipos de parámetros incorrectos",
  unexpectedServerError: 'Se produjo un error inesperado en el servidor.',
  unsupportedFunctionType: 'Tipo de función no compatible: {{exprType}}',
  userCannotDeleteHasMessages:
    'Este usuario no se puede eliminar: es autor de {{count}} mensaje(s); elimínelos o reasígnelos primero',
  userCannotDeleteLastSystemAdmin: 'Este usuario no se puede eliminar: es el último administrador del sistema',
  userCannotDeleteOwnsSurveys:
    'Este usuario no se puede eliminar: es propietario de {{count}} encuesta(s); transfiera la propiedad primero',
  userCannotDeleteSelf: 'No puede eliminar su propia cuenta de usuario',
  userEmailInvalid:
    'El correo electrónico de invitación no se pudo entregar a {{email}}; compruebe que la dirección sea correcta',
  userHasPendingInvitation:
    "Ya hay una invitación pendiente para el usuario con el correo electrónico '{{email}}'; no se le puede invitar a esta encuesta hasta que sea aceptada",
  userHasRole: 'El usuario dado ya tiene un rol en esta encuesta',
  userHasRole_other: 'Los usuarios dados ya tienen un rol en esta encuesta',
  userInvalid: 'Usuario inválido',
  userInvitationLinkNotAvailable:
    'Solo un administrador del sistema puede copiar el enlace de invitación de este usuario, porque el usuario tiene roles o invitaciones fuera de esta encuesta',
  userIsAdmin: 'El usuario dado ya es un administrador del sistema',
  userNotAllowedToChangePref: 'Usuario no permitido para cambiar la preferencia',
  userNotAuthorized: 'El usuario {{userName}} no está autorizado',
  userNotFound: 'Usuario no encontrado: {{userUuid}}',
  userNotInvitedToSurvey: 'El usuario no tiene ninguna invitación pendiente a esta encuesta',
  userPrefsInvalid: 'Las preferencias del usuario no son válidas',
  usersBackupImport: {
    invalidFile: 'El archivo no es una copia de seguridad de usuarios de Arena válida',
  },
}
