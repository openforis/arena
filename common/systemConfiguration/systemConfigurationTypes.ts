// never include credentials: these objects are sent to the client
export type SystemEmailConfiguration = {
  // null when the email service is not configured: emails are not sent
  service: string | null
  from: string | null
  // mail server (host:port); null for the services called with an API
  server: string | null
  supportEmail: string | null
}

export type SystemConfiguration = {
  email: SystemEmailConfiguration
}

export type SystemTestEmailResult = { ok: true } | { ok: false; error: string }
