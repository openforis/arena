import MuiTable, { type TableProps as MuiTableProps } from '@mui/material/Table'
import MuiTableBody, { type TableBodyProps as MuiTableBodyProps } from '@mui/material/TableBody'
import MuiTableCell, { type TableCellProps as MuiTableCellProps } from '@mui/material/TableCell'
import MuiTableContainer, { type TableContainerProps as MuiTableContainerProps } from '@mui/material/TableContainer'
import MuiTableHead, { type TableHeadProps as MuiTableHeadProps } from '@mui/material/TableHead'
import MuiTableRow, { type TableRowProps as MuiTableRowProps } from '@mui/material/TableRow'

export type TableBaseProps = MuiTableProps
export type TableBaseBodyProps = MuiTableBodyProps
export type TableBaseCellProps = MuiTableCellProps
export type TableBaseContainerProps = MuiTableContainerProps & { [key: string]: unknown }
export type TableBaseHeadProps = MuiTableHeadProps
export type TableBaseRowProps = MuiTableRowProps

/**
 * Themed static table (see `Table` for the paginated table of items, `DataGrid` for a data grid).
 */
export const TableBase = (props: TableBaseProps) => <MuiTable {...props} />

/**
 * Container of a `TableBase` (e.g. scrollable).
 */
export const TableBaseContainer = (props: TableBaseContainerProps) => <MuiTableContainer {...props} />

/**
 * Header rows of a `TableBase`.
 */
export const TableBaseHead = (props: TableBaseHeadProps) => <MuiTableHead {...props} />

/**
 * Body rows of a `TableBase`.
 */
export const TableBaseBody = (props: TableBaseBodyProps) => <MuiTableBody {...props} />

/**
 * Row of a `TableBase`.
 */
export const TableBaseRow = (props: TableBaseRowProps) => <MuiTableRow {...props} />

/**
 * Cell of a `TableBase` row (a header cell inside `TableBaseHead`).
 */
export const TableBaseCell = (props: TableBaseCellProps) => <MuiTableCell {...props} />
