export default {
  email: {
    title: 'Email service',
    info: 'Settings read from the environment variables of the server: to change them, edit the variables and restart Arena.',
    notConfigured:
      'The email service is not configured: no emails are sent (e.g. invitations and password resets). Set EMAIL_SERVICE (sendgrid, office365 or amazonSES) and its settings in the environment variables of the server, then restart Arena.',
    from: 'Sender address',
    server: 'Mail server',
    service: 'Service',
    supportEmail: 'Support address',
    test: {
      failed: 'Test email not sent: {{error}}',
      send: 'Send test email',
      sent: 'Test email accepted by the email service for delivery to {{to}}. If it does not arrive, check also the Spam/Junk folder.',
      to: 'Send a test email to',
    },
  },
}
