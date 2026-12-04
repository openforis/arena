import MuiAccordion, { type AccordionProps as MuiAccordionProps } from '@mui/material/Accordion'
import MuiAccordionDetails, {
  type AccordionDetailsProps as MuiAccordionDetailsProps,
} from '@mui/material/AccordionDetails'
import MuiAccordionSummary, {
  type AccordionSummaryProps as MuiAccordionSummaryProps,
} from '@mui/material/AccordionSummary'

export type AccordionBaseProps = MuiAccordionProps
export type AccordionBaseDetailsProps = MuiAccordionDetailsProps
export type AccordionBaseSummaryProps = MuiAccordionSummaryProps & { [key: string]: unknown }

/**
 * Single expandable panel, with a custom summary (see `Accordion` for a list of panels from items).
 */
export const AccordionBase = (props: AccordionBaseProps) => <MuiAccordion {...props} />

/**
 * Always visible header of an `AccordionBase`, toggling it.
 */
export const AccordionBaseSummary = (props: AccordionBaseSummaryProps) => <MuiAccordionSummary {...props} />

/**
 * Content of an `AccordionBase`, shown when expanded.
 */
export const AccordionBaseDetails = (props: AccordionBaseDetailsProps) => <MuiAccordionDetails {...props} />
