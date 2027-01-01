export default {
  email: {
    title: 'Servicio de correo electrónico',
    info: 'Ajustes leídos de las variables de entorno del servidor: para cambiarlos, modifique las variables y reinicie Arena.',
    notConfigured:
      'El servicio de correo electrónico no está configurado: no se envían correos (p. ej. invitaciones y restablecimientos de contraseña). Defina EMAIL_SERVICE (sendgrid, office365 o amazonSES) y sus ajustes en las variables de entorno del servidor y reinicie Arena.',
    from: 'Dirección del remitente',
    server: 'Servidor de correo',
    service: 'Servicio',
    supportEmail: 'Dirección de soporte',
    test: {
      failed: 'Correo de prueba no enviado: {{error}}',
      send: 'Enviar correo de prueba',
      sent: 'Correo de prueba aceptado por el servicio de correo para su entrega a {{to}}. Si no llega, revise también la carpeta de spam/correo no deseado.',
      to: 'Enviar un correo de prueba a',
    },
  },
}
