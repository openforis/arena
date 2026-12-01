import { Button, ButtonAdd, ButtonMenu } from '@webapp/components/buttons'
import { MetaItemEditorToolbar } from '../../MetaItemEditorHeader'

const taxaSortByKeys = ['code', 'scientificName']

type TaxaTableHeaderLeftProps = {
  onExtraPropsClick: () => void
  onTaxaSort: (params: { sortBy: string }) => void
  onTaxonAdd: () => void
  onVernacularLanguagesClick: () => void
  readOnly?: boolean
}

export const TaxaTableHeaderLeft = (props: TaxaTableHeaderLeftProps) => {
  const { onExtraPropsClick, onTaxaSort, onTaxonAdd, onVernacularLanguagesClick, readOnly = false } = props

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
      <Button
        iconName="list"
        iconSize={16}
        label="extraProp.label_other"
        onClick={onExtraPropsClick}
        variant="outlined"
      />
      <Button
        iconName="translate"
        iconSize={16}
        label="taxonomy.edit.vernacularLanguages.title"
        onClick={onVernacularLanguagesClick}
        variant="outlined"
      />
    </MetaItemEditorToolbar>
  )
}
