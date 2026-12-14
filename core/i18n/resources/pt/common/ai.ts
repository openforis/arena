export default {
  aiExpression: {
    title: 'Gerar expressão a partir de uma descrição',
    hint: 'Descreva em linguagem simples o que a expressão deve fazer. A IA irá traduzi-la para a sintaxe do Arena. Pressione Ctrl+Enter para gerar.',
    placeholder: 'ex.: a altura da árvore deve ser maior que 0 e menor que 200',
    generate: 'Gerar',
    generating: 'Gerando…',
    use: 'Usar esta expressão',
    useAnyway: 'Usar mesmo assim',
    tryAgain: 'Tentar uma descrição diferente',
    parseError:
      'A expressão gerada não pôde ser analisada corretamente: {{message}}. Você ainda pode aplicá-la e editá-la manualmente, ou tentar reformular.',
    explain: {
      title: 'Explicar esta expressão',
      thinking: 'Pedindo à IA para explicar esta expressão…',
      error: 'Falha ao obter a explicação: {{message}}',
      timeout: 'A IA demorou demais para responder. Tente novamente.',
    },
  },

  aiBatch: {
    translateTitle: 'IA: Traduzir rótulos',
    dataDictionaryTitle: 'IA: Descrições dos campos',
    preparing: 'Preparando…',
    progress: '{{done}} de {{total}} pedidos à IA concluídos',
    stop: 'Parar',
    stopping: 'Parando…',
    confirmStop: 'Parar a execução da IA? Os resultados obtidos até agora são mantidos.',
    keepRunning: 'Continuar',
    stoppedCancelled:
      'Interrompido após {{done}} de {{total}} pedidos à IA. Os resultados obtidos até agora são mantidos.',
    stoppedError:
      'Interrompido após {{done}} de {{total}} pedidos à IA ({{message}}). Os resultados obtidos até agora são mantidos.',
  },

  aiTranslation: {
    translateButton_one: 'Traduzir para {{count}} outro idioma',
    translateButton_other: 'Traduzir para {{count}} outros idiomas',
    translateButton: 'Traduzir para outros idiomas',
    success_one: 'Traduzido para {{count}} idioma. Revise e salve.',
    success_other: 'Traduzido para {{count}} idiomas. Revise e salve.',
    success: 'Traduzido. Revise e salve.',
    failed: 'Falha na tradução: {{message}}',
    sourceChanged: 'O texto mudou durante a tradução, então a tradução não foi aplicada.',
  },
  aiActivityLog: {
    title: 'Resumo do log de atividades',
    summarizeButton: 'Resumir',
    thinking: 'Agregando eventos e pedindo à IA para resumir…',
    error: 'Falha ao obter o resumo: {{message}}',
  },

  aiEngine: {
    unavailableTitle: 'Indisponível',
    unavailable: {
      policyForbids: 'A política de IA da pesquisa não permite este provedor para estes dados.',
      notAvailable: 'O provedor de IA escolhido não está disponível no momento.',
      missingOnThisBrowser: 'Seu provedor padrão está em outro computador.',
      notSetUp: 'Nenhum provedor de IA está configurado. Adicione um nas configurações de IA.',
      invalidAddress:
        'O endereço do seu servidor de IA local não é válido (sem usuário, senha, ? ou #). Corrija-o nas suas configurações de IA.',
    },
    localAddressInvalid: 'O endereço não pode conter usuário, senha, ? ou #.',
    action: {
      retry: 'Tentar novamente',
      changePolicy: 'Alterar a política de IA da pesquisa',
      openSettings: 'Abrir as configurações de IA',
    },
    consent: {
      title: 'Usar seu servidor de IA local?',
      destination: 'As solicitações desta pesquisa irão para {{baseUrl}} ({{location}}).',
      destinationNoSurvey: 'As solicitações irão para {{baseUrl}} ({{location}}).',
      model: 'Modelo: {{modelId}}',
      continue: 'Continuar',
      chooseOther: 'Escolher outro provedor',
      sends: 'Isso enviará {{what}}.',
      revokeHint: 'Você permitiu que o Arena envie solicitações a este servidor.',
      revoke: 'Revogar permissão',
      revoked: 'Permissão revogada. O Arena perguntará novamente antes da próxima solicitação.',
    },
  },

  aiAnalysis: {
    area: 'Análise',
    empty:
      'Pergunte sobre os dados do levantamento: por exemplo, "Altura média das árvores por parcela". Proponho consultas que pode abrir no Explorador.',
    mapLayerCard: {
      title: 'Camada do mapa {{label}}',
      titleLocation: 'Localização no mapa',
      search: 'Pesquisar: {{text}}',
      showOnMap: 'Mostrar no mapa',
      missing: 'Esta camada já não está disponível.',
      noPermission: 'Não pode abrir o mapa deste inquérito.',
    },
    queryCard: {
      title: 'Consulta {{queryId}}',
      columns: 'Colunas',
      filter: 'Filtro',
      openInExplorer: 'Abrir no Explorador',
      showAsChart: 'Mostrar como gráfico',
      missing: 'Esta consulta já não está disponível.',
    },
    recordDataNotice: {
      message:
        'Esta conversa contém dados de registros. Continue com um servidor de IA local ou inicie uma nova conversa.',
      newConversation: 'Nova conversa',
    },
  },

  aiCleaning: {
    area: 'Limpeza',
    empty:
      'Pergunte-me sobre erros de validação ou valores suspeitos. Eu proponho edições de registros; você as revisa e aplica.',
    rowAction: {
      askAssistant: 'Perguntar ao assistente',
      question: 'Por que este valor é inválido e como posso corrigi-lo?',
      busy: 'O assistente ainda está respondendo. Aguarde o fim ou pare-o primeiro.',
    },
    card: {
      empty: '(vazio)',
      newErrors: 'Novos erros neste registro: {{count}}',
      applySelected: 'Aplicar selecionados ({{count}})',
      retryFailed: 'Tentar novamente os que falharam ({{count}})',
      applying: 'Aplicando… {{done}} de {{total}}',
      counts: 'Aplicados: {{applied}} · Conflitos: {{conflict}} · Falhas: {{failed}}',
    },
    badge: {
      fixes: 'Corrige o erro',
      stillInvalid: 'Continua inválido',
      noErrors: 'Sem erros',
    },
    result: {
      applied: 'Aplicado',
      conflict: 'Não aplicado: o valor mudou desde a proposta',
      failed: 'Falhou: {{message}}',
      skipped: 'Ignorado',
    },
  },
  aiPolicy: {
    dataClass: {
      schema: 'a estrutura do inventário',
      data: 'os dados dos registros',
    },
    hostingClass: {
      onDevice: 'este dispositivo',
      orgHosted: 'um servidor da organização',
      cloud: 'a nuvem',
      unknown: 'um serviço de IA desconhecido',
    },
    level: {
      off: 'Desativado',
      onDevice: 'Neste dispositivo',
      orgHosted: 'Servidor da organização',
      cloud: 'Nuvem',
    },
    blocked: {
      schema: {
        off: 'A política de IA deste inventário não permite usar IA na estrutura do inventário.',
        onDevice: 'A política de IA deste inventário mantém a estrutura do inventário neste dispositivo.',
        orgHosted: 'A política de IA deste inventário mantém a estrutura do inventário no servidor da organização.',
      },
      data: {
        off: 'A política de IA deste inventário não permite usar IA nos dados dos registros.',
        onDevice: 'A política de IA deste inventário mantém os dados dos registros neste dispositivo.',
        orgHosted: 'A política de IA deste inventário mantém os dados dos registros no servidor da organização.',
      },
    },
    blockedByInstance: {
      schema: 'Esta instância do Arena não permite enviar a estrutura do inventário para este serviço de IA.',
      data: 'Esta instância do Arena não permite enviar os dados dos registros para este serviço de IA.',
    },
    openPolicyTab: 'Abrir a política de IA',
  },

  aiDataLocation: {
    cloud: 'Nuvem',
    cloudWithProvider: 'Nuvem · {{provider}}',
    orgHosted: 'Servidor da organização',
    onDevice: 'Neste dispositivo',
    onDeviceWithEngine: 'Neste dispositivo · {{engine}}',
    orgHostedWithEngine: 'Servidor da organização · {{engine}}',
    ariaLabel: 'Os dados são processados em: {{location}}',
    modelTitle: '{{location}} ({{model}})',
  },
}
