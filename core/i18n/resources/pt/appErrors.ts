export default {
  aggregateFunctionInvalid: `A função agregada personalizada "{{name}}" não é válida: edite-a para corrigi-la`,
  aiApiKeyMissing: 'A chave de API é obrigatória para o provedor {{provider}}.',
  aiApiKeyUnreadable:
    'A chave de API salva deste provedor já não pode ser lida (o segredo de criptografia do servidor mudou). Edite o provedor nas suas configurações de IA e insira a chave novamente.',
  aiApplyTimeout:
    'O servidor não respondeu a tempo. Algumas alterações podem ter sido aplicadas: recarregue para verificar.',
  aiAssistantContextFull:
    'O contexto do modelo ficou cheio antes de o assistente conseguir responder. Inicie uma nova conversa, faça uma pergunta mais específica ou use um modelo com um contexto maior.',
  aiAssistantNoAnswer:
    'O assistente terminou sem escrever uma resposta. Tente novamente ou faça uma pergunta mais específica.',
  aiAssistantToolCallText:
    'O modelo escreveu uma chamada de ferramenta como texto em vez de chamar a ferramenta. Tente novamente ou use um modelo maior.',
  aiBaseUrlMissing: 'Uma URL base é obrigatória para o provedor compatível com OpenAI.',
  aiBaseUrlNotAllowed:
    'Esta URL base aponta para um endereço interno, que o servidor do Arena não chama. Para um modelo no seu computador, use o Servidor de IA local. Para um servidor da sua organização, peça ao administrador que a adicione aos servidores de modelos da organização.',
  aiCallInvalid: 'O pedido de IA não é válido ({{reason}}).',
  aiDailyBudgetExceeded:
    'Atingiu o limite de hoje do provedor de IA padrão do Arena. Ele é reposto à meia-noite UTC. Pode continuar a trabalhar com o seu próprio provedor nas Configurações de IA.',
  aiDataDictionaryInvalid: 'A IA não devolveu descrições de campos utilizáveis.',
  aiDataQueryDescriptionMissing: 'Descreva em linguagem natural os dados que deseja ver.',
  aiDataQueryEmpty: 'Selecione primeiro uma entidade e alguns atributos (ou dimensões e medidas).',
  aiDataQueryInvalid: 'A IA não conseguiu gerar uma consulta válida para esta solicitação: {{errors}}',
  aiDataQueryNoEntities: 'Este inventário não possui entidades que possam ser consultadas.',
  aiDataQuerySummaryInvalid: 'A IA não conseguiu sugerir um nome e uma descrição para esta consulta. Tente novamente.',
  aiDescriptionsInvalid: 'As descrições de campos da IA enviadas com a exportação não são válidas.',
  aiEncryptionMissing:
    'Não é possível salvar chaves de API: o servidor não tem um segredo de criptografia. Peça ao seu administrador para definir AI_USER_KEY_ENCRYPTION_SECRET.',
  aiExpressionDescriptionMissing: 'Descreva em linguagem simples a expressão que você deseja.',
  aiExpressionExpressionMissing: 'Não é possível explicar uma expressão vazia.',
  aiExpressionNodeDefMissing: 'Não é possível gerar uma expressão sem um campo de destino.',
  aiExpressionNodeDefNotFound: 'Não foi possível encontrar o campo de destino (uuid {{nodeDefUuid}}).',
  aiExpressionTypeInvalid: 'Tipo de expressão desconhecido: {{expressionType}}.',
  aiFeatureDisabled: 'O recurso de IA "{{feature}}" está desativado.',
  aiFeaturesDisabled: 'Os recursos de IA estão desativados nesta implantação.',
  aiFeatureUnknown: 'Funcionalidade de IA desconhecida "{{feature}}".',
  aiIncludeAiDescriptionsRemoved: 'Esta página está desatualizada. Recarregue-a e exporte novamente.',
  aiInputTooLong: 'O campo de entrada de IA "{{field}}" excede o limite de {{limit}} caracteres.',
  aiLocalServerConsentCancelled: 'A solicitação foi cancelada.',
  aiLocalServerContextExceeded:
    'A solicitação é longa demais para o tamanho de contexto do modelo local. Carregue o modelo com um contexto maior no LM Studio ou encurte a solicitação.',
  aiLocalServerError: 'O servidor de IA local retornou um erro (HTTP {{status}}).',
  aiLocalServerModelMissing:
    'O modelo "{{modelId}}" não está disponível no servidor de IA local. Carregue-o no LM Studio ou escolha outro modelo nas suas configurações de IA.',
  aiLocalServerUnreachable:
    'Não foi possível conectar ao servidor de IA em {{baseUrl}}. Ele está em execução, com CORS ativado? O navegador bloqueou o acesso a dispositivos da rede local?',
  aiModelListFailed: 'Não foi possível listar os modelos do provedor.',
  aiModelMissing: 'O identificador do modelo de IA é obrigatório.',
  aiNoEngineAvailable: 'Nenhum mecanismo de IA pode ser usado para esta solicitação.',
  aiNotAuthorized: 'Não tem permissão para usar esta funcionalidade de IA aqui.',
  aiNotConfigured:
    'A IA não está configurada. Defina um provedor pessoal nas Configurações de IA ou peça ao seu administrador para configurar um padrão.',
  aiPolicyAboveCeiling:
    '"$t(ai:policy.level.{{level}})" não é permitido para $t(ai:policy.dataClass.{{dataClass}}) nesta instância do Arena (máximo: "$t(ai:policy.level.{{ceiling}})").',
  aiPolicyDataAboveSchema:
    'Os dados dos registros não podem ser mais permissivos do que a estrutura do inventário (estrutura: "$t(ai:policy.level.{{schema}})", dados: "$t(ai:policy.level.{{data}})").',
  aiPolicyInvalid:
    'A política de IA não é válida: escolha um nível para a estrutura do inventário e outro para os dados dos registros.',
  aiPolicyRefused:
    'A política de IA deste inventário não permite enviar $t(ai:policy.dataClass.{{dataClass}}) para $t(ai:policy.hostingClass.{{hostingClass}}).',
  aiPromptTooLarge: 'O prompt de IA é muito grande ({{size}} caracteres; limite {{limit}}).',
  aiProviderAuth:
    'O provedor de IA rejeitou as credenciais. Verifique a chave de API nas Definições de IA ou contacte o administrador.',
  aiProviderChanged:
    'Este provedor de IA foi alterado ou removido durante a verificação. Recarregue as configurações de IA e tente novamente.',
  aiProviderChooseAnother: 'A solicitação não foi enviada. Escolha outro provedor de IA.',
  aiProviderFieldNames: { model: 'Modelo', baseUrl: 'URL base', apiKey: 'Chave de API' },
  aiProviderFieldTooLong:
    'Um valor do provedor é demasiado longo: $t(appErrors:aiProviderFieldNames.{{field}}) pode ter no máximo {{max}} caracteres.',
  aiProviderInvalid: 'Provedor de IA não suportado: {{provider}}.',
  aiProviderLimitReached: 'Pode guardar no máximo {{max}} provedores de IA. Remova um para adicionar outro.',
  aiProviderNotFound: 'Este provedor de IA não existe ou não é seu. Escolha outro provedor.',
  aiProviderNotGateway:
    'Um provedor salvo neste navegador é chamado a partir do navegador, nunca através do servidor do Arena.',
  aiProviderRateLimited: 'O provedor de IA está a limitar os pedidos. Tente novamente dentro de momentos.',
  aiProviderRejected: 'O provedor de IA rejeitou o pedido (verifique o nome do modelo nas Definições de IA).',
  aiProviderResponseTooLarge:
    'O provedor de IA enviou uma resposta demasiado grande, que foi interrompida. Tente novamente ou escolha outro provedor.',
  aiProviderUnavailable: 'Não foi possível contactar o provedor de IA. Tente novamente mais tarde.',
  aiRateLimited: 'Demasiados pedidos de IA. Aguarde um minuto e tente novamente.',
  aiRequestTimeout: 'A IA demorou demasiado a responder. Tente novamente.',
  aiSessionExpired: 'A sua sessão expirou. Inicie sessão novamente.',
  aiSurveyChanged: 'A pesquisa mudou enquanto o assistente trabalhava. Pergunte novamente para usar a pesquisa atual.',
  aiToolNotOffered:
    'A IA pediu uma ferramenta que não tinha permissão para usar, por isso a resposta foi descartada. Tente novamente.',
  aiTranslationInvalid: 'A IA não retornou uma tradução utilizável. Tente novamente.',
  aiTranslationItemsMissing: 'Nada para traduzir.',
  aiTranslationSourceLangMissing: 'O idioma de origem é obrigatório para a tradução.',
  aiTranslationTargetLangsMissing: 'Pelo menos um idioma de destino é obrigatório para a tradução.',
  aiTranslationTooManyItems: 'Itens demais em um único lote ({{count}}); o limite é {{limit}}.',
  authProvider: {
    notFound: 'Fornecedor de início de sessão não encontrado',
    readOnly: 'Este fornecedor é definido na configuração do servidor e não pode ser alterado aqui',
    idAlreadyUsed: 'O identificador "{{id}}" já é usado por outro fornecedor',
    encryptionKeyMissing:
      'A chave de criptografia dos segredos de cliente (AUTH_PROVIDER_SECRET_ENCRYPTION_KEY) não está configurada',
    validation: 'Alguns campos não são válidos',
    iconInvalid: 'Ícone inválido: use um arquivo PNG ou SVG de até 100 KB',
    identityNotFound: 'Conta associada não encontrada',
    lastSignInMethod:
      'Este é o último método de início de sessão: defina primeiro uma senha ou associe outro fornecedor',
    idInvalid: 'Identificador inválido: use letras minúsculas, dígitos e hífens (até 64 caracteres)',
    typeInvalid: 'Tipo de fornecedor inválido',
    labelInvalid: 'O rótulo do botão é obrigatório (até 64 caracteres)',
    issuerInvalid: 'URL do emissor inválida (https é obrigatório)',
    tenantInvalid: 'Tenant inválido',
    clientIdRequired: 'O ID do cliente é obrigatório',
    scopesMissingOpenid: 'Os escopos devem incluir "openid"',
    emailDomainInvalid: 'Domínio de email inválido',
    clientSecretRequired: 'O segredo do cliente é obrigatório',
  },
  cannotGetChild: `Não foi possível obter o filho '{{childName}}' do atributo {{name}}`,
  cannotImportFilesExceedingQuota:
    'Não é possível importar arquivos de registros: a cota de armazenamento seria excedida',
  cannotInsertFileExceedingQuota: 'Não é possível inserir o arquivo: a cota de armazenamento seria excedida',
  cannotOverridePublishedTaxa: 'Não é possível sobrescrever táxons publicados',
  cantUpdateStep: `Não foi possível atualizar a etapa`,
  categoryItemLabelsInvalid: 'Pedido de rótulos de categorias inválido ({{reason}}).',
  categoryItemLabelsTooLarge:
    'Esta categoria é grande demais para verificar os rótulos em falta; tente novamente mais tarde.',
  chainCannotBeSaved: 'A cadeia é inválida e não pode ser salva',
  csv: {
    duplicateHeaders: 'Cabeçalhos duplicados encontrados: {{headers}}',
    emptyHeaderFound: 'Cabeçalho vazio encontrado na coluna {{columnPosition}}',
    emptyHeaders: 'Cabeçalhos vazios encontrados',
  },
  dataExport: {
    excelMaxCellsLimitExceeded: 'Erro ao exportar dados (itens demais). Tente exportar em formato CSV.',
    noRecordsMatchingSearchCriteria: 'Nenhum registro corresponde aos critérios de busca',
  },
  dataImport: {
    importFromMobileNotAllawed: 'Importação de dados do Arena Mobile não permitida',
    invalidNodeInRecord:
      'Nó inválido no registro "{{recordUuid}}", nó "{{nodeUuid}}" com a definição de nó "{{nodeDefName}}" (uuid "{{nodeDefUuid}}"): {{details}}',
    noRecordsFound: 'Nenhum registro encontrado no arquivo de importação ou formato de arquivo incorreto',
    pendingImportFileNotFoundOrExpired:
      'O arquivo enviado anteriormente não foi encontrado; ele pode ter expirado. Por favor, envie-o novamente.',
    recordMergeWithSameKeysNotAllowed:
      'Não é possível importar o registro "{{recordKeyValues}}": já existe outro registro com as mesmas chaves e a mesclagem de registros com as mesmas chaves não é permitida nesta pesquisa',
    recordOfAnotherUserGroup:
      'Não é possível atualizar o registro "{{recordKeyValues}}" pois pertence a outro grupo de usuários',
    recordOwnedByAnotherUser: 'Não é possível atualizar o registro "{{recordKeyValues}}" pois pertence a outro usuário',
  },
  emailServiceNotConfigured: 'O serviço de e-mail não está configurado no servidor',
  entryDataNotFound: 'Dados de entrada não encontrados: {{entryName}}',
  expression: {
    identifierNotFound: '$t(expression.identifierNotFound)',
    undefinedFunction: '$t(expression.undefinedFunction)',
  },
  fileStorageTestNotAvailable:
    'Os arquivos são armazenados no banco de dados: não há outro armazenamento de arquivos para testar',
  forbidden: 'Você não tem permissão para fazer isto.',
  functionHasTooFewArguments: 'A função {{fnName}} requer no mínimo {{minArity}} (recebido {{numArgs}})',
  functionHasTooManyArguments: 'A função {{fnName}} aceita no máximo {{maxArity}} (recebido {{numArgs}})',
  generic: 'Erro inesperado: {{text}}',
  geoWhispApiError: 'O serviço Whisp está temporariamente indisponível.',
  geoWhispSamplingPointDataCategoryMissing: 'Categoria de dados de ponto amostral não encontrada.',
  geoWhispSamplingPointDataLocationsMissing:
    'Nenhum item de dados de ponto amostral com localização válida foi encontrado.',
  importingDataIntoWrongCollectSurvey: 'Importando dados no inventário errado. URI esperada: {{collectSurveyUri}}',
  invalidParams: 'Parâmetros da requisição inválidos.',
  invalidSyntax: 'Sintaxe da expressão é inválida',
  invalidType: 'Tipo inválido {{type}}',
  jobCanceledOrErrorsFound: 'Job cancelado ou erros encontrados; revertendo transação',
  jobOrphanedOnRestart: 'O job foi interrompido por uma reinicialização do servidor. Tente novamente.',
  jobOutputFileNotFoundOrExpired:
    'O arquivo a ser baixado não foi encontrado; ele pode ter expirado. Execute a exportação novamente.',
  mapCustomLayers: {
    urlInvalid: 'A URL do serviço não é válida',
    urlNotAllowed: 'Somente endereços http e https públicos podem ser usados',
    hostNotFound: 'Host não encontrado: {{host}}',
    redirectNotFollowed: 'O serviço redireciona para {{location}}: use essa URL',
    responseTooLarge: 'A resposta do serviço é maior que {{limitMb}} MB',
    timeout: 'O serviço não respondeu em {{seconds}} segundos',
    fetchFailed: 'O serviço respondeu com o status HTTP {{status}}',
    unreachable: 'Não é possível acessar o serviço',
    notCapabilities: 'Nenhum capabilities WMS ou WMTS encontrado nesta URL',
    noLayers: 'O serviço não tem nenhuma camada que possa ser exibida',
    invalidLayers: 'As camadas de mapa não são válidas',
    tooManyLayers: 'É possível adicionar no máximo {{max}} camadas de mapa personalizadas',
    busy: 'O servidor está ocupado a carregar outros serviços: tente novamente dentro de instantes',
  },
  mobileAppVersionNotSupported:
    'Esta versão do Arena Mobile não é suportada pelo servidor: atualize-a para a versão {{minVersion}} ou posterior',
  networkError: 'Erro de comunicação com o servidor',
  nodeDefConversionNotAllowed: `'{{name}}' não pode ser convertido para {{toType}}`,
  nodeDefTypeInvalid: 'Tipo de definição de nó inválido: {{type}}',
  paramIsRequired: 'O parâmetro {{param}} é obrigatório',
  paramMustBeInteger: 'O parâmetro {{param}} deve ser um número inteiro',
  propUpdateNotAllowed: 'A propriedade "{{key}}" não pode ser atualizada',
  record: {
    errorUpdating: 'Erro ao atualizar registro',
    entityNotFound: 'Entidade "{{entityName}}" com chaves "{{keyValues}}" não encontrada',
    updateSelfAndDependentsDefaultValues:
      '$t(appErrors:record.errorUpdating); erro ao avaliar expressão no nó {{nodeDefName}}: {{details}}',
    lockTimeout: 'O registro está ocupado; tente novamente em alguns segundos.',
    nodeNotInRecord: 'O nó não pertence ao registro {{recordUuid}}.',
    nodesBatchInvalid: 'Pedido de edição em lote inválido ({{reason}}).',
    nodesBatchBusy: 'Outra edição em lote ainda está em andamento; tente novamente em alguns segundos.',
    nodesBatchInvalidValue: 'O novo valor de "{{attributeName}}" não é válido para este atributo.',
    nodesBatchWouldClearValues:
      'Esta edição apagaria outros valores que deixam de ser aplicáveis; edite este valor no formulário para confirmar.',
    nodesBatchUnexpected: 'Não foi possível aplicar a edição devido a um erro inesperado no servidor.',
    nodesBatchRolledBack: 'A edição não foi aplicada porque outra edição do mesmo registro falhou.',
  },
  recordPrintableExport: {
    missingEntityParams: 'A exportação da página atual requer entityDefUuid e entityNodeUuid',
    entityNotFound: 'Entidade não encontrada para a exportação especificada',
    missingServerUrl: 'A URL pública do servidor é necessária ao exportar com um código QR',
    qrTokenMismatch: 'Não foi possível finalizar a exportação com código QR; tente novamente',
  },
  sessionExpiredRefreshPage: `A sessão pode ter expirado.
Tente atualizar a página.`,
  survey: {
    nodeDefNameNotFound: 'Definição de nó não encontrada: {{name}}',
    dataMigrationInProgress: 'Esta pesquisa está sendo atualizada; tente novamente em breve.',
    fileNotFound: 'Arquivo não encontrado',
    nodeDefRefLocked: '{{name}} não pode mudar de categoria nem de taxonomia: já está publicado.',
    languageCodeInvalid: 'O código de idioma não é válido: {{lang}}',
    cycleKeysInvalid: 'Os ciclos devem ser numerados consecutivamente, começando por 1',
    srsCodeInvalid: 'O código do sistema de referência espacial não é válido: {{code}}',
    itemImageFormatNotSupported: 'Formato de imagem não suportado: use JPEG, PNG ou WebP',
    itemImageTooBig: 'Imagem muito grande ({{size}}): o tamanho máximo é {{maxSize}}',
    filesSpaceExceeded: 'Espaço insuficiente para os arquivos da pesquisa',
  },
  surveyCompareFileTooLarge:
    'O arquivo do inventário é grande demais (máx. {{maxSize}} MB): exporte o inventário sem dados, os registros e seus arquivos não são necessários para comparar inventários',
  taxonomyEdit: {
    vernacularLanguagePublishedInUse:
      'O idioma {{lang}} não pode ser removido: {{count}} nome(s) vernáculo(s) publicado(s) o usam',
    extraPropNameReserved:
      'O nome de propriedade adicional "{{name}}" é reservado: é uma coluna do arquivo de táxons (code, family, genus, scientific_name) ou um código de idioma',
    vernacularLanguageInUse: 'O idioma {{lang}} não pode ser removido: {{count}} nome(s) vernáculo(s) o usam',
    invalidSortBy: 'Campo de ordenação inválido: {{sortBy}}',
    predefinedTaxonNotEditable:
      'Os táxons predefinidos (Desconhecido, Não listado) não podem ser alterados nem excluídos',
    publishedTaxonNotDeletable: 'Um táxon publicado não pode ser excluído',
    taxonNotFound: 'Táxon não encontrado',
  },
  tooManyRequests: 'Demasiados pedidos. Aguarde alguns minutos e tente novamente.',
  unableToFindNode: 'Não foi possível encontrar nó com nome {{name}}',
  unableToFindParent: 'Não foi possível encontrar o pai de {{name}}',
  unableToFindSibling: 'Não foi possível encontrar irmão com nome {{name}}',
  undefinedFunction: `Função '{{fnName}}' indefinida ou tipos de parâmetros incorretos`,
  unexpectedServerError: 'Ocorreu um erro inesperado no servidor.',
  unsupportedFunctionType: 'Tipo de função não suportado: {{exprType}}',
  userCannotDeleteHasMessages:
    'Este usuário não pode ser excluído: ele é autor de {{count}} mensagem(ns); exclua-as ou reatribua-as primeiro',
  userCannotDeleteLastSystemAdmin: 'Este usuário não pode ser excluído: ele é o último administrador do sistema',
  userCannotDeleteOwnsSurveys:
    'Este usuário não pode ser excluído: ele é proprietário de {{count}} inventário(s); transfira a propriedade primeiro',
  userCannotDeleteSelf: 'Você não pode excluir sua própria conta de usuário',
  userEmailInvalid: 'O email de convite não pôde ser entregue a {{email}}; verifique se o endereço está correto',
  userHasPendingInvitation: `Já existe um convite pendente para o usuário com email '{{email}}'; ele(a) não pode ser convidado(a) para este inventário até aceitá-lo`,
  userHasRole: 'O usuário informado já possui uma função neste inventário',
  userHasRole_other: 'Os usuários informados já possuem uma função neste inventário',
  userInvalid: 'Usuário inválido',
  userInvitationLinkNotAvailable:
    'Somente um administrador do sistema pode copiar o link de convite deste usuário, pois o usuário possui funções ou convites fora deste inventário',
  userIsAdmin: 'O usuário informado já é administrador do sistema',
  userNotAllowedToChangePref: 'Usuário sem permissão para alterar preferências',
  userNotAuthorized: 'Usuário {{userName}} não está autorizado',
  userNotFound: 'Usuário não encontrado: {{userUuid}}',
  userNotInvitedToSurvey: 'O usuário não possui nenhum convite pendente para este inventário',
  userPrefsInvalid: 'As preferências do usuário não são válidas',
  usersBackupImport: {
    invalidFile: 'O arquivo não é um backup de usuários do Arena válido',
  },
}
