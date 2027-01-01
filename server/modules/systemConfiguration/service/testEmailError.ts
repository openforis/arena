type EmailServiceError = Error & { response?: { body?: { errors?: { message?: string }[] } } }

/**
 * Reason why the email service refused a message: SendGrid gives it in the response body, with a generic error message.
 */
export const getEmailErrorText = (error: unknown): string => {
  const { message, response } = (error ?? {}) as Partial<EmailServiceError>
  const errors = response?.body?.errors
  const details = Array.isArray(errors) ? errors.map((item) => item.message).filter(Boolean) : []
  return [message || 'unknown error', ...details].join(' - ')
}
