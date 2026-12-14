export default {
  chainView: {
    baseUnit: {
      confirmDelete:
        'Al eliminar la unidad base, se desmarcarán todas las selecciones de "variable basada en área". ¿Continuar?',
    },
    downloadSummaryJSON: 'Descargar resumen (JSON)',
    mauFile: {
      upload: 'Subir MAU.zip',
      download: 'Descargar MAU.zip',
      delete: 'Eliminar MAU.zip',
      confirmCycleAssociation: 'El archivo MAU.zip se asociará al ciclo actual ({{cycle}}). ¿Desea continuar?',
      confirmReplace: 'Ya se ha subido un archivo MAU.zip para esta cadena. ¿Desea reemplazarlo?',
      confirmDelete: '¿Eliminar el archivo MAU.zip subido para esta cadena?',
      uploadComplete: 'Archivo MAU.zip subido correctamente',
      deleteComplete: 'Archivo MAU.zip eliminado',
      invalidFileExtension: 'Seleccione un archivo .zip',
    },
    phase1Category: 'Categoría de primera fase',
    phase1CategoryInfo: 'Seleccione la categoría que contiene las muestras de la primera fase.',
    phase2JoinEntity: {
      label: 'Entidad de unión (2ª fase)',
      info: 'Entidad utilizada para unir la unidad base con la categoría de 1ª fase: la propia entidad de la unidad base, o una de sus entidades superiores.',
    },
    phase2AsSamplingPointData: {
      label: 'Unir usando el enlace de Sampling Point Data',
      info: 'La(s) clave(s) de la entidad de 2ª fase se leen de la tabla de Sampling Point Data, que es la misma tabla utilizada para la 1ª fase.',
    },
    phase1JoinAttribute: {
      label: 'Atributo de unión (1ª fase)',
      info: 'Seleccione la columna de la tabla $t(analysis:chainView.phase1Category) (una propiedad adicional, o "code") utilizada para unirla con la entidad de unión de la 2ª fase.',
    },
    phase2JoinAttribute: {
      label: 'Atributo de unión (2ª fase)',
      info: 'Seleccione el atributo (de la entidad de 2ª fase) para unir con la tabla de 1ª fase; su valor se compara con el atributo de unión de la 1ª fase anterior.',
    },
    formLabel: 'Etiqueta de cadena de procesamiento',
    formName: 'Nombre de la cadena de procesamiento',
    nameDuplicateNotSaved:
      'El nombre "{{name}}" ya lo usa otra cadena de procesamiento, por lo que no se ha guardado: cámbielo antes de salir del editor.',
    createChain: {
      dialogTitle: 'Nueva cadena de procesamiento',
    },
    basic: 'Básico',
    records: 'Registros',
    recordsInStepCount: '{{step}}: {{recordsCount}}',
    submitOnlyAnalysisStepDataIntoR: 'Enviar solo datos de pasos de análisis a RStudio',
    submitOnlySelectedRecordsIntoR: 'Enviar solo registros seleccionados a RStudio',
    includeEntitiesWithoutData: 'Incluir entidades sin datos',
    cannotStartRStudio: {
      common: 'No se puede iniciar RStudio',
      noRecords: '$t(analysis:chainView.cannotStartRStudio.common): no hay registros para enviar',
      surveyNotPublished: '$t(analysis:chainView.cannotStartRStudio.common): primero publique la encuesta',
    },
    nonResponseBiasCorrection: 'Corrección de sesgo por no respuesta',
    nonResponseBiasCorrectionInfo:
      "Para implementar el método de ajuste por clases de ponderación, agregue 'design_psu' y 'design_ssu' a la tabla de categorías del estrato como propiedades numéricas adicionales.",
    pValue: 'Valor P',
    resultsBackFromRStudio: 'Resultados leídos de RStudio',
    resultsBackFromRStudioInfo:
      'Habilite esta opción si los atributos de resultado calculados en RStudio deben importarse de vuelta al servidor de Arena. Este proceso puede ser lento.',
    samplingDesign: 'Diseño de muestreo',
    samplingDesignDetails: 'Detalles del diseño de muestreo',
    samplingStrategyLabel: 'Estrategia de muestreo',
    samplingStrategy: {
      simpleRandom: 'Muestreo aleatorio simple',
      systematic: 'Muestreo sistemático',
      stratifiedRandom: 'Muestreo aleatorio estratificado',
      stratifiedSystematic: 'Muestreo sistemático estratificado',
      twoPhase: 'Muestreo de dos fases',
    },
    statisticalAnalysis: {
      header: 'Análisis estadístico',
      entityToReport: 'Entidad a informar',
      entityWithoutData: 'La entidad {{name}} no tiene datos',
      filter: 'Filtro (script R)',
      reportingMethod: 'Método de informe',
      reportingMethods: {
        dimensionsCombined: 'Combinación de dimensiones',
        dimensionsSeparate: 'Dimensiones por separado',
      },
      reportingArea: 'Área total de informe (ha) (Opcional)',
      reportingAreaInfo: `Con muestreo estratificado, proporcione las áreas de los estratos en la tabla de categorías del atributo de estrato (nombre de la columna 'area')`,
    },
    stratumAttribute: 'Atributo de estrato',
    stratumAttributeInfo: 'Seleccione la variable utilizada para estratificar la muestra.',
    stratumAttribute2ndPhaseInfo:
      'Seleccione la variable utilizada para subestratificar la muestra de la primera fase antes de extraer la submuestra final y detallada. Solo se muestran los atributos cuyo nombre también aparece como columna de la categoría de la 1ª fase.',
    postStratificationAttribute: 'Atributo de postestratificación',
    areaWeightingMethod: 'Método de ponderación de área',
    clusteringEntity: 'Entidad de agrupación',
    clusteringEntityInfo:
      'La entidad que define las unidades primarias de muestreo. Nota: se utiliza exclusivamente para el análisis de conglomerados dentro del marco del paquete R survey.',
    clusteringOnlyVariances: 'Agrupación solo para varianzas',
    errorNoLabel: 'La cadena debe tener una etiqueta válida',
    dateExecuted: 'Fecha de ejecución',
    deleteChain: 'Eliminar cadena',
    deleteConfirm: '¿Eliminar esta cadena de procesamiento?\n\n$t(common.cantUndoWarning)',
    deleteComplete: 'Cadena de procesamiento eliminada',
    cloneFromAnotherSurvey: 'Clonar desde otro estudio',
    cloneFromAnotherSurveyDialog: {
      title: 'Clonar cadena desde otro estudio',
      sourceSurvey: 'Estudio de origen',
      sourceChain: 'Cadena de origen',
      entityCheck: 'Compatibilidad de entidades',
      entityMissing: 'falta en el estudio destino',
      skipMissingEntities: 'Omitir atributos de análisis de entidades que faltan en el estudio destino',
      noAnalysisAttributes: 'Esta cadena no tiene atributos de análisis',
      cloneComplete: 'Cadena clonada correctamente',
      missingEntities: 'No se puede clonar: las siguientes entidades no existen en el estudio destino: {{entities}}',
    },
    cannotSelectNodeDefNotBelongingToCycles:
      'La definición de nodo "{{label}}" no se puede seleccionar porque no pertenece a todos los ciclos de la cadena de procesamiento',
    cannotSelectCycle:
      'Este ciclo no se puede seleccionar porque algunas definiciones de nodo no pertenecen a este ciclo',
    copyRStudioCode:
      '#### Está a punto de abrir un servidor RStudio #### \n\n##### Haga clic en el botón OK y estos comandos se copiarán en su portapapeles. ##### \n\n###### Se abrirá RStudio Server; una vez que la consola de RStudio esté activa, pegue y ejecute las siguientes líneas para importar el código de la cadena: ###### \n\n{{rStudioCode}}\n',
    copyRStudioCodeLocal:
      "#### Cadena de procesamiento a RStudio #### \n\n###### Haga clic en el botón OK y estos comandos se copiarán en su portapapeles. ###### \n\n###### Inicie RStudio en su máquina (debe tener el paquete 'rstudioapi' instalado). ###### \n\n###### Una vez que la consola de RStudio esté activa, pegue y ejecute las siguientes líneas para importar el código de la cadena: ###### \n\n\n{{rStudioCode}}\n\n",
    entities: {
      new: 'Entidad virtual',
    },
    reportingDataCategory: 'Nombre de la tabla de categorías de informes',
    reportingDataAttribute: 'Atributo para {{level}}',
    reportingDataTableAndJoinsWithAttributes: 'Tabla de datos de informes y uniones con atributos',
    showSamplingAttributes: 'Mostrar atributos de muestreo',
  },
  instancesView: {
    title: '$t(appModules.instances)',
    terminate: 'Terminar',
    noSessionRunning: 'No hay ninguna sesión de RStudio en ejecución.',
    noSessionRunningHint: 'Inicie una desde una cadena de procesamiento, con el botón RStudio.',
  },
  chain: {
    quantitative: 'Cuantitativo',
    categorical: 'Categórico',
    addQuantitative: 'Agregar atributo cuantitativo',
    addCategorical: 'Agregar atributo categórico',
    emptyNodeDefs: '$t(validationErrors:analysis.analysisNodeDefsRequired)',
    entityExcludedInRStudioScripts:
      'la entidad y todas las variables de resultado relacionadas se excluirán en los scripts de RStudio',
    entityWithoutData: 'La entidad {{name}} no tiene datos; $t(analysis:chain.entityExcludedInRStudioScripts)',
    entityNotInCurrentCycle:
      'La entidad {{name}} no está disponible en el ciclo actual; $t(analysis:chain.entityExcludedInRStudioScripts)',
    error: {
      invalidToken: 'Token no válido o caducado',
    },
  },
}
