import type { GridColDef, GridRowSelectionModel, GridValidRowModel } from '@mui/x-data-grid'

/** Column of a `DataGrid`. */
export type DataGridColumn<R extends GridValidRowModel = any> = GridColDef<R>

/** Selected rows of a `DataGrid`. */
export type DataGridRowSelectionModel = GridRowSelectionModel
