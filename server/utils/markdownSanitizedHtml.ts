import { markdownToHtml } from '@core/markdownToHtml'

/**
 * Converts the specified Markdown text into sanitized HTML.
 * The sanitizer (isomorphic-dompurify) is loaded on first use: on the server it creates a jsdom window, which uses a lot of memory.
 */
export const markdownToSanitizedHtml = async (source: string): Promise<string> => {
  const { sanitize } = await import('isomorphic-dompurify')
  return sanitize(markdownToHtml(source))
}
