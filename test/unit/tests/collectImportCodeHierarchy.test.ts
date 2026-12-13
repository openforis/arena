import type { ArenaRecord, ArenaSurvey } from '@openforis/arena-core'

import * as Node from '@core/record/node'
import * as Record from '@core/record/record'
import { extractAttributeValueAndMeta } from '@server/modules/collectImport/service/collectImport/dataImportJobs/collectAttributeValueExtractor'
import { getContextUser } from '../../integration/config/context'
import * as RB from '../../utils/recordBuilder'
import * as SurveyUtils from '../../utils/surveyUtils'
import { buildNodeValueParserSurvey } from '../utils/nodeValueParserTestUtils'

let survey: ArenaSurvey = null
let record: ArenaRecord = null

const getNodeDef = (name: string) => SurveyUtils.getNodeDefByPath({ survey, path: `cluster/${name}` })
const getItemUuid = (codesPath: string[]) =>
  SurveyUtils.getCategoryItemUuid({ survey, categoryName: 'admin', codesPath })
const getNode = (name: string) => Record.getNodesByDefUuid(getNodeDef(name).uuid)(record)[0]

const extractCode = (name: string, code: string) =>
  extractAttributeValueAndMeta({
    survey,
    categoryItemProvider: {
      getItemByCode: async () => {
        throw new Error('item expected to be found in the survey ref data')
      },
    },
    nodeDef: getNodeDef(name),
    record,
    node: getNode(name),
    collectNode: { code: { _text: code } },
  })

describe('Collect import: code attribute value and meta', () => {
  beforeAll(async () => {
    const user = getContextUser()
    survey = await buildNodeValueParserSurvey(user)
    record = RB.record(
      user,
      survey,
      RB.entity(
        'cluster',
        RB.attribute('cluster_id', 1),
        RB.attribute('region', Node.newNodeValueCode({ itemUuid: getItemUuid(['2']) })),
        RB.attribute('district')
      )
    ).build()
  }, 10000)

  it('stores the ancestor code attribute node uuids in meta.hCode', async () => {
    const result = await extractCode('district', '21')
    expect(Node.getCategoryItemUuid(result as any)).toBe(getItemUuid(['2', '21']))
    expect(result.meta[Node.metaKeys.hierarchyCode]).toEqual([Node.getUuid(getNode('region'))])
  })

  it('stores an empty meta.hCode for a code attribute without a parent code attribute', async () => {
    const result = await extractCode('region', '1')
    expect(Node.getCategoryItemUuid(result as any)).toBe(getItemUuid(['1']))
    expect(result.meta[Node.metaKeys.hierarchyCode]).toEqual([])
  })
})
