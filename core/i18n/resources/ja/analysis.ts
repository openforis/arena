export default {
  chainView: {
    baseUnit: {
      confirmDelete: '基本単位を削除すると、すべての「面積ベース変数」の選択が解除されます。続行しますか？',
    },
    downloadSummaryJSON: '概要をダウンロード（JSON）',
    mauFile: {
      upload: 'MAU.zipをアップロード',
      download: 'MAU.zipをダウンロード',
      delete: 'MAU.zipを削除',
      confirmCycleAssociation: 'MAU.zipファイルは現在のサイクル（{{cycle}}）に関連付けられます。続けますか？',
      confirmReplace: 'このチェーンには既にMAU.zipファイルがアップロードされています。置き換えますか？',
      confirmDelete: 'このチェーンにアップロードされたMAU.zipファイルを削除しますか？',
      uploadComplete: 'MAU.zipファイルが正常にアップロードされました',
      deleteComplete: 'MAU.zipファイルが削除されました',
      invalidFileExtension: '.zipファイルを選択してください',
    },
    phase1Category: '第1段階カテゴリ',
    phase1CategoryInfo: '第1段階のサンプルを含むカテゴリを選択してください。',
    phase2JoinEntity: {
      label: '結合項目（第2段階）',
      info: '基本単位と第1段階カテゴリを結合するために使用する項目です。基本単位項目自体、またはその上位の項目のいずれかを指定します。',
    },
    phase2AsSamplingPointData: {
      label: '抽出地点データのリンクを使って結合',
      info: '第2段階項目のキーは、第1段階でも使用される同じ抽出地点データ（Sampling Point Data）テーブルから読み込まれます。',
    },
    phase1JoinAttribute: {
      label: '結合属性（第1段階）',
      info: '$t(analysis:chainView.phase1Category)テーブルの列（追加プロパティまたは「コード」）を選択してください。第2段階の結合項目との結合に使用されます。',
    },
    phase2JoinAttribute: {
      label: '結合属性（第2段階）',
      info: '第2段階項目の属性の中から、第1段階テーブルと結合する属性を選択してください。その値は、前述の第1段階の結合属性と照合されます。',
    },
    formLabel: '処理チェーンのラベル',
    formName: '処理チェーンの名前',
    nameDuplicateNotSaved:
      '名前「{{name}}」は別の処理チェーンで既に使用されているため、保存されていません。エディターを離れる前に変更してください。',
    createChain: {
      dialogTitle: '新しい処理チェーン',
    },
    basic: '基本',
    records: '記録',
    recordsInStepCount: '{{step}}：{{recordsCount}}',
    submitOnlyAnalysisStepDataIntoR: '分析ステップのデータのみをRStudioに送信',
    submitOnlySelectedRecordsIntoR: '選択した記録のみをRStudioに送信',
    includeEntitiesWithoutData: 'データのない項目を含める',
    cannotStartRStudio: {
      common: 'RStudioを起動できません',
      noRecords: '$t(analysis:chainView.cannotStartRStudio.common)：送信する記録がありません',
      surveyNotPublished: '$t(analysis:chainView.cannotStartRStudio.common)：先に調査を公開してください',
    },
    nonResponseBiasCorrection: '無回答バイアス補正',
    nonResponseBiasCorrectionInfo: `重み付けクラス調整法を実装するには、層カテゴリテーブルに追加の数値プロパティとして「design_psu」と「design_ssu」を追加してください`,
    pValue: 'P値',
    resultsBackFromRStudio: 'RStudioからの結果を取り込む',
    resultsBackFromRStudioInfo: `RStudioで計算された結果属性をArenaサーバーに取り込む場合はこのオプションを有効にしてください。
処理に時間がかかる場合があります。`,
    samplingDesign: 'サンプリング設計',
    samplingDesignDetails: 'サンプリング設計の詳細',
    samplingStrategyLabel: 'サンプリング戦略',
    samplingStrategy: {
      simpleRandom: '単純無作為抽出',
      systematic: '系統抽出',
      stratifiedRandom: '層別無作為抽出',
      stratifiedSystematic: '層別系統抽出',
      twoPhase: '二相抽出',
    },
    statisticalAnalysis: {
      header: '統計分析',
      entityToReport: 'レポート対象の項目',
      entityWithoutData: '項目{{name}}にはデータがありません',
      filter: 'フィルター（Rスクリプト）',
      reportingMethod: 'レポート方法',
      reportingMethods: {
        dimensionsCombined: 'ディメンションを組み合わせる',
        dimensionsSeparate: 'ディメンションを個別に表示',
      },
      reportingArea: '合計レポート面積（ha、任意）',
      reportingAreaInfo: `層別サンプリングの場合、層属性のカテゴリテーブル内で各層の面積を指定してください（列名「area」）`,
    },
    stratumAttribute: '層別属性',
    stratumAttributeInfo: 'サンプルの層別に使用する変数を選択してください。',
    stratumAttribute2ndPhaseInfo:
      '最終的な詳細サブサンプルを抽出する前に、第1段階サンプルをさらに層別する変数を選択してください。',
    postStratificationAttribute: '事後層別属性',
    areaWeightingMethod: '面積重み付け方法',
    clusteringEntity: 'クラスタリング項目',
    clusteringEntityInfo:
      '第一次抽出単位を定義する項目です。注：これはR surveyパッケージの枠組みにおけるクラスター分析にのみ使用されます。',
    clusteringOnlyVariances: '分散計算のみクラスタリングを使用',
    errorNoLabel: '処理チェーンには有効なラベルが必要です',
    dateExecuted: '実行日',
    deleteChain: '処理チェーンを削除',
    deleteConfirm: `この処理チェーンを削除しますか？

$t(common.cantUndoWarning)`,
    deleteComplete: '処理チェーンを削除しました',
    cloneFromAnotherSurvey: '別の調査から複製',
    cloneFromAnotherSurveyDialog: {
      title: '別の調査から処理チェーンを複製',
      sourceSurvey: '複製元の調査',
      sourceChain: '複製元の処理チェーン',
      entityCheck: '項目の互換性',
      entityMissing: '対象調査に存在しません',
      skipMissingEntities: '対象調査に存在しない項目の分析属性をスキップ',
      noAnalysisAttributes: 'この処理チェーンには分析属性がありません',
      cloneComplete: '処理チェーンを複製しました',
      missingEntities: '複製できません：以下の項目が対象調査に存在しません：{{entities}}',
    },
    cannotSelectNodeDefNotBelongingToCycles: `ノード定義「{{label}}」は、処理チェーンのすべてのサイクルに属していないため選択できません`,
    cannotSelectCycle: '一部のノード定義がこのサイクルに属していないため、このサイクルは選択できません',
    copyRStudioCode: `#### RStudio Serverを開こうとしています ####

##### OKボタンを押すと、以下のコマンドがクリップボードにコピーされます。 #####

###### RStudio Serverが開きます。RStudioコンソールが有効になったら、以下の行を貼り付けて実行し、処理チェーンのコードをインポートしてください： ######

{{rStudioCode}}
`,
    copyRStudioCodeLocal: `#### 処理チェーンをRStudioへ ####

###### OKボタンを押すと、以下のコマンドがクリップボードにコピーされます。 ######

###### 自分のマシンでRStudioを起動してください（'rstudioapi'パッケージがインストールされている必要があります）。 ######

###### RStudioコンソールが有効になったら、以下の行を貼り付けて実行し、処理チェーンのコードをインポートしてください： ######


{{rStudioCode}}

`,
    entities: {
      new: '仮想項目',
    },
    reportingDataCategory: 'カテゴリテーブル名',
    reportingDataAttribute: '{{level}}の属性',
    reportingDataTableAndJoinsWithAttributes: 'レポートデータテーブルと属性の結合',
    showSamplingAttributes: 'サンプリング属性を表示',
  },
  instancesView: {
    title: '$t(appModules.instances)',
    terminate: '終了',
    noSessionRunning: '実行中のRStudioセッションはありません。',
    noSessionRunningHint: '処理チェーンのRStudioボタンから開始できます。',
  },
  chain: {
    quantitative: '量的',
    categorical: 'カテゴリ',
    addQuantitative: '量的属性を追加',
    addCategorical: 'カテゴリ属性を追加',
    emptyNodeDefs: '$t(validationErrors:analysis.analysisNodeDefsRequired)',
    entityExcludedInRStudioScripts: 'この項目および関連するすべての結果変数はRStudioスクリプトから除外されます',
    entityWithoutData: '項目{{name}}にはデータがありません。$t(analysis:chain.entityExcludedInRStudioScripts)',
    entityNotInCurrentCycle:
      '項目{{name}}は選択中のサイクルでは利用できません。$t(analysis:chain.entityExcludedInRStudioScripts)',
    error: {
      invalidToken: '無効または期限切れのトークンです',
    },
  },
}
