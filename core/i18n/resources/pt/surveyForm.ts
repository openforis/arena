export default {
  addChildTo: 'Adicionar a {{nodeDefLabel}}',
  addChildToTitle: 'Adicionar novo nó a {{nodeDefLabel}}',
  addChildToTypes: {
    boolean: 'Booleano',
    code: 'Código',
    coordinate: 'Coordenada',
    date: 'Data',
    decimal: 'Número decimal',
    geo: 'Geoespacial',
    entity: 'Tabela ou formulário',
    file: 'Arquivo',
    integer: 'Inteiro',
    taxon: 'Táxon',
    text: 'Texto',
    time: 'Hora',
    // layout elements
    formHeader: 'Cabeçalho do formulário',
  },
  aiTranslateLabels: 'IA: Traduzir rótulos',
  clone: `Clonar '{{nodeDefLabel}}'`,
  cloneFromAnotherSurvey: {
    title: 'Clonar nó de outro formulário',
    expandToLoadNodes: 'Expandir para carregar nós',
    loadingSurveyNodes: 'Carregando nós do formulário...',
    errorLoadingSurveyNodes: 'Erro ao carregar nós do formulário',
    noNodesAvailable: 'Nenhum nó disponível',
    loadingSurveys: 'Carregando formulários...',
    noSurveysAvailable: 'Nenhum formulário disponível',
    sourceNode: 'Nó de origem',
    targetEntityCurrentSurvey: 'Entidade de destino (formulário atual)',
  },
  completion: '{{percent}}% concluído',
  compressFormItems: `Comprimir itens do formulário para '{{nodeDefLabel}}'`,
  confirmClearNonApplicableValues: `Os seguintes campos deixarão de ser relevantes e seus valores serão apagados:

{{nodeDefLabels}}

Continuar?`,
  confirmNodeDelete: 'Tem certeza de que deseja excluir este(a) {{nodeDefType}} ({{nodeDefLabel}})?',
  confirmUpdateDependentEnumeratedEntities: `Se você continuar, algumas entidades enumeradas ({{entityDefs}}) serão reenumeradas,  
apagando os valores existentes inseridos nelas (se houver).  
Continuar?`,
  convert: `Converter '{{nodeDefLabel}}'`,
  copyPath: 'Copiar caminho',
  delete: `Excluir '{{nodeDefLabel}}'`,
  downloadPrintableDocument: 'Baixar documento imprimível (Word)',
  downloadPrintableDocumentPdf: 'Baixar documento imprimível (PDF)',
  edit: `Editar '{{nodeDefLabel}}'`,
  exportLabels_csv: 'Exportar rótulos (CSV)',
  exportLabels_xlsx: 'Exportar rótulos (Excel)',
  formEditActions: {
    preview: 'Visualizar',
    previewDesktop: 'Visualizar (computador)',
    previewMobile: 'Visualizar (móvel)',
    previewOptions: 'Opções de visualização',
  },
  formEntryActions: {
    confirmDemote: 'Tem certeza de que deseja rebaixar este registro para {{name}}?',
    confirmPromote: `Tem certeza de que deseja **promover este registro para {{name}}**?  
Você não poderá mais editá-lo`,
    confirmPromoteWithErrors: `**Este registro contém erros**.  
$t(surveyForm:formEntryActions.confirmPromote)`,
    confirmDelete: 'Tem certeza de que deseja excluir este registro?\n\n$t(common.cantUndoWarning)',
    closePreview: 'Fechar visualização',
    demoteTo: 'Rebaixar para {{stepPrev}}',
    promoteTo: 'Promover para {{stepNext}}',
    step: 'Etapa {{id}} ({{name}})',
  },
  hidePages: 'Ocultar páginas',
  importLabels: 'Importar rótulos de Excel ou CSV',
  mobilePreview: {
    device: {
      phone: 'Telefone',
      tablet: 'Tablet',
    },
    error: 'Erro ao carregar a visualização móvel: {{error}}',
    differences: `**Diferenças em relação ao Arena Mobile num dispositivo real**
- **Data e hora**: digitadas num campo de texto (DD/MM/YYYY, HH:mm) em vez dos seletores de data/hora do dispositivo
- **Mapas**: não disponíveis (os botões de mapa mostram um espaço reservado; sem mapas offline nem PDF)
- **Localização**: obtida do navegador (geralmente menos precisa que o GPS do dispositivo); sem recetores GPS externos
- **Fotos e ficheiros**: selecionados a partir do computador; sem captura com câmara nem localização da foto (EXIF)
- **Teclado e gestos**: teclado físico e rato em vez do teclado no ecrã e dos deslizes
- **Dados**: mantidos apenas em memória, perdidos ao recarregar; sem lista de registos, sincronização ou exportação`,
    note: 'Aproximação do Arena Mobile a correr no navegador com a pesquisa em rascunho.',
    orientation: {
      landscape: 'Paisagem',
      portrait: 'Retrato',
    },
    reload: 'Recarregar',
    title: 'Visualização móvel',
  },
  move: `Mover '{{nodeDefLabel}}'`,
  movePageDown: 'Mover página para baixo',
  movePageUp: 'Mover página para cima',
  nodeDefBoolean: {
    labelValue: {
      trueFalse: {
        true: '$t(common.true)',
        false: '$t(common.false)',
      },
      yesNo: {
        true: '$t(common.yes)',
        false: '$t(common.no)',
      },
    },
  },
  nodeDefCode: {
    code: '$t(common.code)',
    label: '$t(common.label)',
    typeCodeOrLabel: 'Digite código ou rótulo',
    option: 'Opção {{value}}',
  },
  nodeDefCoordinate: {
    coordinate: 'Coordenada',
    latLong: 'Lat, Long',
    srs: 'SRS',
    x: 'X',
    y: 'Y',
    showOnMap: 'Mostrar no mapa',
    accuracy: 'Precisão',
    altitude: 'Altitude',
    altitudeAccuracy: 'Precisão da altitude',
  },
  nodeDefEditFormActions: {
    columns: 'Colunas',
    confirmConvert: 'Converter o atributo "{{name}}" para "{{toType}}"?',
    confirmDelete:
      'Tem certeza de que deseja excluir permanentemente esta definição de nó: {{ name }}?\n\n$t(common.cantUndoWarning)',
  },
  nodeDefEntityForm: {
    addNewEntity: 'Adicionar novo {{name}}',
    confirmDelete: 'Tem certeza de que deseja excluir esta entidade?',
    select: 'Selecione um(a) {{name}}:',
    selectedEntity: '{{name}} selecionado(a):',
  },
  nodeDefFile: {
    enlargeImage: 'Clique para ampliar',
    errorLoadingPreview: 'Erro ao carregar visualização',
    fileUuid: 'UUID do arquivo',
    fileName: 'Nome do arquivo',
    imagePreview: 'Pré-visualização da imagem',
    locationInformationNotFound: 'Informações de localização não encontradas no arquivo',
  },
  nodeDefGeo: {
    confirmDelete: 'Excluir este valor geoespacial?',
    geoJSON: 'GeoJSON',
    invalidGeoJsonFileUploaded: 'Arquivo GeoJSON inválido enviado',
  },
  nodeDefsTranslation: {
    apply: 'Aplicar traduções',
    applySuccess: 'Traduções aplicadas com sucesso',
    aiSuggestion: 'IA',
    current: 'Atual',
    custom: 'Personalizado',
    defaultDescription: 'Descrição padrão',
    defaultLabel: 'Rótulo padrão',
    failed_one: 'A IA não conseguiu gerar {{count}} tradução; ela não tem sugestão da IA.',
    failed_other: 'A IA não conseguiu gerar {{count}} traduções; elas não têm sugestão da IA.',
    notDone_one: 'A execução foi interrompida antes de pedir {{count}} tradução; ela não tem sugestão da IA.',
    notDone_other: 'A execução foi interrompida antes de pedir {{count}} traduções; elas não têm sugestão da IA.',
    path: 'Caminho',
    showDescriptions: 'Mostrar descrições',
    title: 'Traduzir rótulos de definições de nós',
  },
  nodeDefsTreeSelectMode: {
    allNodeDefs: 'Todos os nós',
    onlyPages: 'Somente páginas',
  },
  nodeDefTaxon: {
    code: '$t(common.code)',
    scientificName: 'Nome científico',
    vernacularName: 'Nome vernacular',
    vernacularNameAlwaysIncludedIfSingle: 'Nome vernacular sempre incluído quando houver apenas um',
    vernacularNameAlwaysIncludedIfSingleInfo: `- **Ativado**: se esta opção estiver ativada e um táxon tiver apenas um nome vernacular definido, esse nome vernacular será automaticamente armazenado com os dados quando o táxon for selecionado.  
- **Desativado**: apenas o código do táxon e o nome científico serão armazenados, mesmo que o táxon tenha apenas um nome vernacular.`,
    vernacularNameSelectionKept: 'Seleção do nome vernacular mantida',
    vernacularNameSelectionKeptInfo: `- **Ativado**: quando um táxon é selecionado usando um nome vernacular (comum), o nome vernacular específico usado na busca também será armazenado nos dados.  
- **Desativado**: apenas o código do táxon e o nome científico serão armazenados, independentemente de qual nome vernacular foi usado durante a busca.  
No Arena Mobile:  
- **Ativado**: cada nome vernacular aparece como um item separado na lista de resultados da busca.
- **Desativado**: todos os nomes vernaculares de um táxon são agrupados e exibidos junto ao táxon (combinados em uma única entrada). Como resultado, a lista de autocompletar contém menos itens.`,
    visibleFields: 'Campos visíveis',
  },
  pageComplete: 'Concluída',
  pagesValidationProgress: '{{valid}}/{{total}} páginas válidas ({{percent}}%)',
  pathCopiedToClipboard: 'Caminho copiado para a área de transferência',
  printableExport: {
    title: 'Exportar documento imprimível',
    exportDocument: 'Exportar documento',
    format: 'Formato',
    formats: {
      pdf: 'PDF',
      docx: 'Word',
    },
    scope: 'Conteúdo',
    scopes: {
      full: 'Pesquisa completa',
      currentPage: 'Somente página atual ({{entityLabel}})',
    },
    currentPageUnavailable:
      'Não foi possível determinar a instância da página atual. Navegue até uma página específica ou exporte a pesquisa completa.',
    includeQrCode: 'Incluir código QR',
    includeQrCodeInfo:
      'Adiciona um código QR na primeira página com link para uma cópia somente leitura do PDF desta entidade (válido por 1 ano).',
    orientation: 'Orientação da página',
    orientations: {
      portrait: 'Retrato',
      landscape: 'Paisagem',
    },
    download: 'Baixar',
  },
  schemaSummary_csv: 'Resumo do esquema (CSV)',
  schemaSummary_xlsx: 'Resumo do esquema (Excel)',
  schemaSummaryAiDescriptions_csv: 'Resumo do esquema + descrições IA (CSV)',
  schemaSummaryAiDescriptions_xlsx: 'Resumo do esquema + descrições IA (Excel)',
  schemaSummaryAiDescriptionsFailed_one:
    'Não foi possível gerar a descrição por IA para {{count}} campo; ela ficou vazia.',
  schemaSummaryAiDescriptionsFailed_other:
    'Não foi possível gerar descrições por IA para {{count}} campos; elas ficaram vazias.',
  schemaSummaryAiDescriptionsNotDone_one:
    'A descrição por IA não foi gerada para {{count}} campo porque a execução foi interrompida; ela ficou vazia.',
  schemaSummaryAiDescriptionsNotDone_other:
    'As descrições por IA não foram geradas para {{count}} campos porque a execução foi interrompida; elas ficaram vazias.',
  showPages: 'Mostrar páginas',
  step: {
    entry: 'Entrada',
    cleansing: 'Limpeza',
    analysis: 'Análise',
  },
  subPage: 'Subpágina',
  tableDeleteSelectedConfirm: 'Delete {{count}} selected rows?',
  tableDeleteSelectedDialogTitle: 'Delete selected rows',
  tableDeleteSelectedMinCount: 'Minimum number of rows in this table: {{minCount}}',
  tableDeleteSelectedRows: 'Delete selected rows',
  tableImportConfirm: 'Import',
  tableImportData: 'Import data',
  tableImportDestination: 'Import into {{recordPath}} / {{tableLabel}}',
  tableImportDialogTitle: 'Import data',
  tableImportTemplateHint:
    'O modelo descarregado contém uma linha de exemplo. Substitua-a pelos seus dados antes de validar o ficheiro.',
  tableImportDryRunAdd: '{{count}} to add',
  tableImportDryRunErrors: '{{count}} errors',
  tableImportDryRunSkip: '{{count}} to skip',
  tableImportDryRunUpdate: '{{count}} to update',
  tableImportValidate: 'Validate file',
  tableSelectionClear: 'Clear selection',
  tableSelectionCount: '{{count}} selected',
}
