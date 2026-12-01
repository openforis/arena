import { ButtonAdd, ButtonMenu } from '@webapp/components/buttons'
import { MetaItemEditorToolbar } from '../../MetaItemEditorHeader'

const taxaSortByKeys = ['code', 'scientificName']

type TaxaTableHeaderLeftProps = {
  onTaxaSort: (params: { sortBy: string }) => void
  onTaxonAdd: () => void
  readOnly?: boolean
}

export const TaxaTableHeaderLeft = (props: TaxaTableHeaderLeftProps) => {
  const { onTaxaSort, onTaxonAdd, readOnly = false } = props

  if (readOnly) return <div />

  return (
    <MetaItemEditorToolbar className="taxonomy__taxa-header-left">
      <ButtonAdd label="taxonomy.edit.addTaxon" onClick={onTaxonAdd} variant="contained" />
      <ButtonMenu
        iconName="sortAsc"
        iconSize={16}
        label="taxonomy.edit.sortTaxa"
        items={taxaSortByKeys.map((sortBy) => ({
          key: `taxa-sort-${sortBy}`,
          label: `taxonomy.edit.sortTaxaBy.${sortBy}`,
          onClick: () => onTaxaSort({ sortBy }),
        }))}
        variant="outlined"
      />
    </MetaItemEditorToolbar>
  )
}
