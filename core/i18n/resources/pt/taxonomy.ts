export default {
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
    importMissingPublishedTaxaTruncated: '$t(taxonomy:edit.importMissingPublishedTaxa) (+{{extra}} mais)',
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
}
