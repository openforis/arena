import { useEffect, useRef } from 'react'

import { AppIcon } from '@webapp/components/AppIcon'
import { ButtonAdd, ButtonMenu } from '@webapp/components/buttons'
import { TextInput } from '@webapp/components/form'
import { FormItem } from '@webapp/components/form/Input'
import { TestId } from '@webapp/utils/testId'
import { MetaItemEditorToolbar } from '../../MetaItemEditorHeader'

const taxaSortByKeys = ['code', 'scientificName']

// delay before filtering the taxa while typing
const SEARCH_DEBOUNCE_MS = 300

type TaxaTableHeaderLeftProps = {
  handleSearch: (search: string) => void
  onTaxaSort: (params: { sortBy: string }) => void
  onTaxonAdd: () => void
  readOnly?: boolean
  search?: string
}

export const TaxaTableHeaderLeft = (props: TaxaTableHeaderLeftProps) => {
  const { handleSearch, onTaxaSort, onTaxonAdd, readOnly = false, search = '' } = props

  const searchTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(() => () => clearTimeout(searchTimeoutRef.current), [])

  const onSearchChange = (value: string) => {
    clearTimeout(searchTimeoutRef.current)
    searchTimeoutRef.current = setTimeout(() => handleSearch(value), SEARCH_DEBOUNCE_MS)
  }

  return (
    <MetaItemEditorToolbar className="taxonomy__taxa-header-left">
      {!readOnly && (
        <>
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
        </>
      )}
      <FormItem className="taxonomy__taxa-filter" info="taxonomy.edit.filterTaxaInfo" label="taxonomy.edit.filterTaxa">
        <TextInput
          defaultValue={search}
          onChange={onSearchChange}
          startAdornment={<AppIcon name="search" size={18} />}
          testId={TestId.taxonomyDetails.taxaFilter}
        />
      </FormItem>
    </MetaItemEditorToolbar>
  )
}
