import {
  locationItemExtraDefName,
  samplingPointDataCategoryName,
  samplingPointDataWhispCategoryName,
} from '@core/survey/category'

export default {
  taxonomy: {
    header: 'Taxonomia',
    createTaxonomy: {
      dialogTitle: 'Nova taxonomia',
    },
    cantBeDeleted: `$t(common.cantBeDeletedUsedItem, {'item': 'taxonomia'})`,
    confirmDelete: 'Excluir a taxonomia {{taxonomyName}}?\n$t(common.cantUndoWarning)',
    cloneFromAnotherSurvey: {
      title: 'Clonar taxonomia de outro inquérito',
      sourceSurvey: 'Inquérito de origem',
      sourceTaxonomy: 'Taxonomia de origem',
      loadingSurveys: 'A carregar inquéritos...',
      noSurveysAvailable: 'Nenhum inquérito disponível',
      selectSurveyFirst: 'Selecione primeiro um inquérito',
      loadingTaxonomies: 'A carregar taxonomias...',
      noTaxonomiesAvailable: 'Nenhuma taxonomia disponível no inquérito selecionado',
    },
    edit: {
      nameDuplicateNotSaved:
        'O nome "{{name}}" já é usado por outra taxonomia, por isso não foi guardado: altere-o antes de sair do editor.',
      taxonomyListName: 'Nome da lista de taxonomia',
      taxaNotImported: 'Táxons não importados',
      family: 'Família',
      genus: 'Gênero',
      scientificName: '$t(surveyForm:nodeDefTaxon.scientificName)',
      synonym: 'Sinônimo / Latim',
      importMissingPublishedTaxa:
        '{{count}} táxon/taxa publicado(s) não encontrado(s) no arquivo importado: mantido(s) sem alterações, depois dos importados. Códigos: {{codes}}',
      importMissingPublishedTaxaTruncated: '$t(taxonomy.edit.importMissingPublishedTaxa) (+{{extra}} mais)',
      addTaxon: 'Adicionar táxon',
      deleteTaxonConfirm: 'Excluir o táxon {{code}} - {{scientificName}}?\n$t(common.cantUndoWarning)',
      filterTaxa: 'Filtro',
      filterTaxaInfo:
        'Mostra apenas os táxons cujo código, família, gênero, nome científico ou nome vernáculo contém o texto digitado (sem diferenciar maiúsculas). Enquanto os táxons estão filtrados, não podem ser movidos para cima ou para baixo: use Posição no formulário do táxon.',
      noTaxaMatchingFilter: 'Nenhum táxon corresponde ao filtro',
      importTemplate: {
        templateTypeInfo:
          'Específico: as colunas desta taxonomia (seus idiomas vernáculos e propriedades extras). Genérico: colunas de exemplo (sinônimo, alguns idiomas vernáculos e propriedades extras) para adaptar a qualquer taxonomia.',
        templateTypes: {
          generic: 'Genérico',
          specific: 'Específico desta taxonomia',
        },
      },
      sortTaxa: 'Ordenar',
      sortTaxaBy: {
        code: 'Por código',
        scientificName: 'Por nome científico',
      },
      sortTaxaConfirm: {
        code: 'Ordenar todos os táxons por código? Os táxons predefinidos (Desconhecido, Não listado) ficam no final.',
        scientificName:
          'Ordenar todos os táxons por nome científico? Os táxons predefinidos (Desconhecido, Não listado) ficam no final.',
      },
      vernacularLanguages: {
        confirmDeleteWithNames:
          'Remover o idioma {{language}}? {{count}} nome(s) vernáculo(s) neste idioma será(ão) excluído(s).\n$t(common.cantUndoWarning)',
        confirmDelete: 'Remover o idioma {{language}}?',
        empty: 'Nenhum idioma',
        info: 'Idiomas dos nomes vernáculos dos táxons. Um idioma usado por nomes vernáculos publicados não pode ser removido; os não publicados são excluídos com ele.',
        title: 'Idiomas vernáculos',
      },
      taxonEditor: {
        addVernacularName: 'Adicionar nome',
        deleteVernacularName: 'Excluir nome',
        vernacularNamePublished: 'Nome publicado: pode ser renomeado, mas não excluído',
        codePublished: 'O código de um táxon publicado não pode ser alterado',
        position: 'Posição',
        title: 'Táxon',
        titleNew: 'Novo táxon',
        vernacularNames: 'Nomes vernáculos',
      },
    },
    taxaCount: 'Contagem de táxons',
    vernacularNameLabel: 'Rótulo do nome vernacular',
  },
  categoryList: {
    batchImport: 'Importar categorias em lote (de ZIP)',
    batchImportCompleteSuccessfully: `{{importedCategories}} categorias importadas com sucesso!
  {{insertedCategories}} novas
  {{updatedCategories}} atualizadas`,
    cloneFromAnotherSurvey: {
      title: 'Clonar categoria de outro inquérito',
      sourceSurvey: 'Inquérito de origem',
      sourceCategory: 'Categoria de origem',
      loadingSurveys: 'A carregar inquéritos...',
      noSurveysAvailable: 'Nenhum inquérito disponível',
      selectSurveyFirst: 'Selecione primeiro um inquérito',
      loadingCategories: 'A carregar categorias...',
      noCategoriesAvailable: 'Nenhuma categoria disponível no inquérito selecionado',
    },
    itemsCount: 'Contagem de itens',
    structure: 'Estrutura',
    types: {
      flat: 'Plano',
      hierarchical: 'Hierárquico',
      reportingData: 'Dados de reporte',
      geoPackage: 'GeoPackage',
      samplingPointData: 'Dados de Ponto Amostral',
    },
  },
  itemImages: {
    title: 'Imagens',
    add: 'Adicionar imagem',
    addHint:
      'Clique, arraste ou cole uma imagem (JPEG, PNG ou WebP). Ela é redimensionada automaticamente antes do envio.',
    caption: 'Legenda',
    credit: 'Créditos',
    creditPlaceholder: 'Fotógrafo, licença...',
    delete: 'Excluir imagem',
    deleteConfirm: 'Excluir esta imagem?',
    download: 'Baixar imagem',
    enlarge: 'Clique para ampliar',
    errors: {
      formatNotSupported: 'Formato não suportado: use JPEG, PNG ou WebP (fotos HEIC devem ser convertidas primeiro)',
      maxCountReached: 'Número máximo de imagens atingido ({{maxCount}})',
      originalTooBig: 'O arquivo é muito grande ({{size}}): o máximo é {{maxSize}}',
      readError: 'Não foi possível ler a imagem',
    },
    maxCount: 'Máx. imagens por item',
    pictureType: 'Tipo de imagem',
    pictureTypes: {
      wholePlant: 'Árvore / planta inteira',
      leaf: 'Folha',
      bark: 'Casca',
      flower: 'Flor',
      fruit: 'Fruto',
      seed: 'Semente',
      general: 'Geral',
      detail: 'Detalhe',
      other: 'Outro',
    },
    quality: 'Qualidade da imagem',
    qualities: {
      standard: 'Padrão (1280 px, ~200 KB)',
      compact: 'Compacta (800 px, ~80 KB)',
    },
    settingsTitle: 'Imagens dos itens',
    uploading: 'Enviando imagem...',
    viewerTitle: 'Imagens de {{item}}',
  },
  categoryEdit: {
    importTemplate: {
      templateTypeInfo:
        'Específico: as colunas desta categoria (seus níveis, os idiomas do levantamento e suas propriedades extras). Genérico: colunas de exemplo (três níveis e algumas propriedades extras) para adaptar a qualquer categoria. Dados de pontos de amostragem: colunas de exemplo dos dados de pontos de amostragem (três níveis e as coordenadas de localização), sem imagens.',
      templateTypes: {
        generic: 'Genérico',
        samplingPointData: 'Dados de pontos de amostragem',
        specific: 'Específico desta categoria',
      },
    },
    header: 'Categoria',
    nameDuplicateNotSaved:
      'O nome "{{name}}" já é usado por outra categoria, por isso não foi guardado: altere-o antes de sair do editor.',
    addLevel: 'Adicionar nível',
    categoryName: 'Nome da categoria',
    cantBeDeleted: `$t(common.cantBeDeletedUsedItem, {'item': 'categoria'})`,
    cantBeDeletedLevel: `$t(common.cantBeDeletedUsedItem, {'item': 'nível de categoria'})`,
    confirmDelete: 'Excluir a categoria {{categoryName}}?\n$t(common.cantUndoWarning)',
    confirmDeleteEmptyCategory: 'A categoria está **vazia** e será excluída. Continuar?',
    confirmDeleteLevel: `Excluir o nível de categoria '{{levelName}}' com todos os itens?\n$t(common.cantUndoWarning)`,
    confirmDeleteItem: `Excluir o item?

$t(common.cantUndoWarning)`,
    confirmDeleteItemWithChildren: `Excluir o item com todos os filhos?

$t(common.cantUndoWarning)`,
    convertToReportingDataCategory: {
      buttonLabel: 'Converter para dados de reporte',
      confirmMessage: `Converter esta categoria em uma categoria de dados de reporte?

    Os níveis serão renomeados para level_1, level_2... level_N e uma propriedade extra 'area' será adicionada aos itens.`,
    },
    convertToSimpleCategory: {
      confirmMessage: `Converter esta categoria de dados de reporte em uma categoria simples?`,
    },
    convertToSamplingPointDataCategory: {
      buttonLabel: 'Converter para Dados de Ponto Amostral',
      confirmMessage: `Converter esta categoria na categoria de Dados de Ponto Amostral?

A categoria será renomeada para '${samplingPointDataCategoryName}' e uma propriedade extra '${locationItemExtraDefName}' será adicionada aos itens.`,
    },
    convertToGeoPackageCategory: {
      buttonLabel: 'Converter para categoria GeoPackage',
      confirmMessage: `Converter esta categoria em uma categoria GeoPackage?

Uma propriedade extra '${locationItemExtraDefName}' será adicionada aos itens.`,
    },
    convertGeoPackageCategoryToSimple: {
      buttonLabel: 'Converter para categoria simples',
      confirmMessage: `Converter esta categoria GeoPackage em uma categoria simples?

A propriedade extra '${locationItemExtraDefName}' será desbloqueada, podendo ser renomeada, ter seu tipo alterado ou ser excluída como qualquer outra propriedade extra. Os dados não serão afetados.`,
    },
    convertSamplingPointDataCategoryToSimple: {
      buttonLabel: 'Converter para categoria simples',
      confirmMessage: `Converter esta categoria de Dados de Ponto Amostral em uma categoria simples?

O nome da categoria será apagado (você precisará dar um novo nome a ela), e a propriedade extra '${locationItemExtraDefName}' será desbloqueada, podendo ser renomeada, ter seu tipo alterado ou ser excluída como qualquer outra propriedade extra. Os dados não serão afetados.`,
    },
    geoPackageCategory: 'Esta categoria tem capacidades geográficas',
    geoPackageCategoryInfo: `Esta categoria possui uma propriedade extra chamada '${locationItemExtraDefName}', que permite exportá-la como um arquivo GeoPackage.`,
    samplingPointDataCategoryType: 'Esta é a categoria de Dados de Ponto Amostral',
    samplingPointDataCategoryTypeInfo: `Esta é uma categoria predefinida para dados de ponto amostral. Ela possui uma propriedade extra chamada '${locationItemExtraDefName}', que permite exportá-la como um arquivo GeoPackage.`,
    samplingPointDataCategoryLocationMissing: `A propriedade extra '${locationItemExtraDefName}' está ausente`,
    createCategory: {
      dialogTitle: 'Nova categoria',
      menuLabel: 'Adicionar categoria',
      simple: 'Categoria simples',
      otherTypes: 'Mais tipos de categoria',
    },
    createSamplingPointDataCategory: {
      buttonLabel: 'Categoria de Dados de Ponto Amostral',
      description:
        'Categoria predefinida para dados de ponto amostral, incluindo um campo de localização para cada item.',
      message: `Criar uma nova categoria de Dados de Ponto Amostral?

Uma propriedade extra '${locationItemExtraDefName}' será adicionada aos itens.`,
    },
    createGeoPackageCategory: {
      buttonLabel: 'Categoria com capacidades geográficas',
      description:
        'Adiciona um campo de localização aos itens, para que a categoria possa ser exportada como um arquivo GeoPackage.',
      message: `Criar uma nova categoria com capacidades geográficas?

Uma propriedade extra '${locationItemExtraDefName}' será adicionada aos itens.`,
    },
    deleteItem: 'Excluir item',
    level: {
      title: 'Nível {{levelPosition}}',
      noItemsDefined: 'Nenhum item definido',
      selectItemFromPreviousLevel: 'Selecione um item do nível anterior',
    },

    importSummary: {
      columnTypeImage: 'Imagem {{index}}',
      imagesInfo:
        '{{count}} arquivos de imagem encontrados no arquivo ZIP: as imagens dos itens serão substituídas pelas do arquivo (itens com as colunas de imagem vazias não terão imagens).',
      imagesInfoNoColumns: 'O arquivo ZIP não tem colunas de imagem: as imagens dos itens serão mantidas.',
      columns: 'Coluna',
      columnTypeSummary: 'Nível {{level}} $t(categoryEdit.importSummary.columnType.{{type}})',
      columnTypeExtra: '$t(extraProp.label)',
      columnTypeDescription: 'Descrição ({{language}})',
      columnTypeLabel: 'Rótulo ({{language}})',
      columnType: {
        code: 'code',
        description: 'descrição',
        label: 'rótulo',
        extra: '$t(extraProp.label)',
      },
      dataType: 'Tipo de dado',
      title: 'Resumo da importação de categoria',
    },
    reportingData: 'Dados de reporte',
    exportToGeoPackage: 'Exportar para GeoPackage',
    exportToGeoPackageSkippedItems: '{{count}} item(ns) sem localização válida foram ignorados.',
    generateSamplingPointDataWhisp: {
      buttonLabel: 'Gerar análise Whisp',
      confirmMessage: `Gerar a análise Whisp para todos os pontos amostrais?

- cada ponto amostral com uma localização será enviado ao Open Foris Whisp para a análise
- os resultados serão combinados com os dados dos pontos amostrais e armazenados na categoria '${samplingPointDataWhispCategoryName}'
- se a categoria '${samplingPointDataWhispCategoryName}' já existir, o seu conteúdo será substituído
- a análise é executada em segundo plano e pode levar vários minutos, dependendo do número de pontos amostrais`,
    },
  },
}
