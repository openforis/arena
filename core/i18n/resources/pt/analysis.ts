export default {
  chainView: {
    baseUnit: {
      confirmDelete:
        'Ao excluir a unidade base, todas as seleções de "variável baseada em área" serão desmarcadas. Continuar?',
    },
    downloadSummaryJSON: 'Baixar resumo (JSON)',
    mauFile: {
      upload: 'Enviar MAU.zip',
      download: 'Baixar MAU.zip',
      delete: 'Excluir MAU.zip',
      confirmCycleAssociation: 'O arquivo MAU.zip será associado ao ciclo atual ({{cycle}}). Deseja continuar?',
      confirmReplace: 'Já foi enviado um arquivo MAU.zip para esta cadeia. Deseja substituí-lo?',
      confirmDelete: 'Excluir o arquivo MAU.zip enviado para esta cadeia?',
      uploadComplete: 'Arquivo MAU.zip enviado com sucesso',
      deleteComplete: 'Arquivo MAU.zip excluído',
      invalidFileExtension: 'Selecione um arquivo .zip',
    },
    phase1Category: 'Categoria da 1ª fase',
    phase1CategoryInfo: 'Selecione a categoria que contém as amostras da 1ª fase.',
    phase2JoinEntity: {
      label: 'Entidade de junção (2ª fase)',
      info: 'Entidade usada para unir a unidade base à categoria da 1ª fase: a própria entidade da unidade base, ou uma das suas entidades superiores.',
    },
    phase2AsSamplingPointData: {
      label: 'Unir usando a ligação de Sampling Point Data',
      info: 'A(s) chave(s) da entidade da 2ª fase são lidas da tabela Sampling Point Data, que é a mesma tabela usada para a 1ª fase.',
    },
    phase1JoinAttribute: {
      label: 'Atributo de junção (1ª fase)',
      info: 'Selecione a coluna da tabela $t(analysis:chainView.phase1Category) (uma propriedade extra, ou "code") usada para a unir à entidade de junção da 2ª fase.',
    },
    phase2JoinAttribute: {
      label: 'Atributo de junção (2ª fase)',
      info: 'Selecione o atributo (da entidade da 2ª fase) para unir com a tabela da 1ª fase; o seu valor é comparado com o atributo de junção da 1ª fase anterior.',
    },
    formLabel: 'Rótulo da cadeia de processamento',
    formName: 'Nome da cadeia de processamento',
    nameDuplicateNotSaved:
      'O nome "{{name}}" já é usado por outra cadeia de processamento, por isso não foi salvo: altere-o antes de sair do editor.',
    createChain: {
      dialogTitle: 'Nova cadeia de processamento',
    },
    basic: 'Básico',
    records: 'Registros',
    recordsInStepCount: '{{step}}: {{recordsCount}}',
    submitOnlyAnalysisStepDataIntoR: 'Enviar somente dados da etapa de análise para o RStudio',
    submitOnlySelectedRecordsIntoR: 'Enviar somente registros selecionados para o RStudio',
    includeEntitiesWithoutData: 'Incluir entidades sem dados',
    cannotStartRStudio: {
      common: 'Não foi possível iniciar o RStudio',
      noRecords: '$t(analysis:chainView.cannotStartRStudio.common): não há registros para enviar',
      surveyNotPublished: '$t(analysis:chainView.cannotStartRStudio.common): publique o inventário primeiro',
    },
    nonResponseBiasCorrection: 'Correção de viés de não resposta',
    nonResponseBiasCorrectionInfo: `Para implementar o método de ajuste por classes de ponderação, adicione 'design_psu' e 'design_ssu' à tabela de categorias do estrato como propriedades numéricas extras.`,
    pValue: 'Valor-p',
    resultsBackFromRStudio: 'Resultados lidos de volta do RStudio',
    resultsBackFromRStudioInfo: `Ative esta opção se os atributos de resultado calculados no RStudio devem ser importados de volta para o servidor Arena.
Este processo pode ser lento.`,
    samplingDesign: 'Desenho amostral',
    samplingDesignDetails: 'Detalhes do desenho amostral',
    samplingStrategyLabel: 'Estratégia amostral',
    samplingStrategy: {
      simpleRandom: 'Amostragem aleatória simples',
      systematic: 'Amostragem sistemática',
      stratifiedRandom: 'Amostragem aleatória estratificada',
      stratifiedSystematic: 'Amostragem sistemática estratificada',
      twoPhase: 'Amostragem em duas fases',
    },
    statisticalAnalysis: {
      header: 'Análise estatística',
      entityToReport: 'Entidade para relatar',
      entityWithoutData: 'A entidade {{name}} não possui dados',
      filter: 'Filtro (script R)',
      reportingMethod: 'Método de relatório',
      reportingMethods: {
        dimensionsCombined: 'Combinação de dimensões',
        dimensionsSeparate: 'Dimensões separadamente',
      },
      reportingArea: 'Área total de reporte (ha) (Opcional)',
      reportingAreaInfo: `Com amostragem estratificada, forneça as áreas dos estratos na tabela de categorias do atributo de estrato (nome da coluna 'area')`,
    },
    stratumAttribute: 'Atributo de estrato',
    stratumAttributeInfo: 'Selecione a variável usada para estratificar a amostra.',
    stratumAttribute2ndPhaseInfo: `Selecione a variável usada para subestratificar a amostra da 1ª fase antes de extrair a subamostra final e detalhada. Apenas são apresentados os atributos cujo nome também aparece como coluna da categoria da 1ª fase.`,
    postStratificationAttribute: 'Atributo de pós-estratificação',
    areaWeightingMethod: 'Método de ponderação por área',
    clusteringEntity: 'Entidade de agrupamento',
    clusteringEntityInfo: `A entidade que define as unidades amostrais primárias. Nota: usada exclusivamente para análise de conglomerados no âmbito do pacote R survey.`,
    clusteringOnlyVariances: 'Agrupamento apenas para variâncias',
    errorNoLabel: 'A cadeia deve ter um rótulo válido',
    dateExecuted: 'Data de execução',
    deleteChain: 'Excluir cadeia',
    deleteConfirm: `Excluir esta cadeia de processamento?
    
$t(common.cantUndoWarning)`,
    deleteComplete: 'Cadeia de processamento excluída',
    cloneFromAnotherSurvey: 'Clonar de outro estudo',
    cloneFromAnotherSurveyDialog: {
      title: 'Clonar cadeia de outro estudo',
      sourceSurvey: 'Estudo de origem',
      sourceChain: 'Cadeia de origem',
      entityCheck: 'Compatibilidade de entidades',
      entityMissing: 'ausente no estudo destino',
      skipMissingEntities: 'Ignorar atributos de análise de entidades ausentes no estudo destino',
      noAnalysisAttributes: 'Esta cadeia não tem atributos de análise',
      cloneComplete: 'Cadeia clonada com sucesso',
      missingEntities: 'Não é possível clonar: as seguintes entidades não existem no estudo destino: {{entities}}',
    },
    cannotSelectNodeDefNotBelongingToCycles: `A definição de nó "{{label}}" não pode ser selecionada porque não pertence a todos os ciclos da cadeia de processamento`,
    cannotSelectCycle: 'Este ciclo não pode ser selecionado porque algumas definições de nó não pertencem a este ciclo',
    copyRStudioCode: `#### Você está prestes a abrir um servidor RStudio ####  

##### Clique no botão OK e estes comandos serão copiados para a sua área de transferência. #####  

###### O servidor RStudio será aberto; quando o console do RStudio estiver ativo, cole e execute as linhas abaixo para importar o código da cadeia: ######  

{{rStudioCode}}
`,
    copyRStudioCodeLocal: `#### Cadeia de processamento para o RStudio ####  

###### Clique no botão OK e estes comandos serão copiados para a sua área de transferência. ######  

###### Inicie o RStudio na sua máquina (você deve ter o pacote 'rstudioapi' instalado). ######  

###### Quando o console do RStudio estiver ativo, cole e execute as linhas abaixo para importar o código da cadeia: ######  


{{rStudioCode}}

`,
    entities: {
      new: 'Entidade virtual',
    },
    reportingDataCategory: 'Nome da tabela de dados de reporte',
    reportingDataAttribute: 'Atributo para {{level}}',
    reportingDataTableAndJoinsWithAttributes: 'Tabela de dados de reporte e junções com atributos',
    showSamplingAttributes: 'Mostrar atributos amostrais',
  },
  instancesView: {
    title: '$t(appModules.instances)',
    terminate: 'Encerrar',
    noSessionRunning: 'Nenhuma sessão RStudio em execução.',
    noSessionRunningHint: 'Inicie uma a partir de uma cadeia de processamento, com o botão RStudio.',
  },
  chain: {
    quantitative: 'Quantitativo',
    categorical: 'Categórico',
    addQuantitative: 'Adicionar atributo quantitativo',
    addCategorical: 'Adicionar atributo categórico',
    emptyNodeDefs: '$t(validationErrors:analysis.analysisNodeDefsRequired)',
    entityExcludedInRStudioScripts:
      'a entidade e todas as variáveis de resultado relacionadas serão excluídas dos scripts do RStudio',
    entityWithoutData: 'A entidade {{name}} não possui dados; $t(analysis:chain.entityExcludedInRStudioScripts)',
    entityNotInCurrentCycle:
      'A entidade {{name}} não está disponível no ciclo selecionado; $t(analysis:chain.entityExcludedInRStudioScripts)',
    error: {
      invalidToken: 'Token inválido ou expirado',
    },
  },
}
