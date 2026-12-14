import {
  locationItemExtraDefName,
  samplingPointDataCategoryName,
  samplingPointDataWhispCategoryName,
} from '@core/survey/category'

export default {
  common: {
    active: '有効',
    add: '追加',
    advancedFunctions: '高度な機能',
    and: 'および',
    appName: 'Arena',
    appNameFull: '$t(common.openForis) Arena',
    apply: '適用',
    aggregateFunction: '集計関数',
    aggregateFunction_other: '集計関数',
    attribute: '属性',
    attribute_other: '属性',
    avg: '平均',
    ascending: '昇順',
    areaBased: '面積ベース',
    back: '戻る',
    baseUnit: '基本単位',
    cancel: 'キャンセル',
    cancelConfirm: `**保存されていない変更があります**。

無視してもよろしいですか？`,
    cantUndoWarning: 'この操作は取り消せません',
    cantBeDeletedUsedItem: 'この{{item}}は一部のノード定義で使用されているため削除できません',
    chain: '処理チェーン',
    chain_other: '処理チェーン',
    childrenEmpty: '少なくとも1つの子要素を定義してください',
    clear: 'クリア',
    clone: '複製',
    close: '閉じる',
    cloneFrom: '複製元',
    cnt: '件数',
    code: 'コード',
    collapse: '折りたたむ',
    confirm: '確認',
    convert: '変換',
    copy: 'コピー',
    createdWith: '作成元',
    createdWithApp: `$t(common.createdWith) {{app}}`,
    cycle: 'サイクル',
    cycle_other: 'サイクル',
    dateCreated: '作成日',
    dateLastModified: '最終更新日',
    delete: '削除',
    deleted: '削除しました！',
    descending: '降順',
    description: '説明',
    description_other: '説明',
    designerNotes: 'デザイナーノート',
    designerNotesInfo: `デザイナーノートは調査フォームデザイナーでのみ表示され、データ入力フォームには表示されません。`,
    details: '詳細',
    dimension: 'ディメンション',
    dimension_other: 'ディメンション',
    done: '完了',
    download: 'ダウンロード',
    draft: '下書き',
    edit: '編集',
    elapsed: '経過時間',
    email: 'メールアドレス',
    email_other: 'メールアドレス',
    emailSentConfirmation: `{{email}}宛にメールを送信しました。

    迷惑メールフォルダも確認するよう、相手に伝えてください。`,
    logoutServerNotReached:
      'サーバーに接続できなかったため、サーバー上のセッションが有効なままの可能性があります。共有のコンピューターでは、ブラウザーを閉じてください。',
    emailSentToSelfConfirmation: `{{email}}宛にメールが届いているはずです。

迷惑メールフォルダもご確認ください。`,
    empty: '空',
    entity: '項目',
    error: 'エラー',
    error_other: 'エラー',
    errorFound: '1件のエラーが見つかりました',
    errorFound_other: '{{count}}件のエラーが見つかりました',
    errorMessage: 'エラーメッセージ',
    errorMessage_other: 'エラーメッセージ',
    expand: '展開',
    expandCollapse: '$t(common.expand) / $t(common.collapse)',
    export: 'エクスポート',
    exportAll: 'すべてエクスポート',
    exportToCSV: 'CSVにエクスポート',
    exportToExcel: 'Excelにエクスポート',
    exportToExcelTooManyItems: 'Excelでエクスポートするには項目数が多すぎます。CSVエクスポートをご利用ください。',
    expression: '式',
    false: '誤',
    fetchError: 'データを読み込めませんでした: {{message}}',
    file: 'ファイル',
    file_other: 'ファイル',
    formContainsErrors: 'フォームにエラーがあります',
    formContainsErrorsCannotContinue: 'フォームにエラーがあります。続行する前に修正してください。',
    formContainsErrorsCannotSave: 'フォームにエラーがあります。保存する前に修正してください。',
    from: '開始',
    function: '関数',
    goToHomePage: 'ホームページへ',
    goToSurveys: '調査一覧へ',
    group: 'グループ',
    help: 'ヘルプ',
    hide: '隠す',
    hideValue: '値を非表示',
    id: 'id',
    import: 'インポート',
    importFromExcelOrCSVFile: 'Excel（.xlsx）またはCSVファイルからインポート',
    info: '情報',
    invalid: '無効',
    item: '項目',
    item_other: '項目',
    itemAlreadyAdded: '既に追加済みの項目です',
    label: 'ラベル',
    label_other: 'ラベル',
    language: '言語',
    language_other: '言語',
    leavePageConfirmMessage: `フォームに保存されていない変更があります。

このまま進むと、すべての変更が失われます。
続行しますか？`,
    local: 'ローカル',
    loading: '読み込み中...',
    lock: 'ロック',
    showValue: '値を表示',
    unlock: 'ロック解除',
    max: '最大',
    med: '中央値',
    manage: '管理',
    messages: 'メッセージ',
    measure: 'メジャー',
    measure_other: 'メジャー',
    measurePrevSteps: '前ステップのメジャー',
    measurePrevSteps_other: '前ステップのメジャー',
    min: '最小',
    moveUp: '上に移動',
    moveDown: '下に移動',
    name: '名前',
    new: '新規',
    next: '次へ',
    no: 'いいえ',
    noItems: `$t(common.no) $t(common.item_other)`,
    notification: '通知',
    notification_other: '通知',
    notSpecified: '---未指定---',
    orderBy: '並べ替え',
    of: '/',
    ok: 'OK',
    openForis: 'Open Foris',
    openForisShort: 'OF',
    openInNewWindow: '新しいウィンドウで開く',
    options: 'オプション',
    owner: '所有者',
    path: 'パス',
    pause: '一時停止',
    preview: 'プレビューモード',
    previous: '前へ',
    publish: '公開',
    publishConfirm: `#### 調査「{{survey}}」を公開しようとしています ####

###### 公開処理により、以下の情報は*完全に削除*されます ######
- 削除された言語に紐づくラベル
- 削除されたサイクルに紐づく記録
- 削除されたフォーム項目に紐づくデータ

###### 公開後は次のことができなくなります： ######
- フォーム項目を単一から複数へ、またはその逆に変更すること
- カテゴリ項目のコードを変更すること
- カテゴリ項目を削除すること
- 分類体系のコードを変更すること
- 分類群を削除すること

**続行してもよろしいですか？**`,
    publishRecordValuesUpdateConfirm: `#### 「{{survey}}」を公開すると、既存の入力データが更新されます ####

{{reasons}}

この操作により、既に入力されたデータが恒久的に変更または消去される可能性があります。

データを更新せずに公開したい場合は、下の「データ更新をスキップ」にチェックを入れてください（非推奨）。`,
    publishRecordValuesUpdateConfirmHeader: '既存の記録データが更新されます',
    publishRecordValuesUpdateConfirmOk: '公開してデータを更新',
    publishRecordValuesUpdateConfirmInputLabel: '確認のため、調査名「{{strongConfirmRequiredText}}」を入力してください',
    publishRecordValuesUpdateReasonAttributeChanged:
      '以下の属性が変更され、既存の記録内でその値が自動的に再計算されます：**{{attributeNames}}**。',
    publishRecordValuesUpdateReasonCategoryOrTaxonomyExtraPropChanged:
      '以下の属性は、変更されたカテゴリまたは分類体系の追加プロパティを使用しているため、既存の記録内でその値が再計算されます：**{{attributeNames}}**。',
    publishSkipDataUpdate: 'データ更新をスキップ',
    publishSkipDataUpdateConfirmOk: 'データ更新をスキップして公開',
    publishSkipDataUpdateImplications: 'データ更新をスキップすると、次のようになります：\n\n{{implications}}',
    publishSkipDataUpdateImplicationInconsistentData: '既存の記録が新しい調査定義と一致しなくなる場合があります',
    publishSkipDataUpdateImplicationStaleValues: '影響を受ける値は、手動で再入力するまで再計算されません',
    publishSkipDataUpdateImplicationChains: 'これらの属性を使用する処理チェーンが、古い結果を出力する可能性があります',
    raiseTicketInSupportForum: `問題が発生した場合は、<b>サポートフォーラム</b>に「arena」タグを付けてチケットを作成してください：$t(links.supportForum)`,
    record: '記録',
    record_other: '記録',
    remaining: '残り',
    remote: 'リモート',
    required: '必須',
    requiredField: '必須項目',
    reset: 'リセット',
    refresh: '更新',
    pressRefreshToReloadPage: 'ページを再読み込みするには「更新」を押してください。',
    resume: '再開',
    retry: '再試行',
    role: '役割',
    save: '保存',
    saveAndBack: '保存して戻る',
    saved: '保存しました！',
    samplingPolygon: 'サンプリングポリゴン',
    show: '表示',
    select: '選択',
    selectOne: '1つ選択...',
    selectAll: 'すべて選択',
    selected: '選択中',
    showLabels: 'ラベルを表示',
    showLabelsAndNames: 'ラベルと名前を表示',
    showNames: '名前を表示',
    sort: '並べ替え',
    sortAsc: '昇順で並べ替え',
    sortDesc: '降順で並べ替え',
    sortNone: '並べ替えを解除',
    srs: 'SRS',
    status: '状態',
    sum: '合計',
    test: 'テスト',
    to: '終了',
    totalItems: '合計項目数',
    true: '正',
    trySplittingFileIntoSmallerChunks: 'ファイルをより小さく分割してお試しください。',
    type: '種類',
    undefinedName: '未定義の名前',
    unique: '一意',
    upload: 'アップロード',
    uploadErrorConfirm: {
      message: `ファイルのアップロード中にエラーが発生しました：{{error}}\n
再試行しますか？`,
    },
    uploadFileChangedError: '選択したファイルは、選択後に変更されたようです。もう一度選択し直してください。',
    uploadingFile: 'ファイルをアップロード中（{{progressPercent}}%）',
    value: '値',
    view: '表示',
    warning: '警告',
    warning_other: '警告',
    yes: 'はい',
    date: {
      aMomentAgo: 'たった今',
      hour: '時間',
      hour_other: '時間',
      day: '日',
      day_other: '日',
      minute: '分',
      minute_other: '分',
      week: '週間',
      week_other: '週間',
      timeDiff: `{{count}} $t(common.date.{{unit}}, { 'count': {{count}} })前`,
    },
    paginator: {
      firstPage: '最初のページ',
      goToPage: 'ページへ移動',
      itemsPerPage: '1ページあたりの項目数',
      lastPage: '最後のページ',
      nextPage: '次のページ',
      page: 'ページ',
      previousPage: '前のページ',
    },
    table: {
      visibleColumns: '表示する列',
    },
  },
  confirm: {
    strongConfirmInputLabel: '確認のため、次のテキストを入力してください：**{{strongConfirmRequiredText}}**',
  },
  dropzone: {
    acceptedFilesMessage: '（受け付けるのは{{acceptedExtensions}}ファイルのみ、最大サイズは{{maxSize}}です）',
    error: {
      fileNotValid: '選択されたファイルは無効です',
      fileTooBig: '選択されたファイルが大きすぎます',
      invalidFileExtension: '無効なファイル拡張子です：{{extension}}',
    },
    message: 'ファイルをここにドラッグ＆ドロップするか、クリックして選択してください',
    selectedFile: '選択したファイル',
    selectedFile_other: '選択したファイル',
  },
  error: {
    pageNotFound: 'ページが見つかりません',
  },
  geo: {
    area: '面積',
    vertices: '頂点',
    perimeter: '周囲長',
  },
  files: {
    header: 'ファイル',
    missing: ' 見つからないファイル：{{count}}件',
    totalSize: '合計サイズ：{{size}}',
    fileName: 'ファイル名',
    fileSize: 'ファイルサイズ',
  },
  sidebar: {
    collapse: 'メニューを折りたたむ',
    expand: 'メニューを展開',
    logout: 'ログアウト',
    navigation: 'メインナビゲーション',
  },
  header: {
    theme: {
      label: 'テーマ',
      light: 'ライト',
      dark: 'ダーク',
      system: 'システム設定',
    },
    myProfile: 'マイプロフィール',
    qrCodeLoginDialog: {
      title: 'QRコードでArena Mobileにログイン',
      instructions: `1. モバイル端末で**Arena Mobile**アプリを起動
2. **設定**メニューに移動
3. **サーバーへの接続**を選択
4. **QRコードでログイン**を押す
5. この画面に表示されているQRコードをスキャン`,
      success: 'ログインに成功しました！',
      error: 'QRコードの生成中にエラーが発生しました：{{error}}',
    },
  },
  nodeDefsTypes: {
    integer: '整数',
    decimal: '小数',
    text: 'テキスト',
    date: '日付',
    time: '時刻',
    boolean: '真偽値',
    code: 'コード',
    coordinate: '座標',
    geo: '地理空間',
    taxon: '分類群',
    file: 'ファイル',
    entity: '項目',
  },

  // ====== App modules and views
  appModules: {
    home: 'ホーム',
    landing: 'ランディング',
    dashboard: 'ダッシュボード',
    surveyNew: '新規調査',
    surveys: '調査',
    templateNew: '新規テンプレート',
    templates: 'テンプレート',
    usersAccessRequest: 'ユーザーアクセス申請',
    collectImportReport: 'Collectインポートレポート',

    surveyInfo: '調査情報',
    designer: '調査',
    formDesigner: 'フォームデザイナー',
    surveyHierarchy: '階層構造',
    surveyDependencyTree: '依存関係ツリー',
    surveyCompare: '比較 / ファイルから更新',
    category: 'カテゴリ',
    categories: 'カテゴリ',
    nodeDef: 'ノード定義',
    taxonomy: '分類体系',
    taxonomies: '分類体系',

    data: 'データ',
    record: '$t(common.record)',
    records: '$t(common.record_other)',
    recordValidationReport: '記録検証レポート',
    explorer: 'エクスプローラー',
    map: '地図',
    charts: 'グラフ',
    export: 'データエクスポート',
    import: 'データインポート',
    validationReport: '検証レポート',
    formPreview: 'フォームのプレビュー',

    users: 'ユーザー',
    user: 'ユーザープロフィール',
    userPasswordChange: 'パスワードを変更',
    userInvite: 'ユーザーを招待',
    userNew: '新規ユーザー',
    usersSurvey: 'ユーザー一覧',
    userGroup: 'ユーザーグループ',
    userGroup_other: 'ユーザーグループ',
    userGroupNew: '新規ユーザーグループ',
    usersList: 'ユーザー一覧（全体）',
    user2FADevice: '2FA（二要素認証）デバイス',
    user2FADevice_other: '2FA（二要素認証）デバイス',
    user2FADeviceDetails: '$t(appModules.user2FADevice)',
    user2FADeviceList: '$t(appModules.user2FADevice_other)',

    analysis: '分析',
    chain: '処理チェーン',
    chain_other: '処理チェーン',
    virtualEntity: '仮想項目',
    entities: '仮想項目',
    virtualEntity_other: '$t(appModules.entities)',
    instances: 'RStudioセッション',

    message: 'メッセージ',
    message_other: '$t(common.messages)',

    systemAdmin: 'システム管理',
    systemDashboard: 'ダッシュボード',
    systemStatistics: '統計',
    appUsage: 'アプリの使用状況',
    jobMonitor: 'ジョブモニター',
    systemLogs: 'システムログ',
    authProviders: 'ログインプロバイダー',
    authProvider: 'ログインプロバイダー',

    help: 'ヘルプ',
    about: 'このアプリについて',
    changelog: '変更履歴',
    whatsNew: '新機能',
    messageNotifications: '通知',
    termsOfService: '利用規約',
    privacyPolicy: 'プライバシーポリシー',
    userManual: 'ユーザーマニュアル',
  },
  surveyDefsLoader: {
    requireSurveyPublish: 'このセクションは調査が公開されている場合のみ利用できます',
  },
  surveyDependencyTreeView: {
    dependencyTypesLabel: '依存関係の種類',
    dependencyTypes: {
      applicable: '適用性',
      defaultValues: 'デフォルト値',
      editable: '編集可能',
      fileName: 'ファイル名',
      itemsFilter: '項目フィルター',
      maxCount: '最大数',
      minCount: '最小数',
      parentCode: '親コード',
      validations: '検証ルール',
      visible: '表示',
    },
    selectAtLeastOneDependencyType: '少なくとも1つの依存関係の種類を選択してください',
    noDependenciesToDisplay: '表示する依存関係がありません',
  },
  designerView: {
    formPreview: 'フォームプレビュー',
  },
  recordView: {
    justDeleted: 'この記録は削除されたばかりです',
    sessionExpired: '記録のセッションの有効期限が切れました',
    errorLoadingRecord: '記録の読み込み中にエラーが発生しました：{{details}}',
    recordEditModalTitle: '記録：{{keyValues}}',
    recordNotFound: '記録が見つかりません',
    keyAttributeEditing: {
      lock: 'キー属性の編集をロック',
      unlock: 'キー属性の編集を許可',
    },
    qualifierAttributeEditing: {
      lock: 'グループ識別属性の編集をロック',
      unlock: 'グループ識別属性の編集を許可',
    },
  },
  dataExplorerView: {
    customAggregateFunction: {
      confirmDelete: 'このカスタム集計関数を削除しますか？',
      sqlExpression: 'SQL式',
    },
    editRecord: '記録を編集',
  },
  mapView: {
    changeMarkerColor: 'マーカーの色を変更',
    createRecord: '新規記録を作成',
    editRecord: '記録を編集',
    elevation: '標高（m）',
    location: '位置',
    locationEditInfo: '地図をダブルクリックするか、マーカーをドラッグして位置を更新してください',
    locationNotValidOrOutOfRange: '位置が無効か、UTMゾーンの範囲外です',
    locationUpdated: '位置を更新しました',
    samplingPointDataLayerName: '抽出地点データ - レベル{{level}}',
    samplingPointDataLayerNameLoading: '$t(mapView.samplingPointDataLayerName)（読み込み中...）',
    samplingPointItemPopup: {
      title: '抽出地点項目',
      levelCode: 'レベル{{level}}のコード',
    },
    selectedPeriod: '選択中の期間',
  },

  mapWorkspace: {
    scenes: {
      tab: 'Sentinel-2',
      title: 'Sentinel-2 シーン',
      menuSearch: '最近の Sentinel-2 シーンを検索…',
      intro:
        'Sentinel-2 L2A、10 m。静的な STAC GeoParquet インデックスからブラウザー内で検索し、各シーンのクラウド最適化 GeoTIFF から直接描画します。タイルサーバーは使いません。',
      area: {
        label: '範囲',
        view: '地図の表示範囲',
        plot: '選択したプロット',
        draw: '範囲を描く',
        drawAgain: 'もう一度描く',
      },
      period: {
        label: '期間',
        hint: '最大 6 か月前まで',
        months_other: '{{count}} か月',
      },
      maxCloud: '最大雲量',
      minCoverage: '最小カバー率',
      percent: '{{value}} %',
      chart: {
        title: '月ごとの晴天シーン',
        allMonths: 'すべての月',
        bar_other: '{{month}}: {{count}} シーン',
      },
      count_other: '{{count}} シーン',
      countInMonth_other: '{{month}} の {{count}} シーン',
      sort: {
        label: '並べ替え',
        newest: '新しい順',
        leastCloud: '雲が少ない順',
        mostCoverage: 'カバー率が高い順',
      },
      rowDetails: 'タイル {{tile}} · 雲量 {{cloud}} · カバー率 {{coverage}}',
      unknownValue: '–',
      thumbnailAlt: '{{date}} のシーンのプレビュー',
      addAsLayer: 'レイヤーとして追加',
      alreadyOnMap: '地図に追加済み',
      useAsBaseMap: 'ベースマップとして使用',
      loadingScene: 'シーンを読み込み中…',
      bands: {
        label: 'バンド',
        trueColour: 'トゥルーカラー（高速、1 ファイル）',
        falseColourVegetation: 'フォルスカラー、植生 (B8, B4, B3)',
        swir: '短波赤外 (B12, B8A, B4)',
        note: 'ほかのバンドの組み合わせはシーンごとに 3 つのファイルを読み込むため、表示に時間がかかります。',
      },
      bandsShort: {
        trueColour: 'トゥルーカラー',
        falseColourVegetation: 'フォルスカラー',
        swir: 'SWIR',
      },
      layerName: 'Sentinel-2 {{date}} · {{tile}} · {{bands}}',
      baseLayerName: '{{name}}（ベースマップ）',
      messages: {
        drawing: '地図上で向かい合う 2 つの角をクリックして範囲を描いてください。',
        noPlot: '周辺を検索するには、地図上のプロットのマーカーを開いてください。',
        noDrawnArea: 'その中を検索するには、地図上に四角形を描いてください。',
        tooLarge: '範囲が広すぎます。Sentinel-2 タイルが {{max}} 個以内になるまでズームインしてください。',
        outside: 'Sentinel-2 タイルは南緯 80° から北緯 84° までしかカバーしていません。',
        error: 'シーンのインデックスを読み込めませんでした。',
        retry: '再試行',
        searching_other: '{{count}} タイルを検索中…',
        empty: '条件に合うシーンがありません。雲量の上限を上げるか、期間を長くしてください。',
        layerError: 'シーンを表示できませんでした。',
      },
    },
    wms: {
      menuItem: 'WMS / WMTS サービスを追加…',
      title: 'WMS / WMTS サービスを追加',
      serviceUrl: 'サービス URL',
      serviceUrlPlaceholder: 'https://example.org/geoserver/wms',
      loadLayers: 'レイヤーを読み込む',
      loading: '読み込み中…',
      urlHint: 'WMS または WMTS の GetCapabilities URL、または {z}/{x}/{y} を含む XYZ タイルテンプレート',
      insecureUrlHint:
        'このサービスは http を使用しています。この https ページではブラウザがタイルをブロックすることがあります',
      layersCount: '{{count}} レイヤー',
      layersCount_other: '{{count}} レイヤー',
      webMercatorSupported: 'Web メルカトル対応',
      webMercatorMissing: 'Web メルカトルのレイヤーがありません',
      truncated: '最初の {{max}} レイヤーのみ表示しています',
      xyzSummary: 'XYZ タイルテンプレート · capabilities 不要',
      layersToAdd: '追加するレイヤー',
      layerNotWebMercator: 'Web メルカトルでは利用できません',
      addAs: '追加方法',
      addAsOverlay: 'オーバーレイレイヤー',
      addAsOverlayDescription: 'ベースマップの上に表示され、「レイヤー」タブに表示されます',
      addAsBaseMap: 'ベースマップ',
      addAsBaseMapDescription: 'ベースマップを置き換え、「ベースマップ」メニューに表示されます',
      displayName: '表示名',
      displayNameMultiple: '各レイヤーは独自のタイトルを保持します',
      imageFormat: '画像形式',
      formatPng: 'PNG（透過）',
      formatJpeg: 'JPEG（軽量）',
      opacity: '不透明度',
      attribution: '帰属表示',
      whoSeesIt: '表示対象',
      scopeSurvey: 'この調査の全員',
      scopeUser: '自分のみ',
      submitOverlays: 'オーバーレイを {{count}} 件追加',
      submitOverlays_other: 'オーバーレイを {{count}} 件追加',
      submitBaseMaps: 'ベースマップを {{count}} 件追加',
      submitBaseMaps_other: 'ベースマップを {{count}} 件追加',
      removeSelectedBaseMap: '選択中のカスタムベースマップを削除',
      hiddenForSession:
        '地図を開き直すまでレイヤーを非表示にしました。全員と共有されたレイヤーを削除できるのは調査を編集できるユーザーのみです',
      errors: {
        fetchLayersFailed: 'カスタム地図レイヤーを読み込めませんでした',
        loadFailed: 'このサービスのレイヤーを読み込めませんでした',
        saveFailed: 'レイヤーを保存できませんでした',
        removeFailed: 'レイヤーを削除できませんでした',
      },
    },
    toolbarLabel: '地図ツール',
    menus: {
      baseMap: 'ベースマップ',
      addData: 'データを追加',
      display: '表示',
      imagery: '衛星画像',
      tools: 'ツール',
    },
    addData: {
      uploadFile: 'KML、KMZ、Shapefileをアップロード…',
    },
    display: {
      showLocationMarkers: '位置マーカー',
      showMarkersLabels: 'マーカーのラベル',
      showUtmGrid: 'UTMグリッド',
      imageInterpretation: '画像判読',
      showSamplingPolygon: 'サンプリングポリゴン',
      showControlPoints: '管理点',
      showPlotReferencePoint: 'プロット基準点',
    },
    tools: {
      measureDistance: '距離を測定',
    },
    quick: {
      zoomToData: 'データにズーム',
      fullScreen: '全画面表示',
      exitFullScreen: '全画面表示を終了',
      noDataToZoom: 'ズームする地図上のデータがありません',
    },
    search: {
      label: '地図を検索',
      placeholderFull: '記録キーまたは座標',
      placeholderCompact: '座標',
      goTo: '{{coordinates}} へ移動',
      invalidCoordinates: '座標が範囲外です',
      noMatch: '一致する記録または座標がありません',
      coordinatesHint: '座標を入力してください（例: 41.9, 12.5）',
    },
    rail: {
      label: '地図パネル',
      close: 'パネルを折りたたむ',
      resize: 'パネルのサイズを変更',
      tabs: {
        layers: 'レイヤー',
        records: '記録',
        legend: '凡例',
      },
      titles: {
        records: '地図上の記録',
      },
      recordsEmpty: '記録を一覧表示するには、調査データのレイヤーを表示してください',
    },
    layers: {
      noSurveyData: 'この調査には地図に表示するデータがありません',
      groups: {
        custom: 'カスタム（WMS / WMTS）',
        scenes: 'Sentinel-2シーン',
        uploaded: 'アップロードしたファイル',
      },
      opacity: '{{name}} の不透明度',
      remove: '{{name}} を削除',
    },
    legend: {
      marker: '記録の位置',
      cluster: '近くの記録のグループ',
      samplingPolygon: 'サンプリングポリゴン',
      utmGrid: 'UTMグリッド',
      addedLayers: '追加したレイヤー',
    },
    status: {
      changeNotation: 'クリックして表記を変更',
      notations: {
        latLon: '緯度, 経度',
        dms: '度分秒',
        utm: 'UTM',
      },
      zoom: 'ズーム',
      scale: '縮尺',
      recordsInView_other: '表示中の記録 {{count}} 件',
    },
    upload: {
      unsupported: '対応していないファイルです。KML、KMZ、ZIP圧縮したShapefile、GeoJSONのいずれかを選択してください',
      tooLarge: 'ファイルが大きすぎます。最大 {{maxSize}} MB です',
      error: 'ファイルを読み込めませんでした: {{details}}',
    },
    measure: {
      measureArea: '面積を測定',
      barLabel: '測定',
      modes: {
        distance: '距離',
        area: '面積',
      },
      hint: 'クリックで点を追加、ダブルクリックで終了',
      units: '単位',
      unitOptions: {
        auto: '自動',
        m: 'メートル (m)',
        km: 'キロメートル (km)',
        m2: '平方メートル (m²)',
        ha: 'ヘクタール (ha)',
        km2: '平方キロメートル (km²)',
      },
      unitSymbols: {
        m: 'm',
        km: 'km',
        m2: 'm²',
        ha: 'ha',
        km2: 'km²',
      },
      perimeter: '周囲長 {{value}}',
      done: '完了',
    },
    screenshot: {
      quickButton: 'スクリーンショット',
      title: '地図のスクリーンショット',
      capture: '範囲',
      captureView: '現在の表示',
      capturePlot: 'プロットに合わせる',
      include: '含める',
      includeData: 'マーカーと計測',
      includeScale: '縮尺バーと方位記号',
      includeStamp: 'プロット、日付、座標、ベースマップ',
      saveTo: '保存先',
      targetRecord: 'プロットの記録に添付',
      targetRecordHint: '画像属性に保存されます',
      targetFile: 'ダウンロードのみ',
      targetFileHint: 'このコンピューターのPNGファイル',
      plot: 'プロットの記録',
      attribute: '画像属性',
      fileName: 'ファイル名',
      mobileNote:
        'プロットの画像属性のみが表示されます。現地チームは記録を端末にダウンロードすると、Arena Mobileでこの画像を見られます。',
      noPlots:
        '地図の表示範囲にプロットがありません。画像をプロットの記録に添付するには、レイヤータブで位置のレイヤーを表示し、地図をプロットまで移動してください。',
      noImageAttributes:
        'このプロットには画面キャプチャを許可する編集可能な画像属性がありません（フォームデザイナーで「マップビューでの画面キャプチャの保存を許可」を有効にしてください）。',
      previewLoading: 'プレビューを準備しています…',
      previewAlt: '地図のスクリーンショットのプレビュー',
      alsoDownload: 'ダウンロードもする',
      downloadPng: 'PNGをダウンロード',
      saving: '保存しています…',
      replace: '置き換える',
      keep: '現在の画像を残す',
      confirmReplace: 'この属性にはすでに画像「{{fileName}}」があります。スクリーンショットで置き換えますか？',
      saved:
        'スクリーンショットを{{plot}} › {{attribute}}に保存しました。現地チームは次回の記録ダウンロードで受け取ります。',
      savedPending:
        'スクリーンショットを{{plot}}に送信しました。記録はまだ更新中です。しばらくしてから確認してください。',
      notices: {
        mapHidden:
          'この画面では地図が隠れています。サイドパネルを閉じるかウィンドウを広げてから、もう一度お試しください。',
        tilesMissing: '省略された地図タイル（サーバーが許可していないか、読み込まれませんでした）：{{count}}',
        equalEarth:
          'Equal Earthのベースマップはキャプチャできません。ベースマップメニューで別のベースマップを選んでください。',
      },
      errors: {
        captureFailed: '地図をキャプチャできませんでした：{{details}}',
        cannotEditRecord: 'この記録を編集できません（または調査が公開されていません）。',
        fileTooLarge: '画像は{{size}} MBで、この属性で許可されている{{limit}} MBを超えています。',
        quotaExceeded: 'この調査にはファイル用の空き容量が足りません。',
        plotNotFound: '記録にプロットが見つかりません。削除された可能性があります。',
        saveFailed: 'スクリーンショットは保存されませんでした：{{details}}',
        fileNameRequired: 'ファイル名を入力してください。',
        rowNotConfirmed:
          '画像用の新しい行が時間内に確認されなかったため、スクリーンショットは保存されませんでした。もう一度試す前に記録を確認してください。',
        notApplicable: '画像を追加できません。この区画では属性が適用対象外です。',
        clearsOtherValues:
          'スクリーンショットは保存されませんでした。追加すると記録内の他の項目の値が消去されます。代わりに記録エディタから追加してください。',
      },
    },
  },

  samplingPolygonOptions: {
    circle: '円',
    controlPointOffsetEast: '基準点オフセット（東方向、m）',
    controlPointOffsetNorth: '基準点オフセット（北方向、m）',
    lengthLatitude: '緯度方向の長さ（m）',
    lengthLongitude: '経度方向の長さ（m）',
    numberOfControlPoints: '管理点の数',
    numberOfPointsEast: '東方向の管理点数',
    numberOfPointsNorth: '北方向の管理点数',
    offsetEast: 'オフセット（東方向、m）',
    offsetNorth: 'オフセット（北方向、m）',
    radius: '半径（m）',
    rectangle: '長方形',
    samplingPolygon: 'サンプリングポリゴン',
    shape: '形状',
  },

  surveysView: {
    chains: '処理チェーン',
    confirmUpdateSurveyOwner: `調査「{{surveyName}}」の所有者を「{{ownerName}}」に変更しますか？`,
    cycles: 'サイクル',
    datePublished: '公開日',
    editUserExtraProps: 'ユーザー追加プロパティを編集',
    editUserExtraPropsForSurvey: '調査「{{surveyName}}」のユーザー追加プロパティを編集',
    filter: '絞り込み',
    filterPlaceholder: '名前、ラベル、所有者で絞り込み',
    languages: '言語',
    nodes: 'ノード',
    noSurveysMatchingFilter: '指定した条件に一致する調査がありません',
    onlyOwn: '自分の調査のみ',
    records: '記録',
    recordsCreatedWithMoreApps: '複数のアプリで作成された記録：',
    status: {
      published: '公開済み',
      draft: '下書き',
      'published-draft': '公開済み/下書き',
    },
  },
  usersAccessRequestView: {
    status: {
      ACCEPTED: '承認済み',
      CREATED: '保留中',
      SELF_REGISTERED: 'セルフ登録',
    },
    acceptedBy: '承認者',
    dateAccepted: '承認日',
    createdSurvey: '作成された調査',
    registrationComplete: '登録完了',
    acceptRequest: {
      accept: '承認',
      acceptRequestAndCreateSurvey: '申請を承認して調査を作成',
      confirmAcceptRequestAndCreateSurvey:
        '**{{email}}**のアクセス申請を**{{role}}**として承認し、新しい調査**{{surveyName}}**を作成しますか？',
      error: 'アクセス申請の承認中にエラーが発生しました：{{error}}',
      requestAcceptedSuccessfully: 'アクセス申請を承認しました。$t(common.emailSentConfirmation)',
      surveyLabelInitial: '（必要に応じて調査名とラベルを変更してください）',
      surveyName: '調査名',
      newSurvey: '新しい調査',
      requestDetails: 'リクエストの詳細',
      template: 'テンプレート',
    },
  },
  userView: {
    scale: '拡大縮小',
    rotate: '回転',
    dragAndDrop: '上に画像をドロップするか、',
    upload: 'アップロード',
    remove: 'プロフィール画像を削除しますか？',
    sendNewInvitation: '招待を再送信',
    removeFromSurvey: '調査から削除',
    confirmRemove: '{{user}}の調査{{survey}}へのアクセスを取り消してもよろしいですか？',
    removeUserConfirmation: 'ユーザー{{user}}を調査{{survey}}から削除しました',
    maxSurveysUserCanCreate: 'ユーザーが作成できる調査の最大数',
    preferredUILanguage: {
      label: '優先ユーザー画面言語',
      auto: '自動検出（{{detectedLanguage}}）',
    },
    newPassword: 'パスワード',
    confirmPassword: 'パスワード（確認）',
    manageTwoFactorDevices: {
      label: '2FA（二段階認証）を管理',
      title: '二要素認証デバイスの管理',
    },
  },
  userPasswordChangeView: {
    changingPasswordForUser: 'パスワードを変更するユーザー：{{user}}',
    oldPassword: '現在のパスワード',
    newPassword: '新しいパスワード',
    confirmPassword: '新しいパスワード（確認）',
    changePassword: 'パスワードを変更',
    passwordChangedSuccessfully: 'パスワードを変更しました！',
    notAuthorizedToChangePasswordOfAnotherUser: '他のユーザーのパスワードを変更する権限がありません',
  },
  userInviteView: {
    confirmInviteSystemAdmin: 'ユーザー{{email}}をシステム管理者として招待しますか？',
    confirmInviteSystemAdmin_other: 'ユーザー{{email}}をシステム管理者として招待しますか？',
    emailSentConfirmationWithSkippedEmails: `$t(common.emailSentConfirmation)

    $t(userInviteView.skippedEmailsNotice)`,
    skippedEmailsNotice: `{{skppedEmailsCount}}件のアドレスをスキップしました（既にこの調査に招待済みです）：{{skippedEmails}}`,
    invalidEmailsWarning: `メールアドレス{{emails}}に到達できませんでした。存在しない可能性があります。以下のリストに残していますので、修正するか削除してから再度招待してください。`,
    invalidEmailsWarning_other: `メールアドレス{{emails}}に到達できませんでした。存在しない可能性があります。以下のリストに残していますので、修正または削除してから再度招待してください。`,
    groupPermissions: {
      label: '権限',
      systemAdmin: `
        <li>すべてのシステムアクセス権限</li>`,
      surveyManager: `
        <li>調査：
          <ul>
            <li>作成</li>
            <li>複製</li>
            <li>自分の調査を編集</li>
            <li>自分の調査を削除</li>
          </ul>
        </li>
        <li>ユーザー：
          <ul>
            <li>自分の調査にユーザーを招待</li>
          </ul>
        </li>
        $t(userInviteView.groupPermissions.dataAnalyst)`,
      surveyAdmin: `
        <li>調査：
          <ul>
            <li>複製</li>
            <li>自分の調査を編集</li>
            <li>自分の調査を削除</li>
          </ul>
        </li>
        <li>ユーザー：
          <ul>
            <li>自分の調査にユーザーを招待</li>
          </ul>
        </li>
        $t(userInviteView.groupPermissions.dataAnalyst)`,
      surveyEditor: `
        <li>調査：
          <ul>
            <li>自分の調査を編集</li>
          </ul>
        </li>
        $t(userInviteView.groupPermissions.dataAnalyst)`,
      dataAnalyst: `
        <li>データ：
          <ul>
            $t(userInviteView.groupPermissions.dataCleanserData)
            <li>地図ツールへのアクセス</li>
          </ul>
        </li>
        <li>分析：
          <ul>
            <li>すべてのツールへのフルアクセス権限</li>
          </ul>
        </li>`,
      dataCleanser: `
        <li>データ：
          <ul>
            $t(userInviteView.groupPermissions.dataCleanserData)
          </ul>
        </li>`,
      dataCleanserData: `
        $t(userInviteView.groupPermissions.dataEditorData)
        <li>データ検証ツールへのアクセス</li>
        <li>記録を「分析」フェーズへ提出</li>`,
      dataEditor: `
        <li>データ：
          <ul>$t(userInviteView.groupPermissions.dataEditorData)</ul>
        </li>`,
      dataEditorData: `
        <li>新規記録の追加（自分の調査）</li>
        <li>既存記録の編集（自分の調査）</li>
        <li>記録を「クレンジング」フェーズへ提出</li>`,
      surveyGuest: `
        <li>データ：
          <ul>
            <li>記録の閲覧（自分の調査）、編集は不可</li>
          </ul>
        </li>`,
    },
    messageOptional: 'メッセージ（任意）',
    messageInfo: `このメッセージはユーザーに送信されるメールに表示されます。
プレーンテキストまたはMarkdown記法（https://www.markdownguide.org）が使用できます。`,
    sendInvitation: '招待を送信',
    surveyNotPublishedWarning: `**警告**：調査は公開されていません。
      ユーザーを招待できるのは***$t(auth:authGroups.systemAdmin.label)***と***$t(auth:authGroups.surveyAdmin.label)***の役割のみです。
      それ以外の役割でユーザーを招待したい場合は、先に調査を公開してください。`,
    typeEmail: 'メールアドレスを入力し、追加ボタンを押してください',
  },
  user: {
    mapApiKeys: {
      title: '地図APIキー',
      mapProviders: {
        planet: 'Planet',
      },
      keyIsCorrect: 'このAPIキーは有効です',
      keyIsNotCorrect: 'このAPIキーは無効です',
    },
    title: '敬称',
    titleValues: {
      mr: 'Mr',
      ms: 'Ms',
      preferNotToSay: '回答しない',
    },
  },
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
      info: '$t(chainView.phase1Category)テーブルの列（追加プロパティまたは「コード」）を選択してください。第2段階の結合項目との結合に使用されます。',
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
      noRecords: '$t(chainView.cannotStartRStudio.common)：送信する記録がありません',
      surveyNotPublished: '$t(chainView.cannotStartRStudio.common)：先に調査を公開してください',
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
    entityWithoutData: '項目{{name}}にはデータがありません。$t(chain.entityExcludedInRStudioScripts)',
    entityNotInCurrentCycle:
      '項目{{name}}は選択中のサイクルでは利用できません。$t(chain.entityExcludedInRStudioScripts)',
    error: {
      invalidToken: '無効または期限切れのトークンです',
    },
  },
  itemsTable: {
    unused: '未使用',
    noItemsAdded: '項目が追加されていません',
    selectedItemsCount: '{{count}}件の項目を選択中',
    selectedItemsCount_other: '{{count}}件の項目を選択中',
  },
  expression: {
    areaOfInterestNotFound: '関心領域「{{name}}」が見つかりません：調査情報 → 地図 で定義してください',
    functionHasTooFewArguments:
      '関数{{fnName}}には少なくとも{{minArity}}個の引数が必要です（{{numArgs}}個指定されました）',
    functionHasTooManyArguments:
      '関数{{fnName}}が受け付ける引数は最大{{maxArity}}個です（{{numArgs}}個指定されました）',
    identifierNotFound: '属性または項目「{{name}}」が見つかりません',
    invalid: '無効な式です：{{details}}',
    invalidAttributeValuePropertyName: '無効な属性値プロパティ名です：{{attributeName}}.{{propName}}',
    invalidCategoryExtraProp: '無効な追加プロパティ名です：{{propName}}',
    invalidCategotyName: '無効なカテゴリ名です：{{name}}',
    invalidTaxonomyExtraProp: '無効な分類体系の追加プロパティ名です：{{propName}}',
    invalidTaxonomyName: '無効な分類体系名です：{{name}}',
    invalidTaxonVernacularNameLanguageCode: '無効な分類群通称名の言語コードです：{{vernacularLangCode}}',
    missingFunctionParameters: '関数のパラメータが不足しています',
    notSupported: 'サポートされていない式です：構文を確認してください（例：2つの値の間に演算子がない）',
    undefinedFunction: '未定義の関数です：{{name}}',
  },

  // ====== Help views
  helpView: {
    about: {
      text: `
このアプリについて
========

$t(common.appNameFull)
--------

 * 開発元：$t(links.openforis)
 * バージョン：{{version}}
 * ウェブサイト：$t(links.openforisArenaWebsite)
 * FAO elearning AcademyのArena動画チュートリアル：$t(links.arenaVideoTutorialsInFaoElearningAcademy)
 * YouTubeのArena動画チュートリアル：$t(links.arenaVideoTutorialsInYouTube)
 * サポートフォーラム：$t(links.supportForum)
 * GitHub上のArena：$t(links.arenaInGitHub)
 * GitHub上のArena Rスクリプト：$t(links.arenaRScriptsInGitHub)
`,
    },
    changelog: {
      title: '$t(appModules.changelog)',
    },
  },

  // ====== Survey views
  languagesEditor: {
    languages: '言語',
  },
  importTemplate: {
    download: 'ダウンロード',
    fileFormat: 'ファイル形式',
    fileFormatInfo: 'テンプレートの表の形式：CSV（カンマ区切りのテキストファイル）または Excel（.xlsx）。',
    fileFormats: {
      csv: 'CSV',
      xlsx: 'Excel',
    },
    templateType: 'テンプレート',
    withImages: '画像を含める',
    withImagesInfo:
      '表と画像フォルダーを含む ZIP ファイルをダウンロードします：表には画像の列（ファイル名、画像の種類、キャプション、クレジット）と例の画像が含まれます。',
  },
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
  extraProp: {
    label: '追加プロパティ',
    label_other: '追加プロパティ',
    addExtraProp: '追加プロパティを追加',
    dataTypes: {
      geometryPoint: 'ジオメトリポイント',
      number: '数値',
      text: 'テキスト',
    },
    editor: {
      title: '$t(extraProp.label_other)を編集',
      confirmDelete: '追加プロパティ「{{name}}」を削除しますか？',
      confirmSave: `追加プロパティ定義への変更を保存しますか？

  **警告**：

  {{warnings}}`,
      warnings: {
        nameChanged: '名前が{{nameOld}}から{{nameNew}}に変更されました',
        dataTypeChanged: 'データ型が{{dataTypeOld}}から{{dataTypeNew}}に変更されました',
      },
    },
    name: 'プロパティ{{position}}の名前',
    value: '値',
  },
  record: {
    ancestorNotFound: '記録内に上位階層ノードが見つかりません',
    keyDuplicate: '記録キーが重複しています',
    oneOrMoreInvalidValues: '1つ以上の値が無効です',
    uniqueAttributeDuplicate: '値が重複しています',

    attribute: {
      customValidation: '無効な値',
      uniqueDuplicate: '値が重複しています',
      valueInvalid: '無効な値',
      valueRequired: '値は必須です',
    },
    entity: {
      keyDuplicate: '項目キーが重複しています',
    },
    nodes: {
      count: {
        invalid: '{{nodeDefName}}のノード数はちょうど{{count}}である必要があります',
        maxExceeded: '{{nodeDefName}}のノード数は{{maxCount}}以下である必要があります',
        minNotReached: '{{nodeDefName}}のノード数は{{minCount}}以上である必要があります',
      },
    },
  },

  // ====== Common components
  expressionEditor: {
    and: 'AND',
    or: 'OR',
    group: 'グループ ()',
    var: '変数',
    ancestorEntities: '上位の項目',
    node: 'ノード（属性または項目）',
    const: '定数値',
    call: '関数',
    operator: '演算子',

    geoCoordinateAtDistanceEditor: {
      coordinateAttributeOrigin: '起点となる座標属性',
      distanceAttribute: '距離属性',
      bearingAttribute: '方位属性',
    },
    areaOfInterestEditor: {
      areaOfInterest: '関心領域',
      areasOfInterestNotDefined: '関心領域はまだ定義されていません：調査情報 → 地図 で定義してください',
    },
    coordinateAttribute: '座標属性',
    coordinateAttributeWithPosition: '座標属性{{position}}',

    dateTimeDiffEditor: {
      firstDateAttribute: '1つ目の日付属性',
      firstTimeAttribute: '1つ目の時刻属性',
      secondDateAttribute: '2つ目の日付属性',
      secondTimeAttribute: '2つ目の時刻属性',
    },
    error: {
      selectOneVariable: '変数を1つ選択してください',
    },

    header: {
      editingExpressionForNodeDefinition: '「{{nodeDef}}」の{{qualifier}}式を編集中',
      editingFunctionForNodeDefinition: '「{{nodeDef}}」の関数「{{functionName}}」を編集中',
    },

    qualifier: {
      'default-values': 'デフォルト値',
      'default-values-apply-if': 'デフォルト値の適用条件',
      'editable-if': '編集可能条件',
      'max-count': '最大数',
      'min-count': '最小数',
      'relevant-if': '適用条件',
      validations: '検証ルール',
      'validations-apply-if': '検証ルールの適用条件',
      'visible-if': '可視性',
    },

    selectAFunction: '関数を選択',

    valueType: {
      constant: '定数',
      expression: '式',
    },
  },
  urls: {
    openforisWebsite: 'https://www.openforis.org',
    openforisArenaWebsite: '$t(urls.openforisWebsite)/arena',
    supportForum: 'https://openforis.support',
  },
  links: {
    openforis: `<a href="$t(urls.openforisWebsite)" target="_blank" rel="noopener noreferrer">$t(common.openForis)</a>`,
    openforisArenaWebsite: `<a href="$t(urls.openforisArenaWebsite)" target="_blank" rel="noopener noreferrer">$t(urls.openforisArenaWebsite)</a>`,
    supportForum: `<a href="$t(urls.supportForum)" target="_blank" rel="noopener noreferrer">$t(urls.supportForum)</a>`,
    arenaVideoTutorialsInFaoElearningAcademy: `<a href="https://elearning.fao.org/course/view.php?id=1455" target="_blank" rel="noopener noreferrer">FAO elearning Academy</a>`,
    arenaVideoTutorialsInYouTube: `<a href="https://www.youtube.com/playlist?list=PL0Rrgop7D4QAWSJMtRQojzKuhF4vPS6Rs" target="_blank" rel="noopener noreferrer">YouTube</a>`,
    arenaInGitHub: `<a href="https://github.com/openforis/arena" target="_blank" rel="noopener noreferrer">https://github.com/openforis/arena</a>`,
    arenaRScriptsInGitHub: `<a href="https://github.com/openforis/arena-r" target="_blank" rel="noopener noreferrer">https://github.com/openforis/arena-r</a>`,
  },
  aiExpression: {
    title: '説明から式を生成',
    hint: '式にどんな動作をさせたいかを自然な言葉で説明してください。AIがArenaの構文に変換します。Ctrl+Enterで生成します。',
    placeholder: '例：木の高さは0より大きく200未満である必要がある',

    generate: '生成',
    generating: '生成中…',
    use: 'この式を使用',
    useAnyway: 'このまま使用',
    tryAgain: '別の説明を試す',
    parseError:
      '生成された式を正しく解析できませんでした：{{message}}。そのまま適用して手動で編集することもできますし、説明を言い換えて再試行することもできます。',

    explain: {
      title: 'この式を説明',
      thinking: 'AIにこの式の説明を依頼しています…',
      error: '説明の取得に失敗しました：{{message}}',
      timeout: 'AIの応答に時間がかかりすぎました。もう一度お試しください。',
    },
  },

  aiBatch: {
    translateTitle: 'AI：ラベルを翻訳',
    dataDictionaryTitle: 'AI：フィールドの説明',
    preparing: '準備中…',
    progress: 'AIリクエスト {{done}} / {{total}} 件完了',
    stop: '停止',
    stopping: '停止しています…',
    confirmStop: 'AIの実行を停止しますか？ ここまでの結果は保持されます。',
    keepRunning: '続行',
    stoppedCancelled: 'AIリクエスト {{done}} / {{total}} 件の後で停止しました。ここまでの結果は保持されます。',
    stoppedError:
      'AIリクエスト {{done}} / {{total}} 件の後で停止しました（{{message}}）。ここまでの結果は保持されます。',
  },

  aiTranslation: {
    translateButton_other: '他の{{count}}言語に翻訳',
    translateButton: '他の言語に翻訳',

    success_other: '{{count}}言語に翻訳しました。確認して保存してください。',
    success: '翻訳しました。確認して保存してください。',

    failed: '翻訳に失敗しました：{{message}}',
    sourceChanged: '翻訳中にテキストが変更されたため、翻訳は適用されませんでした。',
  },
  aiActivityLog: {
    title: 'アクティビティログの要約',
    summarizeButton: '要約する',
    thinking: 'イベントを集計し、AIに要約を依頼しています…',
    error: '要約の取得に失敗しました：{{message}}',
  },

  aiEngine: {
    unavailableTitle: '利用できません',
    unavailable: {
      policyForbids: '調査の AI ポリシーでは、このデータにこのプロバイダーを使用できません。',
      notAvailable: '選択した AI プロバイダーは現在利用できません。',
      missingOnThisBrowser: 'デフォルトのプロバイダーは別のコンピューターにあります。',
      notSetUp: 'AI プロバイダーが設定されていません。AI 設定で追加してください。',
      invalidAddress:
        'ローカル AI サーバーのアドレスが無効です（ユーザー名、パスワード、? や # は使えません）。AI 設定で修正してください。',
    },
    localAddressInvalid: 'アドレスにユーザー名、パスワード、? や # は含められません。',
    action: {
      retry: '再試行',
      changePolicy: '調査の AI ポリシーを変更',
      openSettings: 'AI 設定を開く',
    },
    consent: {
      title: 'ローカル AI サーバーを使用しますか？',
      destination: 'この調査のリクエストは {{baseUrl}} ({{location}}) に送信されます。',
      destinationNoSurvey: 'リクエストは {{baseUrl}} ({{location}}) に送信されます。',
      model: 'モデル: {{modelId}}',
      continue: '続行',
      chooseOther: '別のプロバイダーを選択',
      sends: 'この操作で{{what}}が送信されます。',
      revokeHint: 'このサーバーへのリクエスト送信を Arena に許可しています。',
      revoke: '許可を取り消す',
      revoked: '許可を取り消しました。次のリクエストの前に Arena が再度確認します。',
    },
  },

  aiAnalysis: {
    area: '分析',
    empty:
      '調査データについて質問してください。例:「区画ごとの平均樹高」。エクスプローラーで開けるクエリを提案します。',
    mapLayerCard: {
      title: '地図レイヤー {{label}}',
      titleLocation: '地図上の位置',
      search: '検索: {{text}}',
      showOnMap: '地図に表示',
      missing: 'このレイヤーは利用できなくなりました。',
      noPermission: 'この調査の地図を開けません。',
    },
    queryCard: {
      title: 'クエリ {{queryId}}',
      columns: '列',
      filter: 'フィルター',
      openInExplorer: 'エクスプローラーで開く',
      showAsChart: 'グラフで表示',
      missing: 'このクエリは利用できなくなりました。',
    },
    recordDataNotice: {
      message:
        'この会話にはレコードのデータが含まれています。ローカルAIサーバーで続けるか、新しい会話を始めてください。',
      newConversation: '新しい会話',
    },
  },

  aiCleaning: {
    area: 'クリーニング',
    empty: '検証エラーや疑わしい値について質問してください。レコードの編集を提案します。確認してから適用してください。',
    rowAction: {
      askAssistant: 'アシスタントに質問',
      question: 'この値が無効なのはなぜですか？どう修正すればよいですか？',
      busy: 'アシスタントはまだ回答中です。完了を待つか、先に停止してください。',
    },
    card: {
      empty: '(空)',
      newErrors: 'このレコードの新しいエラー: {{count}}',
      applySelected: '選択項目を適用 ({{count}})',
      retryFailed: '失敗した項目を再試行 ({{count}})',
      applying: '適用中… {{done}} / {{total}}',
      counts: '適用: {{applied}} · 競合: {{conflict}} · 失敗: {{failed}}',
    },
    badge: {
      fixes: 'エラーを修正',
      stillInvalid: 'まだ無効',
      noErrors: 'エラーなし',
    },
    result: {
      applied: '適用済み',
      conflict: '未適用: 提案後に値が変更されました',
      failed: '失敗: {{message}}',
      skipped: 'スキップ',
    },
  },
  aiAssistant: {
    open: 'AIアシスタント',
    title: 'AIアシスタント',
    close: '閉じる',
    resize: 'パネルのサイズを変更',
    providerChip: {
      answerWith: '回答に使用',
      makeDefault: 'デフォルトにする',
      manage: 'プロバイダーを管理…',
      none: 'プロバイダーなし · 追加する',
      missing: 'デフォルトのプロバイダーはこのコンピューターにありません',
      removedNotice: 'この会話のプロバイダーは削除されました。デフォルトのプロバイダーを使用します。',
      chooseAnother: '別のプロバイダーを選択',
      defaultFailed: 'デフォルトのプロバイダーを変更できませんでした: {{message}}',
      title: 'この会話の AI プロバイダー: {{name}}',
      isDefault: 'デフォルト',
    },
    tabs: {
      design: 'デザイン',
      help: 'ヘルプ',
    },
    unavailable: {
      noSurvey: 'この領域を使うには調査を開いてください。',
      policy: '調査のAIポリシーでは、設定されたAIプロバイダーを利用できません。',
    },
    off: {
      message: 'アシスタントのすべての機能が AI 設定でオフになっています。',
      hint: 'プロフィールの「AI機能」セクションで、使用したい機能をオンにしてください。',
      openSettings: 'AI 設定を開く',
      loadFailed: 'AI 設定を読み込めませんでした。後でもう一度お試しください。',
    },
    menu: {
      label: 'アシスタントメニュー',
      newConversation: '新しい会話',
      aiSettings: 'AI 設定…',
      deleteAll: 'すべての会話を削除…',
    },
    historyTitle: '会話',
    newConversationTitle: '新しい会話',
    noSuggestions: '提案はありません。',
    historyEmpty: '保存された会話はありません。',
    historyKept: '各調査の最新の{{count}}件の会話は、削除するまでこのブラウザーに保存されます。',
    back: '戻る',
    deleteAllConfirm:
      'すべての調査とすべてのエリアにある AI アシスタントとの会話をすべて削除しますか？元に戻すことはできません。',
    start: {
      suggestions: '提案',
      recent: '最近の会話',
      seeAll_other: '{{count}} 件の会話をすべて表示',
      seeAllSuggestions_other: '{{count}} 件の提案をすべて表示',
    },
    searchConversations: '会話を検索',
    historyNoMatch: '一致する会話はありません。',
    deleteConversation: '会話を削除',
    deleteConversationConfirm: 'この会話を削除しますか？元に戻すことはできません。',
    discardConfirm: '提案された変更を破棄しますか？変更は適用されません。',
    deleteConversationFailed: '会話を削除できませんでした。',
    deleteAllFailed: '会話を削除できませんでした。',
    day: {
      today: '今日',
      yesterday: '昨日',
      earlier: 'それ以前',
    },
    sentData: {
      ariaLabel: '送信されるデータ: {{label}}',
      questions: {
        label: '質問のみ',
        tooltip: '送信されるのは質問と Arena マニュアルの抜粋のみです。調査の内容は送信されません。',
      },
      schema: {
        label: '調査の設計',
        tooltip: '調査の設計（エンティティ、属性、カテゴリ、ラベル）が送信されます。レコードデータは送信されません。',
      },
      data: {
        label: 'レコードデータ',
        tooltip: 'レコードデータが調査の設計とともに送信されます。',
      },
    },
    emptyDesign: '属性の追加や、ラベル・式の作成を依頼してください。私が変更を提案し、あなたが適用します。',
    emptyHelp: 'Open Foris Arenaについて何でも聞いてください。ユーザーマニュアルをもとに回答します。',
    placeholder: 'メッセージを入力…',
    send: '送信',
    stop: '停止',
    retry: '再試行',
    stopped: '停止しました。',
    thinking: '思考',
    thinkingActive: '考え中…',
    inMemoryOnly: 'このブラウザーでは会話を保存できません。ページを再読み込みすると失われます。',
    context: {
      label: 'この会話が使用しているコンテキスト',
      tokens: '{{used}} トークン',
      tokensOfWindow: '{{used}} / {{window}} トークン',
      assumed: '（仮定値）',
      nearLimit: '上限に近づいています。',
      trimmed: '古いメッセージはモデルに送信されなくなりました。',
    },
    missingTextsBatch: {
      start_other:
        '{{lang}}で不足しているテキストが{{count}}件あります。{{size}}件ずつまとめて翻訳しています。数分かかる場合があります。保存する前に翻訳を確認できます。',
      summary: '{{lang}}で不足しているテキストの翻訳',
      done_other: '{{count}}件のテキストを翻訳しました。カードで確認してから適用してください。',
      failed_other: '{{count}}件のテキストを翻訳できませんでした。',
      nothing: '翻訳するテキストがありません。不足しているテキストは他のどの言語でも入力されていません。',
      categoryStart_other:
        '{{lang}}で不足しているカテゴリラベルが{{count}}件あります。{{size}}件ずつまとめて翻訳しています。数分かかる場合があります。保存する前に翻訳を確認できます。',
      categorySummary: '{{lang}}で不足しているカテゴリラベルの翻訳',
      progressTitle_other: '{{count}}件のテキストを{{lang}}に翻訳しています',
      categoryProgressTitle_other: '{{count}}件のカテゴリラベルを{{lang}}に翻訳しています',
      minutesLeft: '残り約{{minutes}}分',
      lessThanMinuteLeft: '残り1分未満',
      descriptionsStart_other:
        '説明のない項目が{{count}}件あります。{{lang}}で、まとめて説明を書いています。数分かかる場合があります。保存する前に説明を確認できます。',
      descriptionsDone_other: '{{count}}件の説明を書きました。カードで確認してから適用してください。',
      descriptionsFailed_other: '{{count}}件の説明を書けませんでした。',
      descriptionsProgressTitle_other: '{{count}}件の項目の説明を書いています',
      descriptionsSummary: '説明のない項目の説明',
      descriptionsNothing: '説明する項目はありません。すべての項目に説明があります。',
    },
    tools: {
      survey_getOverview: '調査の構造を読み取りました',
      nodeDef_get: '{{name}}を参照しました',
      nodeDef_search: '「{{text}}」を検索しました',
      survey_getValidation: '設計エラーを確認しました',
      view_getCurrent: '現在の画面を確認しました',
      conversation_setTitle: '会話にタイトルを付けました',
      expression_check: '式を確認しました',
      nodeDef_proposeCreate: '新しい項目を準備しました',
      nodeDef_proposeUpdate: 'プロパティの変更を準備しました',
      labels_proposeSet: 'ラベルを準備しました',
      missingTexts_translate: '{{name}}で不足しているテキストを翻訳しました',
      missingTexts_translateRunning: '{{name}}で不足しているテキストを翻訳しています',
      categoryItemLabels_translate: '{{name}}で不足しているカテゴリラベルを翻訳しました',
      categoryItemLabels_translateRunning: '{{name}}で不足しているカテゴリラベルを翻訳しています',
      descriptions_write: '不足している説明を書きました（{{name}}）',
      descriptions_writeRunning: '不足している説明を書いています（{{name}}）',
      expressions_proposeSet: '式を準備しました',
      survey_listMissingTexts: '不足しているテキストを一覧にしました',
      categories_list: 'カテゴリを一覧にしました',
      taxonomies_list: '分類体系を一覧にしました',
      docs_search: 'マニュアルで「{{query}}」を検索しました',
      query_listEntities: 'エンティティを一覧表示しました',
      category_findItems: 'カテゴリ項目を検索しました',
      query_propose: 'クエリを準備しました',
      map_proposeLayer: '地図レイヤーを準備しました',
      query_count: 'クエリの行数を数えました',
      query_run: 'クエリを実行しました',
      records_countByStep: 'ステップ別にレコードを数えました',
      records_countOverTime: '期間別にレコードを数えました',
      validation_summarize: '検証エラーを要約しました',
      validation_list: '検証エラーを一覧表示しました',
      record_getValues: 'レコードの値を読み取りました',
      records_proposeEdits: 'レコードの編集を準備しました',
      categoryItems_listMissingLabels: '翻訳するカテゴリのラベルを一覧表示しました',
      categoryItemLabels_proposeSet: 'カテゴリのラベルを準備しました',
      default: 'ツールを使用しました',
      failed: '失敗',
      interrupted: '中断されました',
    },
    card: {
      title: '提案された変更',
      stale: 'この提案の後に調査が変更されました。',
      reason: {
        nodeDefMissing: 'この属性またはエンティティはもう存在しません。',
        valueChanged: '現在の値が、この提案の元の値と異なります。',
        parentMissing: '親エンティティはもう存在しません。',
        nameTaken: 'この名前は別の属性またはエンティティで使われています。',
        alreadyExists: 'この属性またはエンティティはすでに存在します。',
        refMissing: '割り当てるカテゴリまたは分類はもう存在しません。',
        itemMissing: 'このカテゴリ項目はもう存在しません。',
        surveyDirty: '調査に未保存の編集があります。',
        surveyChanged: 'その間に別の調査が開かれました。',
        dependencyNotApplied: '適用されなかった変更に依存しています。',
        notSupported: 'この種類の変更はここでは適用できません。',
        missingResult: 'この変更についてサーバーから応答がありませんでした。',
      },
      applySelected: '選択した変更を適用',
      applying: '適用中… {{done}} / {{total}}',
      discard: '破棄',
      discarded: '破棄しました。',
      applyFailed: '変更を適用できませんでした: {{message}}',
      discardFailed: '提案を破棄できませんでした: {{message}}',
      saveCurrentEditFirst: '先に現在の編集を保存またはキャンセルしてください。',
      empty: '（空）',
      yes: 'はい',
      no: 'いいえ',
      newItem: '新規：{{type}}',
      categoryItem: '項目 {{ref}}（{{level}}）',
      replaces: '置き換え対象',
      kind: {
        label: 'ラベル',
        description: '説明',
      },
      changes_other: '{{count}} 件の変更',
      more: '他 {{count}} 件',
      reviewAll: 'すべて確認（{{count}}）',
      applyAll: 'すべて適用',
      applySelectedCount: '選択項目を適用（{{count}}）',
      confirm: {
        title: 'すべて適用の確認',
        text: '確認画面を開いていません。適用する変更：{{count}}',
        review: '先に確認する',
        apply: '適用（{{count}}）',
        cancel: 'キャンセル',
      },
      behaviourUnselected: '式またはプロパティの変更は、確認するまで選択されません：{{count}}',
      review: {
        title: '提案された変更を確認',
        search: '変更を検索',
        groupBy: 'グループ化',
        byEntity: 'エンティティ',
        byField: '変更内容',
        show: '表示',
        groups: 'グループ',
        all: 'すべて（{{count}}）',
        selected: '選択済み（{{count}}）',
        conflicts: '競合（{{count}}）',
        allChanges: 'すべての変更',
        item: '項目',
        change: '変更内容',
        original: '原文',
        current: '現在',
        proposed: '提案',
        status: '状態',
        selectShown: '表示中の変更を選択',
        selectGroup: '{{name}} を選択',
        selectedOf: '{{total}} 件中 {{selected}} 件を選択',
        noMatch: '一致する変更はありません。',
        close: '閉じる',
        discardAll: 'すべて破棄',
        categoryGroup: 'カテゴリ {{name}}',
      },
      label: 'ラベル（{{lang}}）',
      description: '説明（{{lang}}）',
      status: {
        applied: '適用済み',
        conflict: '競合',
        failed: '失敗',
        skipped: 'スキップ',
      },
      props: {
        name: '名前',
        key: 'キー',
        multiple: '複数',
        readOnly: '読み取り専用',
        categoryUuid: 'カテゴリ',
        taxonomyUuid: '分類体系',
      },
      expressionProps: {
        defaultValues: 'デフォルト値',
        applicable: '関連条件',
        validations: '検証',
        visibleIf: '表示条件',
        editableIf: '編集可能条件',
      },
    },
    issues: {
      typeNotAllowed: 'アシスタントは{{type}}型の項目を作成できません。',
      parentNotFound: '{{name}}という名前のエンティティはありません。',
      parentNotEntity: '{{name}}はエンティティではありません。',
      entityUnderTable: '{{name}}は表として表示されているため、エンティティを追加できません。',
      nodeDefNotFound: '{{name}}という名前の項目はありません。',
      languageNotInSurvey: '調査に言語{{lang}}はありません。',
      entityMultipleChange: 'エンティティの「複数」はフォームデザイナーで変更してください。',
      multipleWithDefaultValues: 'デフォルト値を持つ属性は複数にできません。',
      multipleNotAllowed: '{{name}} の「複数」設定はこの種類の項目には使用できません。',
      multipleEditDisabled:
        '{{name}} の「複数」設定は変更できません（公開済み、キー、読み取り専用、またはテーブル表示）。',
      keyNotAllowed: '{{name}} はキー属性にできません。',
      keyEditDisabled: '{{name}} のキー設定は変更できません（複数であるか、キーの上限に達しています）。',
      duplicateOperation: '{{name}}の同じプロパティが2回変更されています。',
      singleExpressionOnly: 'このプロパティには式を1つだけ指定できます。',
      expressionEmpty: '空の式があります。',
      rootEntity: 'アシスタントはルートエンティティを変更できません。',
      categoryNotFound: 'カテゴリ {{name}} はありません。',
      refEditDisabled:
        '{{name}}のカテゴリまたは分類体系は変更できません（公開済みか、別のコード属性がこれに依存しています）。',
      refHasParentCode:
        '{{name}}は親のコード属性に依存しているため、ここではカテゴリを変更できません。デザイナーで変更してください。',
      nodeDefInvalid: '{{name}}はこれらの変更で無効になるため、その変更はすべて適用されません。',
      expressionInvalid: '無効な式：{{text}}',
    },
  },

  aiPolicy: {
    dataClass: {
      schema: '調査の設計',
      data: 'レコードデータ',
    },
    hostingClass: {
      onDevice: 'このデバイス',
      orgHosted: '組織のサーバー',
      cloud: 'クラウド',
      unknown: '不明なAIサービス',
    },
    level: {
      off: 'オフ',
      onDevice: 'このデバイス上',
      orgHosted: '組織のサーバー',
      cloud: 'クラウド',
    },
    blocked: {
      schema: {
        off: 'この調査のAIポリシーでは、調査の設計にAIを使用できません。',
        onDevice: 'この調査のAIポリシーでは、調査の設計をこのデバイス上に保持します。',
        orgHosted: 'この調査のAIポリシーでは、調査の設計を組織のサーバー内に保持します。',
      },
      data: {
        off: 'この調査のAIポリシーでは、レコードデータにAIを使用できません。',
        onDevice: 'この調査のAIポリシーでは、レコードデータをこのデバイス上に保持します。',
        orgHosted: 'この調査のAIポリシーでは、レコードデータを組織のサーバー内に保持します。',
      },
    },
    blockedByInstance: {
      schema: 'このArenaインスタンスでは、調査の設計をこのAIサービスに送信することは許可されていません。',
      data: 'このArenaインスタンスでは、レコードデータをこのAIサービスに送信することは許可されていません。',
    },
    openPolicyTab: 'AIポリシーを開く',
  },

  aiDataLocation: {
    cloud: 'クラウド',
    cloudWithProvider: 'クラウド · {{provider}}',
    orgHosted: '組織のサーバー',
    onDevice: 'このデバイス上',
    onDeviceWithEngine: 'このデバイス上 · {{engine}}',
    orgHostedWithEngine: '組織のサーバー · {{engine}}',
    ariaLabel: 'データの処理先: {{location}}',
    modelTitle: '{{location}} ({{model}})',
  },
}
