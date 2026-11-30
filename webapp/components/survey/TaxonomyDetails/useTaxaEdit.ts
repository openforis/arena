import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router'

import type { ArenaTaxon } from '@openforis/arena-core'

import * as Taxon from '@core/survey/taxon'
import { useConfirmAsync, useConfirmDelete } from '@webapp/components/hooks'
import { getLimit, updateQuery } from '@webapp/components/Table/tableLink'
import * as API from '@webapp/service/api'
import { useAppDispatch } from '@webapp/store'
import { SurveyActions, useSurveyId } from '@webapp/store/survey'
import { useTableMaxRows } from '@webapp/store/ui/tables'

const tableModule = 'taxa'

type TaxonEditing = { taxon: ArenaTaxon | null; index: number | null }

/**
 * Handles the taxa editing actions (add, edit, move, sort, delete) of the taxonomy editor.
 */
export const useTaxaEdit = ({
  taxonomyUuid,
  taxaVersion,
  refreshTaxonomy,
}: {
  taxonomyUuid: string
  taxaVersion: number
  refreshTaxonomy: (params: { taxonomyUuid: string }) => Promise<void>
}) => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const limitInState = useTableMaxRows(tableModule)
  const surveyId = useSurveyId()
  const confirmAsync = useConfirmAsync()
  const confirmDelete = useConfirmDelete()

  const [taxonEditing, setTaxonEditing] = useState<TaxonEditing | null>(null)
  const [taxaCount, setTaxaCount] = useState(0)

  useEffect(() => {
    if (!taxonomyUuid) return undefined
    let active = true
    // the count only disables the last "move down" button: on error the button stays enabled
    API.countTaxa({ surveyId, taxonomyUuid })
      .then((count) => {
        if (active) setTaxaCount(count)
      })
      .catch(() => undefined)
    return () => {
      active = false
    }
  }, [surveyId, taxonomyUuid, taxaVersion])

  // shows the page of the table containing the taxon at the specified index
  const goToPageOfIndex = useCallback(
    (index: number) => {
      const limit = limitInState ?? getLimit()
      updateQuery(navigate)({ offset: Math.floor(Math.max(0, index) / limit) * limit })
    },
    [limitInState, navigate]
  )

  const onTaxaChanged = useCallback(async () => {
    await refreshTaxonomy({ taxonomyUuid })
    dispatch(SurveyActions.metaUpdated())
  }, [dispatch, refreshTaxonomy, taxonomyUuid])

  const onAdd = useCallback(() => setTaxonEditing({ taxon: null, index: null }), [])

  const onEdit = useCallback(
    ({ taxon, index }: { taxon: ArenaTaxon; index: number }) => setTaxonEditing({ taxon, index }),
    []
  )

  const onEditorClose = useCallback(() => setTaxonEditing(null), [])

  const onEditorSaved = useCallback(
    async ({ index }: { index?: number } = {}) => {
      setTaxonEditing(null)
      if (index !== undefined) goToPageOfIndex(Math.min(index, taxaCount - 1))
      await onTaxaChanged()
    },
    [goToPageOfIndex, onTaxaChanged, taxaCount]
  )

  const onMove = useCallback(
    async ({ taxon, index }: { taxon: ArenaTaxon; index: number }) => {
      await API.moveTaxon({ surveyId, taxonomyUuid, taxonUuid: Taxon.getUuid(taxon), index })
      // follow the taxon when it moves to another page
      goToPageOfIndex(index)
      await onTaxaChanged()
    },
    [goToPageOfIndex, onTaxaChanged, surveyId, taxonomyUuid]
  )

  const onSort = useCallback(
    async ({ sortBy }: { sortBy: string }) => {
      const confirmed = await confirmAsync({ key: `taxonomy.edit.sortTaxaConfirm.${sortBy}` })
      if (!confirmed) return
      await API.sortTaxa({ surveyId, taxonomyUuid, sortBy })
      await onTaxaChanged()
    },
    [confirmAsync, onTaxaChanged, surveyId, taxonomyUuid]
  )

  const onDelete = useCallback(
    ({ taxon }: { taxon: ArenaTaxon }) =>
      confirmDelete({
        key: 'taxonomy.edit.deleteTaxonConfirm',
        params: { code: Taxon.getCode(taxon), scientificName: Taxon.getScientificName(taxon) },
        onOk: async () => {
          await API.deleteTaxon({ surveyId, taxonomyUuid, taxonUuid: Taxon.getUuid(taxon) })
          // the taxon can be deleted from its form too
          setTaxonEditing(null)
          await onTaxaChanged()
        },
      }),
    [confirmDelete, onTaxaChanged, surveyId, taxonomyUuid]
  )

  return { taxaCount, taxonEditing, onAdd, onEdit, onEditorClose, onEditorSaved, onMove, onSort, onDelete }
}
