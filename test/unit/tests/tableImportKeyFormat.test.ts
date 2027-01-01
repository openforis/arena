import * as NodeRefData from '@core/record/nodeRefData'
import { formatTableImportKeyValue } from '@server/modules/dataImport/service/tableImportKeyFormat'

describe('formatTableImportKeyValue', () => {
  test('shows a scalar key as text', () => {
    expect(formatTableImportKeyValue({ value: 12 })).toBe('12')
    expect(formatTableImportKeyValue({ value: 'AB' })).toBe('AB')
  })

  test('shows the code of a code key', () => {
    expect(formatTableImportKeyValue({ value: { code: '1', itemUuid: 'item-uuid' } })).toBe('1')
  })

  test('shows the taxon code of a taxon key', () => {
    expect(
      formatTableImportKeyValue({
        value: { taxonUuid: 'taxon-uuid' },
        refData: { [NodeRefData.keys.taxon]: { uuid: 'taxon-uuid', props: { code: 'AFZ/QUA' } } },
      })
    ).toBe('AFZ/QUA')
  })
})
