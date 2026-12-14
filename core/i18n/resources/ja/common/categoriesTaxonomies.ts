import {
  locationItemExtraDefName,
  samplingPointDataCategoryName,
  samplingPointDataWhispCategoryName,
} from '@core/survey/category'

export default {
  taxonomy: {
    header: '分類体系',
    createTaxonomy: {
      dialogTitle: '新しい分類体系',
    },
    cantBeDeleted: `$t(common.cantBeDeletedUsedItem, {'item': '分類体系'})`,
    confirmDelete: '分類体系{{taxonomyName}}を削除しますか？\n$t(common.cantUndoWarning)',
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
      importMissingPublishedTaxaTruncated: '$t(taxonomy.edit.importMissingPublishedTaxa)（他{{extra}}件）',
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
    taxaCount: '分類群の数',
    vernacularNameLabel: '通称名ラベル',
  },
  categoryList: {
    batchImport: 'カテゴリを一括インポート（ZIPから）',
    batchImportCompleteSuccessfully: `{{importedCategories}}件のカテゴリをインポートしました！
新規：{{insertedCategories}}件
更新：{{updatedCategories}}件`,
    cloneFromAnotherSurvey: {
      title: '別の調査からカテゴリを複製',
      sourceSurvey: '複製元の調査',
      sourceCategory: '複製元のカテゴリ',
      loadingSurveys: '調査を読み込み中...',
      noSurveysAvailable: '利用可能な調査がありません',
      selectSurveyFirst: '先に調査を選択してください',
      loadingCategories: 'カテゴリを読み込み中...',
      noCategoriesAvailable: '選択した調査に利用可能なカテゴリがありません',
    },
    itemsCount: '項目数',
    structure: '構造',
    types: {
      flat: 'フラット',
      hierarchical: '階層',
      reportingData: 'レポートデータ',
      geoPackage: 'GeoPackage',
      samplingPointData: '抽出地点データ',
    },
  },
  itemImages: {
    title: '画像',
    add: '画像を追加',
    addHint:
      'クリック、ドロップ、または貼り付けで画像を追加します（JPEG、PNG、WebP）。アップロード前に自動的にリサイズされます。',
    caption: 'キャプション',
    credit: 'クレジット',
    creditPlaceholder: '撮影者、ライセンス...',
    delete: '画像を削除',
    deleteConfirm: 'この画像を削除しますか？',
    download: '画像をダウンロード',
    enlarge: 'クリックして拡大',
    errors: {
      formatNotSupported:
        'サポートされていない形式です：JPEG、PNG、WebP を使用してください（HEIC 写真は先に変換してください）',
      maxCountReached: '画像の最大数に達しました（{{maxCount}}）',
      originalTooBig: 'ファイルが大きすぎます（{{size}}）：最大は {{maxSize}} です',
      readError: '画像を読み込めませんでした',
    },
    maxCount: '項目あたりの最大画像数',
    pictureType: '画像の種類',
    pictureTypes: {
      wholePlant: '樹木 / 植物全体',
      leaf: '葉',
      bark: '樹皮',
      flower: '花',
      fruit: '果実',
      seed: '種子',
      general: '全般',
      detail: '詳細',
      other: 'その他',
    },
    quality: '画像品質',
    qualities: {
      standard: '標準（1280 px、約 200 KB）',
      compact: 'コンパクト（800 px、約 80 KB）',
    },
    settingsTitle: '項目の画像',
    uploading: '画像をアップロード中...',
    viewerTitle: '{{item}} の画像',
  },
  categoryEdit: {
    importTemplate: {
      templateTypeInfo:
        '固有：このカテゴリの列（レベル、調査の言語、追加プロパティ）。汎用：任意のカテゴリに合わせて調整できる例の列（3つのレベルといくつかの追加プロパティ）。サンプリングポイントデータ：サンプリングポイントデータの例の列（3つのレベルと位置座標）、画像なし。',
      templateTypes: {
        generic: '汎用',
        samplingPointData: 'サンプリングポイントデータ',
        specific: 'このカテゴリに固有',
      },
    },
    header: 'カテゴリ',
    nameDuplicateNotSaved:
      '名前「{{name}}」は別のカテゴリですでに使用されているため、保存されていません。エディターを閉じる前に変更してください。',
    addLevel: 'レベルを追加',
    categoryName: 'カテゴリ名',
    cantBeDeleted: `$t(common.cantBeDeletedUsedItem, {'item': 'カテゴリ'})`,
    cantBeDeletedLevel: `$t(common.cantBeDeletedUsedItem, {'item': 'カテゴリレベル'})`,
    confirmDelete: 'カテゴリ{{categoryName}}を削除しますか？\n$t(common.cantUndoWarning)',
    confirmDeleteEmptyCategory: 'このカテゴリは**空**のため削除されます。続行しますか？',
    confirmDeleteLevel: `カテゴリレベル「{{levelName}}」をすべての項目とともに削除しますか？\n$t(common.cantUndoWarning)`,
    confirmDeleteItem: `この項目を削除しますか？

$t(common.cantUndoWarning)`,
    confirmDeleteItemWithChildren: `この項目をすべての子項目とともに削除しますか？

$t(common.cantUndoWarning)`,
    convertToReportingDataCategory: {
      buttonLabel: 'レポートデータに変換',
      confirmMessage: `このカテゴリをレポートデータカテゴリに変換しますか？

レベルはlevel_1、level_2...level_Nに名前が変更され、項目に追加の「area」プロパティが追加されます。`,
    },
    convertToSimpleCategory: {
      confirmMessage: `このレポートデータカテゴリを単純カテゴリに変換しますか？`,
    },
    convertToSamplingPointDataCategory: {
      buttonLabel: '抽出地点データに変換',
      confirmMessage: `このカテゴリを抽出地点データカテゴリに変換しますか？

カテゴリ名は「${samplingPointDataCategoryName}」に変更され、項目に「${locationItemExtraDefName}」の追加プロパティが追加されます。`,
    },
    convertToGeoPackageCategory: {
      buttonLabel: 'GeoPackageカテゴリに変換',
      confirmMessage: `このカテゴリをGeoPackageカテゴリに変換しますか？

項目に「${locationItemExtraDefName}」の追加プロパティが追加されます。`,
    },
    convertGeoPackageCategoryToSimple: {
      buttonLabel: '単純カテゴリに変換',
      confirmMessage: `このGeoPackageカテゴリを単純カテゴリに変換しますか？

「${locationItemExtraDefName}」の追加プロパティのロックが解除され、他の追加プロパティと同様に名前変更・型変更・削除ができるようになります。データ自体には影響しません。`,
    },
    convertSamplingPointDataCategoryToSimple: {
      buttonLabel: '単純カテゴリに変換',
      confirmMessage: `この抽出地点データカテゴリを単純カテゴリに変換しますか？

カテゴリ名はクリアされ（新しい名前を付ける必要があります）、「${locationItemExtraDefName}」の追加プロパティのロックが解除され、他の追加プロパティと同様に名前変更・型変更・削除ができるようになります。データ自体には影響しません。`,
    },
    geoPackageCategory: 'このカテゴリには位置情報機能があります',
    geoPackageCategoryInfo: `このカテゴリには「${locationItemExtraDefName}」という追加プロパティがあり、GeoPackageファイルとしてエクスポートできます。`,
    samplingPointDataCategoryType: 'これは抽出地点データカテゴリです',
    samplingPointDataCategoryTypeInfo: `これは抽出地点データ用の定義済みカテゴリです。「${locationItemExtraDefName}」という追加プロパティがあり、GeoPackageファイルとしてエクスポートできます。`,
    samplingPointDataCategoryLocationMissing: `追加プロパティ「${locationItemExtraDefName}」がありません`,
    createCategory: {
      dialogTitle: '新しいカテゴリ',
      menuLabel: 'カテゴリを追加',
      simple: '単純カテゴリ',
      otherTypes: 'その他のカテゴリタイプ',
    },
    createSamplingPointDataCategory: {
      buttonLabel: '抽出地点データカテゴリ',
      description: '各項目に位置情報フィールドを含む、抽出地点データ用の定義済みカテゴリです。',
      message: `新しい抽出地点データカテゴリを作成しますか？

項目に「${locationItemExtraDefName}」の追加プロパティが追加されます。`,
    },
    createGeoPackageCategory: {
      buttonLabel: '位置情報機能付きカテゴリ',
      description:
        '項目に位置情報フィールドを追加し、カテゴリをGeoPackageファイルとしてエクスポートできるようにします。',
      message: `新しい位置情報機能付きカテゴリを作成しますか？

項目に「${locationItemExtraDefName}」の追加プロパティが追加されます。`,
    },
    deleteItem: '項目を削除',
    level: {
      title: 'レベル{{levelPosition}}',
      noItemsDefined: '項目が定義されていません',
      selectItemFromPreviousLevel: '前のレベルから項目を選択してください',
    },

    importSummary: {
      columnTypeImage: '画像 {{index}}',
      imagesInfo:
        'ZIPファイルに {{count}} 個の画像ファイルが見つかりました: 項目の画像はファイルの画像に置き換えられます (画像列が空の項目には画像がなくなります)。',
      imagesInfoNoColumns: 'ZIPファイルに画像列がありません: 項目の画像は保持されます。',
      columns: '列',
      columnTypeSummary: 'レベル{{level}} $t(categoryEdit.importSummary.columnType.{{type}})',
      columnTypeExtra: '$t(extraProp.label)',
      columnTypeDescription: '説明（{{language}}）',
      columnTypeLabel: 'ラベル（{{language}}）',
      columnType: {
        code: 'コード',
        description: '説明',
        label: 'ラベル',
        extra: '$t(extraProp.label)',
      },
      dataType: 'データ型',
      title: 'カテゴリインポート概要',
    },
    reportingData: 'レポートデータ',
    exportToGeoPackage: 'GeoPackageにエクスポート',
    exportToGeoPackageSkippedItems: '有効な位置情報がないため{{count}}件の項目をスキップしました。',
    generateSamplingPointDataWhisp: {
      buttonLabel: 'Whisp分析を生成',
      confirmMessage: `すべての抽出地点についてWhisp分析を生成しますか？

- 位置情報を持つすべての抽出地点が分析のためにOpen Foris Whispに送信されます
- 結果は抽出地点データと結合され、カテゴリ'${samplingPointDataWhispCategoryName}'に保存されます
- カテゴリ'${samplingPointDataWhispCategoryName}'がすでに存在する場合、その内容は置き換えられます
- 分析はバックグラウンドで実行され、抽出地点の数によっては数分かかる場合があります`,
    },
  },
}
