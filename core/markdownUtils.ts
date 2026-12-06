import DOMPurify from 'isomorphic-dompurify'

import { markdownToHtml } from './markdownToHtml'

type ParseMarkdownOptions = {
  openLinksInNewTab?: boolean
}

// applied to the sanitized HTML: any remaining "<a " is an anchor tag (text "<" is escaped)
const addTargetBlankToLinks = (html: string): string =>
  html.replaceAll('<a ', '<a target="_blank" rel="noopener noreferrer" ')

export const parseMarkdown = (
  source: string,
  sanitize: boolean = true,
  { openLinksInNewTab = false }: ParseMarkdownOptions = {}
): string => {
  const parsedSource = markdownToHtml(source)
  const html = sanitize ? DOMPurify.sanitize(parsedSource) : parsedSource
  return openLinksInNewTab ? addTargetBlankToLinks(html) : html
}
