export const mergeProps =
  ({ draft = false }: { draft?: boolean } = {}) =>
  (row: Record<string, any> | null): Record<string, any> | null => {
    if (!row) {
      return null
    }
    // new row without props_draft: deleting it would switch the row to the V8 dictionary mode
    const { props = {}, props_draft: propsDraft = {}, ...otherColumns } = row
    return { ...otherColumns, props: draft ? Object.assign(props, propsDraft) : props }
  }
