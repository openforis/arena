import type { ArenaRecord, ArenaSurvey } from '@openforis/arena-core'

import * as Node from '@core/record/node'
import * as Record from '@core/record/record'
import * as NodeDef from '@core/survey/nodeDef'
import { extractAttributeValueAndMeta } from '@server/modules/collectImport/service/collectImport/dataImportJobs/collectAttributeValueExtractor'
import { getContextUser } from '../../integration/config/context'
import * as RB from '../../utils/recordBuilder'
import * as SB from '../../utils/surveyBuilder'
import * as SurveyUtils from '../../utils/surveyUtils'

let survey: ArenaSurvey = null
let record: ArenaRecord = null

const getNodeDef = (path: string) => SurveyUtils.getNodeDefByPath({ survey, path })
const getItemUuid = (codesPath: string[]) =>
  SurveyUtils.getCategoryItemUuid({ survey, categoryName: 'land_use', codesPath })
const getNode = (path: string) => Record.getNodesByDefUuid(getNodeDef(path).uuid)(record)[0]

const categoryItemProviderNotCalled = {
  getItemByCode: async () => {
    throw new Error('item expected to be found in the survey ref data')
  },
}

describe('Collect import: code attribute value and meta', () => {
  beforeAll(async () => {
    const user = getContextUser()
    survey = await SB.survey(
      user,
      SB.entity(
        'cluster',
        SB.attribute('cluster_id', NodeDef.nodeDefType.integer).key(),
        SB.attribute('land_use_class', NodeDef.nodeDefType.code).category('land_use'),
        SB.attribute('land_use_subclass', NodeDef.nodeDefType.code).category('land_use').parentCode('land_use_class')
      )
    )
      .categories(
        SB.category('land_use')
          .levels('class', 'subclass')
          .items(
            SB.categoryItem('1').items(SB.categoryItem('1'), SB.categoryItem('2')),
            SB.categoryItem('2').items(SB.categoryItem('1'))
          )
      )
      .build()

    record = RB.record(
      user,
      survey,
      RB.entity(
        'cluster',
        RB.attribute('cluster_id', 1),
        RB.attribute('land_use_class', Node.newNodeValueCode({ itemUuid: getItemUuid(['2']) })),
        RB.attribute('land_use_subclass')
      )
    ).build()
  }, 10000)

  it('stores the ancestor code attribute node uuids in meta.hCode', async () => {
    const result = await extractAttributeValueAndMeta({
      survey,
      categoryItemProvider: categoryItemProviderNotCalled,
      nodeDef: getNodeDef('cluster/land_use_subclass'),
      record,
      node: getNode('cluster/land_use_subclass'),
      collectNode: { code: { _text: '1' } },
    })
    expect(Node.getCategoryItemUuid(result as any)).toBe(getItemUuid(['2', '1']))
    expect(result.meta[Node.metaKeys.hierarchyCode]).toEqual([Node.getUuid(getNode('cluster/land_use_class'))])
  })

  it('stores an empty meta.hCode for a code attribute without a parent code attribute', async () => {
    const result = await extractAttributeValueAndMeta({
      survey,
      categoryItemProvider: categoryItemProviderNotCalled,
      nodeDef: getNodeDef('cluster/land_use_class'),
      record,
      node: getNode('cluster/land_use_class'),
      collectNode: { code: { _text: '1' } },
    })
    expect(Node.getCategoryItemUuid(result as any)).toBe(getItemUuid(['1']))
    expect(result.meta[Node.metaKeys.hierarchyCode]).toEqual([])
  })
})
