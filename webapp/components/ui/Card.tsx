import MuiCard, { type CardProps as MuiCardProps } from '@mui/material/Card'
import MuiCardActionArea, { type CardActionAreaProps as MuiCardActionAreaProps } from '@mui/material/CardActionArea'
import MuiCardContent, { type CardContentProps as MuiCardContentProps } from '@mui/material/CardContent'

export type CardProps = MuiCardProps
export type CardActionAreaProps = MuiCardActionAreaProps
export type CardContentProps = MuiCardContentProps

/**
 * Card surface.
 */
export const Card = (props: CardProps) => <MuiCard {...props} />

/**
 * Clickable area covering (part of) a card.
 */
export const CardActionArea = (props: CardActionAreaProps) => <MuiCardActionArea {...props} />

/**
 * Padded content of a card.
 */
export const CardContent = (props: CardContentProps) => <MuiCardContent {...props} />
