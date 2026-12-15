import { Fragment } from 'react'

type HighlightedTextProps = {
  highlight?: string | null
  text?: string | null
}

const escapeRegExp = (value: string) => value.replaceAll(/[.*+?^${}()|[\]\\]/g, String.raw`\$&`)

/**
 * Renders a text marking the parts matching the highlight text (case insensitive).
 */
export const HighlightedText = (props: HighlightedTextProps) => {
  const { highlight, text } = props

  const highlightTrimmed = highlight?.trim()
  if (!text || !highlightTrimmed) return <>{text ?? ''}</>

  // the capturing group keeps the matching parts in the split result, at the odd indexes
  const parts = text.split(new RegExp(`(${escapeRegExp(highlightTrimmed)})`, 'gi'))
  return (
    <>
      {parts.map((part, index) => {
        const key = `${index}`
        return index % 2 === 1 ? (
          <mark key={key} className="highlighted-text__match">
            {part}
          </mark>
        ) : (
          <Fragment key={key}>{part}</Fragment>
        )
      })}
    </>
  )
}
