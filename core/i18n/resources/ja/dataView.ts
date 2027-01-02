export default {
  charts: {
    downloadToPng: 'グラフをPNGでダウンロード',
    warning: {
      selectOneDimensionAndOneMeasure: 'グラフを表示するには、1つのディメンションと1つのメジャーを選択してください',
      selectAtLeast2NumericAttributes: 'グラフを表示するには、数値属性を2つ選択してください',
      tooManyItemsToShowChart: `グラフを表示するには項目数が多すぎます。
最大{{maxItems}}項目までです。
フィルターの追加など、クエリを絞り込んで項目数を減らしてください。
`,
      sampleRandomOnly:
        '全{{totalCount}}項目のうち、{{sampleSize}}項目のランダムサンプルを表示しています（外れ値は見つかりませんでした）。',
      sampleWithOutliers:
        '全{{totalCount}}項目のうち{{sampleSize}}項目を表示しています：外れ値{{outliersCount}}項目と、その他の項目からのランダムサンプル{{randomCount}}項目。',
      sampleOutliersOnly: '全{{totalCount}}項目のうち、最も極端な外れ値{{sampleSize}}項目を表示しています。',
    },
    type: {
      area: '面グラフ',
      bar: '棒グラフ',
      line: '折れ線グラフ',
      pie: '円グラフ',
      scatter: '散布図',
    },
  },
  dataExplorerView: {
    customAggregateFunction: {
      confirmDelete: 'このカスタム集計関数を削除しますか？',
      sqlExpression: 'SQL式',
    },
    editRecord: '記録を編集',
  },
  dataExport: {
    source: {
      label: 'ソース',
      allRecords: 'すべての記録',
      filteredRecords: '絞り込んだ記録のみ',
      selectedRecord: '選択した記録のみ',
      selectedRecord_other: '選択した{{count}}件の記録のみ',
    },
    title: 'データをエクスポート',
  },
  dataMatrixExport: {
    intro: `**{{entity}}** のデータを次のような表としてエクスポートします：

- 行属性の異なる値ごとに1つの**行**（例：種と階層の組み合わせごと）
- レコードごとに1つの**列**（キー（{{keys}}）で名前付け）
- セルには値属性の値（例：被度）

これは Turboveg、Juice、Synbiosys などの植生解析ツールで使用される形式です。`,
    layout: {
      dataMatrix: 'データマトリクス',
      info: '表：データエクスプローラーに表示される行と列。データマトリクス：種（または他の属性）ごとに1行、レコードごとに1列。Turboveg などの植生解析ツールで必要な形式です。',
      label: 'エクスポート形式',
      table: '表',
    },
    preview: 'プレビュー',
    previewRecord: 'レコード {{number}} の{{keys}}',
    recordKeys: 'レコード列の名前に使用するキー属性',
    recordKeysInfo:
      '各レコードが1つの列になり、列名は選択したキー属性の値から作られます（例：プロット番号のみ）。既定では、データエクスプローラーで選択したキー属性が使用され、選択されていない場合はすべてのキー属性が使用されます。少なくとも1つ必要です。',
    recordsAll:
      'すべてのレコードのデータがエクスポートされます。一部のみをエクスポートするには、データエクスプローラーでフィルターを設定してください。',
    recordsFiltered: 'データエクスプローラーの現在のフィルターに一致するデータのみがエクスポートされます。',
    rowAttribute: '行（分類群属性の名前、例：種）',
    rowAttributeInfo:
      'この属性の異なる値ごとに表の1行になります。未掲載の分類群はすべて同じコードを持つため、分類群属性は学名でエクスポートされます。',
    secondRowAttribute: '2番目の行属性、任意（例：階層）',
    secondRowAttributeInfo:
      '同じ種が1つのレコードに複数回現れる場合（例：異なる階層）に使用します。組み合わせごとに別の行になります。',
    valueAttribute: '値（例：被度）',
    valueAttributeInfo:
      'セルに表示される値です。コード属性はラベルではなくコードでエクスポートされます。1つのレコードで同じ行が異なる値で複数回現れる場合、セルにはすべての値が含まれます。',
  },
  dataQuery: {
    aggregateFunctionsOf: '{{name}} の集計関数',
    ai: {
      button: 'AIに質問',
      buttonTitle: 'AIを使って説明からクエリを生成',
      title: 'AIでクエリを生成',
      hint: '表示したいデータを説明してください。AIが項目、属性（またはディメンションとメジャー）、絞り込み条件、並べ替えを選択します。生成されたクエリを確認し、クエリ管理から保存できます。',
      placeholder: '例：樹種ごとの樹木の本数',
      generate: '生成',
      generating: '生成中…',
      replaceQueryConfirmMessage: '現在のクエリを生成されたクエリで置き換えますか？',
      suggestSummary: '名前と説明を提案',
      suggestSummaryFailed: 'クエリの名前と説明を提案できませんでした：{{message}}',
      suggestSummaryTitle: 'AIを使って、現在の選択内容に基づきクエリの名前・ラベル・説明を提案します',
      generatedSuccessfully:
        'クエリを生成しました：{{explanation}} 結果を確認し、残したい場合はクエリを保存してください。',
    },
    codeView: {
      codes: 'コード',
      codesAndLabels: 'コードとラベル',
      default: 'デフォルト',
      labels: 'ラベル',
      showAs: '{{name}} の表示形式',
    },
    customAggregateFunctions: 'カスタム集計関数…',
    deleteConfirmMessage: 'クエリ「{{name}}」を削除しますか？',
    displayType: {
      chart: 'グラフ',
      table: 'テーブル',
    },
    manageQueries: 'クエリを管理',
    mode: {
      aggregate: '集計',
      raw: '生データ',
      rawEdit: '生データ編集',
    },
    replaceQueryConfirmMessage: '現在のクエリを選択したクエリで置き換えますか？',
    showCodeLabels: 'コードのラベルを表示',
    showCodes: 'コードを表示',
    showTotalAndPercentage: '合計と割合を表示',
    total: '合計',
    viewOptions: '表示',
  },
  dataVis: {
    errorLoadingData: 'データの読み込み中にエラーが発生しました',
    noData: 'このクエリではデータが見つかりませんでした',
    noSelection: '左側のパネルから選択するか、「クエリを管理」から既存のクエリを選択してください',
  },
  editSelectedRecord: '選択した記録を編集',
  filterAttributes: '属性を絞り込み',
  filterAttributeTypes: '属性の種類で絞り込み',
  filterMessages: 'メッセージを絞り込み',
  filterRecords: {
    buttonTitle: '記録を絞り込み',
    expressionEditorHeader: '記録を絞り込む式',
  },
  invalidRecord: '無効な記録',
  mapView: {
    layersControl: {
      areasOfInterest: '関心領域',
      baseLayers: 'ベースレイヤー',
      inputData: '入力データ',
      preloadedLayers: 'プリロード済みレイヤー',
      samplingPointData: '抽出地点データ',
    },
    layersPanel: {
      markers: '{{count}}件のマーカー',
      markers_other: '{{count}}件のマーカー',
    },
  },
  messageTypeFilter: {
    valueRequired: '値が必須',
    valueInvalid: '値が無効',
    uniqueDuplicate: '値の重複',
    customValidation: 'カスタム検証',
    entityKeyDuplicate: '項目キーの重複',
    recordKeyDuplicate: '記録キーの重複',
    nodesCount: 'ノード数',
  },
  nodeDefsSelector: {
    hide: 'ノード定義セレクターを隠す',
    show: 'ノード定義セレクターを表示',
    nodeDefFrequency: `{{nodeDefLabel}}（頻度）`,
    searchPlaceholder: '変数名で検索',
  },
  recordDeleted_other: `{{count}}件の記録を削除しました！`,
  records: {
    clone: '複製',
    confirmDeleteRecord: `記録「{{keyValues}}」を削除しますか？`,
    confirmDeleteSelectedRecord_other: `選択した{{count}}件の記録を削除しますか？`,
    confirmMergeSelectedRecords: `### 選択した記録を1つに統合しますか？

- 記録「source（統合元）」が記録「target（統合先）」に統合されます：
  - 統合元：[{{sourceRecordKeys}}]、更新日時{{sourceRecordModifiedDate}}
  - 統合先：[{{targetRecordKeys}}]、更新日時{{targetRecordModifiedDate}}

- 統合を実行する前に、結果のプレビューが表示されます

- 統合を確定すると、**統合元の記録は削除されます**`,
    confirmUpdateRecordsStep: `選択した{{count}}件の記録を{{stepFrom}}から{{stepTo}}に移動しますか？`,
    confirmUpdateRecordOwner: `選択した記録の所有者を{{ownerName}}に変更しますか？`,
    confirmValidateAllRecords: `すべての記録を再検証しますか？\n\n数分かかる場合があります。`,
    deleteRecord: '記録を削除',
    demoteAllRecordsFromAnalysis: '分析 → クレンジング',
    demoteAllRecordsFromCleansing: 'クレンジング → 入力',
    editRecord: '記録を編集',
    exportList: '一覧をエクスポート',
    exportData: 'データをエクスポート',
    exportDataSummary: 'データ概要をエクスポート',
    exportSelectedRecordsArenaFormat: '選択した記録をエクスポート（Arena形式）',
    exportRecordDocx: '記録をエクスポート（Word）',
    filterPlaceholder: 'キーまたは所有者で絞り込み',
    merge: {
      label: '統合',
      confirmLabel: '統合を確定',
      confirmTooManyDifferencesMessage: `**差分が多すぎます**。
これらの記録は互いに大きく異なっているようです。
統合により多くの属性（約{{nodesUpdated}}個）が更新されます。
統合プレビューに進みますか？`,
      noChangesWillBeApplied: `統合先の記録には変更が適用されません。
統合を実行できません。`,
      performedSuccessfullyMessage: '記録の統合が完了しました！',
      previewTitle: '統合プレビュー（記録{{keyValues}}）',
    },
    noRecordsAdded: '記録が追加されていません',
    noRecordsAddedForThisSearch: '記録が見つかりません',
    noSelectedRecordsInStep: 'ステップ{{step}}に選択中の記録がありません',
    owner: '所有者',
    promoteAllRecordsToAnalysis: 'クレンジング → 分析',
    promoteAllRecordsToCleansing: '入力 → クレンジング',
    step: 'ステップ',
    updateRecordsStep: '記録のステップを更新',
    validateAll: 'すべて検証',
    formPreview: 'フォームをプレビュー',
    formPreviewInfo: '下書き（未公開）フォームをプレビュー：プレビューで入力したデータは保存されません',
    viewRecord: '記録を表示',
  },
  recordsClone: {
    title: '記録の複製',
    fromCycle: '複製元サイクル',
    toCycle: '複製先サイクル',
    confirmClone: `サイクル{{cycleFrom}}からサイクル{{cycleTo}}に記録を複製しますか？\n
（サイクル{{cycleTo}}にまだ存在しない記録のみが複製されます）`,
    startCloning: '複製を開始',
    cloneComplete: '複製が完了しました。{{cycleFrom}}から{{cycleTo}}へ{{recordsCloned}}件の記録を複製しました',
    error: {
      cycleToMissing: '「複製先サイクル」を選択してください',
      cycleToMustBeDifferentFromCycleFrom: '「複製先サイクル」は「複製元サイクル」と異なる必要があります',
    },
    source: {
      label: 'ソース',
      allRecords: 'サイクル{{cycleFrom}}のうち、サイクル{{cycleTo}}にまだ存在しないすべての記録',
      selectedRecords: '選択した{{selectedRecordsCount}}件の記録のみ',
    },
  },
  recordsSource: {
    label: 'ソース',
  },
  recordsUpdated: '{{count}}件の記録を更新しました！',
  rowNum: '行番号',
  selectedAttributes: '選択中の属性：',
  selectedDimensions: '選択中のディメンション',
  selectedMeasures: '選択中のメジャー',
  showValidationReport: '検証レポートを表示',
  sort: '並べ替え',
  sortableItemsInfo: 'ドラッグ＆ドロップで並べ替え',
  viewSelectedRecord: '選択した記録を表示',
}
