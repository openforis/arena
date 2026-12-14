export default {
  aiExpression: {
    title: 'Generar expresión a partir de una descripción',
    hint: 'Describa en lenguaje sencillo lo que debe hacer la expresión. La IA la traducirá a la sintaxis de Arena. Presione Ctrl+Enter para generar.',
    placeholder: 'p. ej. la altura del árbol debe ser mayor que 0 y menor que 200',
    generate: 'Generar',
    generating: 'Generando…',
    use: 'Usar esta expresión',
    useAnyway: 'Usar de todos modos',
    tryAgain: 'Probar con otra descripción',
    parseError:
      'La expresión generada no se pudo analizar correctamente: {{message}}. Aun así puede aplicarla y editarla a mano, o intentar reformularla.',
    explain: {
      title: 'Explicar esta expresión',
      thinking: 'Pidiendo a la IA que explique esta expresión…',
      error: 'Error al obtener la explicación: {{message}}',
      timeout: 'La IA tardó demasiado en responder. Inténtelo de nuevo.',
    },
  },

  aiBatch: {
    translateTitle: 'IA: Traducir etiquetas',
    dataDictionaryTitle: 'IA: Descripciones de campos',
    preparing: 'Preparando…',
    progress: '{{done}} de {{total}} solicitudes a la IA completadas',
    stop: 'Detener',
    stopping: 'Deteniendo…',
    confirmStop: '¿Detener la ejecución de IA? Se conservan los resultados obtenidos hasta ahora.',
    keepRunning: 'Seguir ejecutando',
    stoppedCancelled:
      'Detenido tras {{done}} de {{total}} solicitudes a la IA. Se conservan los resultados obtenidos hasta ahora.',
    stoppedError:
      'Detenido tras {{done}} de {{total}} solicitudes a la IA ({{message}}). Se conservan los resultados obtenidos hasta ahora.',
  },

  aiTranslation: {
    translateButton_one: 'Traducir a {{count}} otro idioma',
    translateButton_other: 'Traducir a {{count}} otros idiomas',
    translateButton: 'Traducir a otros idiomas',
    success_one: 'Traducido a {{count}} idioma. Revise y guarde.',
    success_other: 'Traducido a {{count}} idiomas. Revise y guarde.',
    success: 'Traducido. Revise y guarde.',
    failed: 'La traducción falló: {{message}}',
    sourceChanged: 'El texto cambió mientras se traducía, por lo que la traducción no se aplicó.',
  },
  aiActivityLog: {
    title: 'Resumen del registro de actividad',
    summarizeButton: 'Resumir',
    thinking: 'Agregando eventos y pidiendo a la IA que los resuma…',
    error: 'Error al obtener el resumen: {{message}}',
  },

  aiEngine: {
    unavailableTitle: 'No disponible',
    unavailable: {
      policyForbids: 'La política de IA de la encuesta no permite este proveedor para estos datos.',
      notAvailable: 'El proveedor de IA elegido no está disponible ahora.',
      missingOnThisBrowser: 'Su proveedor predeterminado está en otro equipo.',
      notSetUp: 'No hay ningún proveedor de IA configurado. Añada uno en la configuración de IA.',
      invalidAddress:
        'La dirección de su servidor de IA local no es válida (sin usuario, contraseña, ? ni #). Corríjala en sus ajustes de IA.',
    },
    localAddressInvalid: 'La dirección no puede contener usuario, contraseña, ? ni #.',
    action: {
      retry: 'Reintentar',
      changePolicy: 'Cambiar la política de IA de la encuesta',
      openSettings: 'Abrir la configuración de IA',
    },
    consent: {
      title: '¿Usar su servidor de IA local?',
      destination: 'Las solicitudes de esta encuesta irán a {{baseUrl}} ({{location}}).',
      destinationNoSurvey: 'Las solicitudes irán a {{baseUrl}} ({{location}}).',
      model: 'Modelo: {{modelId}}',
      continue: 'Continuar',
      chooseOther: 'Elegir otro proveedor',
      sends: 'Esto enviará {{what}}.',
      revokeHint: 'Usted permitió que Arena envíe solicitudes a este servidor.',
      revoke: 'Revocar permiso',
      revoked: 'Permiso revocado. Arena preguntará de nuevo antes de la siguiente solicitud.',
    },
  },

  aiAnalysis: {
    area: 'Análisis',
    empty:
      'Pregunte sobre los datos de la encuesta: por ejemplo, "Altura media de los árboles por parcela". Propongo consultas que puede abrir en el Explorador.',
    mapLayerCard: {
      title: 'Capa del mapa {{label}}',
      titleLocation: 'Ubicación en el mapa',
      search: 'Buscar: {{text}}',
      showOnMap: 'Mostrar en el mapa',
      missing: 'Esta capa ya no está disponible.',
      noPermission: 'No puede abrir el mapa de esta encuesta.',
    },
    queryCard: {
      title: 'Consulta {{queryId}}',
      columns: 'Columnas',
      filter: 'Filtro',
      openInExplorer: 'Abrir en el Explorador',
      showAsChart: 'Mostrar como gráfico',
      missing: 'Esta consulta ya no está disponible.',
    },
    recordDataNotice: {
      message:
        'Esta conversación contiene datos de registros. Continúe con un servidor de IA local o inicie una nueva conversación.',
      newConversation: 'Nueva conversación',
    },
  },

  aiCleaning: {
    area: 'Depuración',
    empty:
      'Pregúnteme por errores de validación o valores sospechosos. Propongo ediciones de registros; usted las revisa y las aplica.',
    rowAction: {
      askAssistant: 'Preguntar al asistente',
      question: '¿Por qué este valor no es válido y cómo puedo corregirlo?',
      busy: 'El asistente sigue respondiendo. Espera a que termine o deténlo primero.',
    },
    card: {
      empty: '(vacío)',
      newErrors: 'Nuevos errores en este registro: {{count}}',
      applySelected: 'Aplicar seleccionados ({{count}})',
      retryFailed: 'Reintentar fallidos ({{count}})',
      applying: 'Aplicando… {{done}} de {{total}}',
      counts: 'Aplicados: {{applied}} · Conflictos: {{conflict}} · Fallidos: {{failed}}',
    },
    badge: {
      fixes: 'Corrige el error',
      stillInvalid: 'Sigue sin ser válido',
      noErrors: 'Sin errores',
    },
    result: {
      applied: 'Aplicado',
      conflict: 'No aplicado: el valor cambió desde la propuesta',
      failed: 'Falló: {{message}}',
      skipped: 'Omitido',
    },
  },
  aiPolicy: {
    dataClass: {
      schema: 'el diseño de la encuesta',
      data: 'los datos de los registros',
    },
    hostingClass: {
      onDevice: 'este dispositivo',
      orgHosted: 'un servidor de la organización',
      cloud: 'la nube',
      unknown: 'un servicio de IA desconocido',
    },
    level: {
      off: 'Desactivado',
      onDevice: 'En este dispositivo',
      orgHosted: 'Servidor de la organización',
      cloud: 'Nube',
    },
    blocked: {
      schema: {
        off: 'La política de IA de esta encuesta no permite usar IA con el diseño de la encuesta.',
        onDevice: 'La política de IA de esta encuesta mantiene el diseño de la encuesta en este dispositivo.',
        orgHosted:
          'La política de IA de esta encuesta mantiene el diseño de la encuesta en el servidor de la organización.',
      },
      data: {
        off: 'La política de IA de esta encuesta no permite usar IA con los datos de los registros.',
        onDevice: 'La política de IA de esta encuesta mantiene los datos de los registros en este dispositivo.',
        orgHosted:
          'La política de IA de esta encuesta mantiene los datos de los registros en el servidor de la organización.',
      },
    },
    blockedByInstance: {
      schema: 'Esta instancia de Arena no permite enviar el diseño de la encuesta a este servicio de IA.',
      data: 'Esta instancia de Arena no permite enviar los datos de los registros a este servicio de IA.',
    },
    openPolicyTab: 'Abrir la política de IA',
  },

  aiDataLocation: {
    cloud: 'Nube',
    cloudWithProvider: 'Nube · {{provider}}',
    orgHosted: 'Servidor de la organización',
    onDevice: 'En este dispositivo',
    onDeviceWithEngine: 'En este dispositivo · {{engine}}',
    orgHostedWithEngine: 'Servidor de la organización · {{engine}}',
    ariaLabel: 'Los datos se procesan en: {{location}}',
    modelTitle: '{{location}} ({{model}})',
  },
}
