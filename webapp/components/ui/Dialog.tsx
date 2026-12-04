import MuiDialog, { type DialogProps as MuiDialogProps } from '@mui/material/Dialog'
import MuiDialogActions, { type DialogActionsProps as MuiDialogActionsProps } from '@mui/material/DialogActions'
import MuiDialogContent, { type DialogContentProps as MuiDialogContentProps } from '@mui/material/DialogContent'
import MuiDialogTitle, { type DialogTitleProps as MuiDialogTitleProps } from '@mui/material/DialogTitle'

export type DialogProps = MuiDialogProps
export type DialogActionsProps = MuiDialogActionsProps
export type DialogContentProps = MuiDialogContentProps
export type DialogTitleProps = MuiDialogTitleProps

/**
 * Modal dialog (see also `Modal`).
 */
export const Dialog = (props: DialogProps) => <MuiDialog {...props} />

/**
 * Title of a `Dialog`.
 */
export const DialogTitle = (props: DialogTitleProps) => <MuiDialogTitle {...props} />

/**
 * Scrollable content of a `Dialog`.
 */
export const DialogContent = (props: DialogContentProps) => <MuiDialogContent {...props} />

/**
 * Buttons at the bottom of a `Dialog`.
 */
export const DialogActions = (props: DialogActionsProps) => <MuiDialogActions {...props} />
