export default {
  email: {
    title: 'メールサービス',
    info: 'サーバーの環境変数から読み込まれた設定です。変更するには、環境変数を編集してArenaを再起動してください。',
    notConfigured:
      'メールサービスが設定されていないため、メール（招待やパスワードのリセットなど）は送信されません。サーバーの環境変数でEMAIL_SERVICE（sendgrid、office365、amazonSES）とその設定を指定し、Arenaを再起動してください。',
    from: '送信元アドレス',
    server: 'メールサーバー',
    service: 'サービス',
    supportEmail: 'サポート用アドレス',
    test: {
      failed: 'テストメールを送信できませんでした：{{error}}',
      send: 'テストメールを送信',
      sent: '{{to}} 宛てのテストメールがメールサービスに受け付けられました。届かない場合は、迷惑メールフォルダーも確認してください。',
      to: 'テストメールの送信先',
    },
  },
}
