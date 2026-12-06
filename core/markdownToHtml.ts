import { marked } from 'marked'

const markedOptions = {
  headerIds: false,
  mangle: false,
} as any

/**
 * Converts the specified Markdown text into HTML, without sanitizing it.
 */
export const markdownToHtml = (source: string): string => marked.parse(source, markedOptions) as unknown as string
