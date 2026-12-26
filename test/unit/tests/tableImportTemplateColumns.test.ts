import * as Survey from '@core/survey/survey'
import { omitAncestorKeyColumns } from '@server/modules/dataImport/service/tableImportTemplateColumns'
import { buildTestSurvey } from '../../utils/flatDataImportTestUtils'

describe('omitAncestorKeyColumns', () => {
  test('keeps table keys and attributes and drops ancestor keys', async () => {
    const survey = await buildTestSurvey({ uuid: 'user-uuid' })
    const plotDef = Survey.getNodeDefByName('plot')(survey)
    const columns = [
      { header: 'cluster_id', nodeDef: Survey.getNodeDefByName('cluster_id')(survey) },
      { header: 'plot_id', nodeDef: Survey.getNodeDefByName('plot_id')(survey) },
      { header: 'plot_size', nodeDef: Survey.getNodeDefByName('plot_size')(survey) },
    ]
    const kept = omitAncestorKeyColumns({
      survey,
      nodeDefUuid: plotDef.uuid,
      columns,
    })
    expect(kept.map((column) => column.header)).toEqual(['plot_id', 'plot_size'])
  })
})
