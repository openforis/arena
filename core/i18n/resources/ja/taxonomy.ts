export default {
  cantBeDeleted: `$t(common.cantBeDeletedUsedItem, {'item': '分類体系'})`,
  cloneFromAnotherSurvey: {
    title: '別の調査から分類体系を複製',
    sourceSurvey: '複製元の調査',
    sourceTaxonomy: '複製元の分類体系',
    loadingSurveys: '調査を読み込み中...',
    noSurveysAvailable: '利用可能な調査がありません',
    selectSurveyFirst: '先に調査を選択してください',
    loadingTaxonomies: '分類体系を読み込み中...',
    noTaxonomiesAvailable: '選択した調査に利用可能な分類体系がありません',
  },
  confirmDelete: '分類体系{{taxonomyName}}を削除しますか？\n$t(common.cantUndoWarning)',
  createTaxonomy: {
    dialogTitle: '新しい分類体系',
  },
  edit: {
    nameDuplicateNotSaved:
      '名前「{{name}}」は別の分類体系ですでに使用されているため、保存されていません。エディターを閉じる前に変更してください。',
    taxonomyListName: '分類体系リスト名',
    taxaNotImported: 'インポートされなかった分類群',
    family: '科',
    genus: '属',
    scientificName: '$t(surveyForm:nodeDefTaxon.scientificName)',
    synonym: '異名/ラテン語名',
    importMissingPublishedTaxa:
      'インポートファイルに見つからなかった公開済み分類群：{{count}}件（変更せず、インポートされた分類群の後に配置）。コード：{{codes}}',
    importMissingPublishedTaxaTruncated: '$t(taxonomy:edit.importMissingPublishedTaxa)（他{{extra}}件）',
    addTaxon: '分類群を追加',
    deleteTaxonConfirm: '分類群 {{code}} - {{scientificName}} を削除しますか？\n$t(common.cantUndoWarning)',
    filterTaxa: 'フィルター',
    filterTaxaInfo:
      'コード、科、属、学名または一般名に入力したテキストを含む分類群のみを表示します（大文字と小文字は区別しません）。フィルター中は分類群を上下に移動できません。分類群フォームの位置を使用してください。',
    noTaxaMatchingFilter: 'フィルターに一致する分類群はありません',
    importTemplate: {
      templateTypeInfo:
        '固有：この分類体系の列（一般名の言語と追加プロパティ）。汎用：任意の分類体系に合わせて調整できる例の列（シノニム、いくつかの一般名の言語と追加プロパティ）。',
      templateTypes: {
        generic: '汎用',
        specific: 'この分類体系に固有',
      },
    },
    sortTaxa: '並べ替え',
    sortTaxaBy: {
      code: 'コード順',
      scientificName: '学名順',
    },
    sortTaxaConfirm: {
      code: 'すべての分類群をコード順に並べ替えますか？既定の分類群（不明、リスト外）は最後に残ります。',
      scientificName: 'すべての分類群を学名順に並べ替えますか？既定の分類群（不明、リスト外）は最後に残ります。',
    },
    vernacularLanguages: {
      confirmDeleteWithNames:
        '言語 {{language}} を削除しますか？この言語の一般名{{count}}件が削除されます。\n$t(common.cantUndoWarning)',
      confirmDelete: '言語 {{language}} を削除しますか？',
      empty: '言語がありません',
      info: '分類群の一般名の言語。公開済みの一般名で使用されている言語は削除できません。未公開の一般名は言語と一緒に削除されます。',
      title: '一般名の言語',
    },
    taxonEditor: {
      addVernacularName: '名前を追加',
      deleteVernacularName: '名前を削除',
      vernacularNamePublished: '公開済みの名前：変更はできますが削除はできません',
      codePublished: '公開済みの分類群のコードは変更できません',
      position: '位置',
      title: '分類群',
      titleNew: '新しい分類群',
      vernacularNames: '一般名',
    },
  },
  header: '分類体系',
  taxaCount: '分類群の数',
  vernacularNameLabel: '通称名ラベル',
}
