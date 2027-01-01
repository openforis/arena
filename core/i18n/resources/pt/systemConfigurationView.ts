export default {
  email: {
    title: 'Serviço de e-mail',
    info: 'Definições lidas das variáveis de ambiente do servidor: para as alterar, edite as variáveis e reinicie o Arena.',
    notConfigured:
      'O serviço de e-mail não está configurado: não são enviados e-mails (p. ex. convites e redefinições de palavra-passe). Defina EMAIL_SERVICE (sendgrid, office365 ou amazonSES) e as respetivas definições nas variáveis de ambiente do servidor e reinicie o Arena.',
    from: 'Endereço do remetente',
    server: 'Servidor de e-mail',
    service: 'Serviço',
    supportEmail: 'Endereço de suporte',
    test: {
      failed: 'E-mail de teste não enviado: {{error}}',
      send: 'Enviar e-mail de teste',
      sent: 'E-mail de teste aceite pelo serviço de e-mail para entrega a {{to}}. Se não chegar, verifique também a pasta de spam/lixo eletrónico.',
      to: 'Enviar um e-mail de teste para',
    },
  },
}
