import { TableNode, TableRecord } from '@common/model/db'
import { transformCallback } from '@server/db/utils/transformCallback'

describe('DB transformCallback', () => {
  const newRow = () => ({
    id: 1,
    survey_uuid: 's-1',
    props: { name: 'published', labels: { en: 'Published' } },
    props_draft: { labels: { en: 'Draft' } },
    validation: { field_errors: {} },
  })

  it('camelizes the column names (only the first level) and drops props_draft', () => {
    const result = transformCallback(newRow())
    expect(result).toEqual({
      id: 1,
      surveyUuid: 's-1',
      props: { name: 'published', labels: { en: 'Published' } },
      validation: { field_errors: {} },
    })
  })

  it('merges the draft props into the props when draft is true', () => {
    expect(transformCallback(newRow(), true).props).toEqual({ name: 'published', labels: { en: 'Draft' } })
  })

  it('adds the published and draft flags', () => {
    const result = transformCallback({ ...newRow(), props: {} }, false, true)
    expect(result.published).toBe(false)
    expect(result.draft).toBe(true)
  })

  it('keeps the draft props separate in backup mode', () => {
    const result = transformCallback(newRow(), false, false, true)
    expect(result.props).toEqual({ name: 'published', labels: { en: 'Published' } })
    expect(result.propsDraft).toEqual({ labels: { en: 'Draft' } })
    expect(result.published).toBe(true)
    expect(result.draft).toBe(true)
    expect(result).not.toHaveProperty('props_draft')
  })

  it('returns null for a null row', () => {
    expect(transformCallback(null)).toBeNull()
  })
})

describe('TableNode.dbTransformCallback', () => {
  it('camelizes the column names and the reference data, keeping meta and value as they are', () => {
    const node = TableNode.dbTransformCallback({
      uuid: 'n-1',
      record_uuid: 'r-1',
      parent_uuid: 'p-1',
      node_def_uuid: 'nd-1',
      value: { itemUuid: 'i-1' },
      meta: { h_code: ['x'] },
      ref_data: { category_item: { level_uuid: 'l-1', props: { code: '1' } } },
    })
    expect(node).toEqual({
      uuid: 'n-1',
      recordUuid: 'r-1',
      parentUuid: 'p-1',
      nodeDefUuid: 'nd-1',
      value: { itemUuid: 'i-1' },
      meta: { h_code: ['x'] },
      refData: { categoryItem: { levelUuid: 'l-1', props: { code: '1' } } },
    })
  })

  it('returns an empty object for a missing node', () => {
    expect(TableNode.dbTransformCallback(null)).toEqual({})
  })
})

describe('TableRecord.transformCallback', () => {
  const validation = { valid: false, fields: { some_field: { valid: false } }, counts: { errors: 1, warnings: 0 } }
  const row = { uuid: 'r-1', owner_uuid: 'u-1', info: { created_with: 'web' }, validation }

  it('camelizes the columns (deeply), keeping the validation as it is, and adds the survey id', () => {
    expect(TableRecord.transformCallback(1)(row)).toEqual({
      uuid: 'r-1',
      ownerUuid: 'u-1',
      info: { createdWith: 'web' },
      surveyId: 1,
      validation,
    })
  })

  it('keeps only the validation counts when the validation fields are not included', () => {
    const record = TableRecord.transformCallback(1, false)(row)
    expect(record.validation).toEqual({ valid: false, counts: { errors: 1, warnings: 0 } })
  })
})
