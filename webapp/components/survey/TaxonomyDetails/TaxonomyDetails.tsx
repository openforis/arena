import './TaxonomyDetails.scss'

import classNames from 'classnames'
import { useNavigate, useSearchParams } from 'react-router'

import type { ArenaUuid } from '@openforis/arena-core'

import * as A from '@core/arena'
import * as Taxon from '@core/survey/taxon'
import * as Taxonomy from '@core/survey/taxonomy'
import { ButtonBack } from '@webapp/components/buttons'
import Table from '@webapp/components/Table/Table'
import { useSurveyId } from '@webapp/store/survey'
import { useAuthCanEditSurvey } from '@webapp/store/user'
import { TestId } from '@webapp/utils/testId'

import Header from './Header'
import { State, useLocalState } from './store'
import { TaxaTableHeaderLeft } from './TaxaTableHeaderLeft'
import TaxaTableRow from './TaxaTableRow'
import TaxaTableRowHeader from './TaxaTableRowHeader'
import { TaxonEditor } from './TaxonEditor'
import { useTaxaEdit } from './useTaxaEdit'

type TaxonomyDetailsProps = {
  // read by useLocalState: called with the name typed in the editor when it's a duplicate (not saved), with null otherwise
  onNameDuplicateChange?: (nameDuplicate: string | null) => void
  showClose?: boolean
  // read by useLocalState: the taxonomy to edit (otherwise taken from the URL)
  taxonomyUuid?: ArenaUuid
}

const TaxonomyDetails = (props: TaxonomyDetailsProps) => {
  const { showClose = true } = props

  const { state, Actions, nameDuplicate, checkCanLeave } = useLocalState(props)
  const navigate = useNavigate()
  // filter text of the taxa table (kept in the URL by the table)
  const [searchParams] = useSearchParams()
  const search = searchParams.get('search') ?? ''

  const surveyId = useSurveyId()
  const canEdit = useAuthCanEditSurvey()

  const taxonomy = State.getTaxonomy(state)
  const taxonomyUuid = A.isEmpty(taxonomy) ? null : Taxonomy.getUuid(taxonomy)

  const taxaEdit = useTaxaEdit({
    taxonomyUuid,
    taxaVersion: State.getTaxaVersion(state),
    refreshTaxonomy: Actions.refreshTaxonomy,
    searching: search.trim().length > 0,
  })
  const { taxaCount, taxonEditing, onAdd, onEdit, onEditorClose, onEditorSaved, onMove, onSort, onDelete } = taxaEdit

  if (A.isEmpty(taxonomy)) return null

  const vernacularLanguageCodes = Taxonomy.getVernacularLanguageCodes(taxonomy)
  const extraPropsDefsArray = Taxonomy.getExtraPropsDefsArray(taxonomy)

  const onlyRequiredColumns = A.isEmpty(vernacularLanguageCodes) && A.isEmpty(extraPropsDefsArray)

  const vernacularColumns = A.isEmpty(vernacularLanguageCodes) ? '' : `repeat(${vernacularLanguageCodes.length}, 20rem)`
  const extraPropsColumns = A.isEmpty(extraPropsDefsArray) ? '' : `repeat(${extraPropsDefsArray.length}, 15rem)`
  const actionsColumn = canEdit ? '9rem' : '3rem'
  const gridTemplateColumns = onlyRequiredColumns
    ? `.1fr .1fr .2fr .2fr .4fr ${actionsColumn}`
    : `4rem 15rem 15rem 20rem 30rem ${vernacularColumns} ${extraPropsColumns} ${actionsColumn}`

  return (
    <div className={classNames('taxonomy', { onlyRequiredColumns })}>
      <Header state={state} Actions={Actions} nameDuplicate={nameDuplicate} />

      <div className="taxonomy__table-container">
        {!A.isEmpty(taxonomyUuid) && (
          <Table
            module="taxa"
            moduleApiUri={`/api/survey/${surveyId}/taxonomies/${taxonomyUuid}/taxa`}
            restParams={{ draft: canEdit, vernacularNamesPublished: canEdit }}
            dataVersion={State.getTaxaVersion(state)}
            gridTemplateColumns={gridTemplateColumns}
            headerLeftComponent={TaxaTableHeaderLeft}
            headerProps={{
              onTaxaSort: onSort,
              onTaxonAdd: onAdd,
              readOnly: !canEdit,
            }}
            rowHeaderComponent={TaxaTableRowHeader}
            rowComponent={TaxaTableRow}
            noItemsLabelKey="taxonomy:edit.taxaNotImported"
            noItemsLabelForSearchKey="taxonomy:edit.noTaxaMatchingFilter"
            onRowOpen={(taxon) => onEdit({ taxon, index: Taxon.getIndex(taxon) - 1 })}
            rowProps={{
              surveyId,
              taxonomyUuid,
              vernacularLanguageCodes,
              extraPropsDefsArray,
              readOnly: !canEdit,
              search,
              taxaCount,
              onEdit,
              onMove,
              onDelete,
            }}
          />
        )}
      </div>

      {taxonEditing && (
        <TaxonEditor
          index={taxonEditing.index}
          onClose={onEditorClose}
          onDelete={onDelete}
          onSaved={onEditorSaved}
          readOnly={!canEdit}
          taxon={taxonEditing.taxon}
          taxonomy={taxonomy}
        />
      )}

      {showClose && (
        <div className="button-bar">
          <ButtonBack
            onClick={() => {
              if (checkCanLeave()) navigate(-1)
            }}
            testId={TestId.taxonomyDetails.doneEditBtn}
          />
        </div>
      )}
    </div>
  )
}

export default TaxonomyDetails
