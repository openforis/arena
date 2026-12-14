export default {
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
