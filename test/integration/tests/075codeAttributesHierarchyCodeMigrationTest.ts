import type { ArenaUuid } from '@openforis/arena-core'

import { Schemata } from '@common/model/db'
import * as Node from '@core/record/node'
import * as Record from '@core/record/record'
import * as CategoryItem from '@core/survey/categoryItem'
import * as NodeDef from '@core/survey/nodeDef'
import * as Survey from '@core/survey/survey'
import { db } from '@server/db/db'
import * as NodeDefManager from '@server/modules/nodeDef/manager/nodeDefManager'
import { migrateCodeAttributesHierarchyCode } from '@server/modules/record/manager/codeAttributesHierarchyCodeMigration'
import * as SurveyManager from '@server/modules/survey/manager/surveyManager'
import * as RB from '../../utils/recordBuilder'
import * as SB from '../../utils/surveyBuilder'
import * as SurveyUtils from '../../utils/surveyUtils'
import { getContextUser } from '../config/context'

let survey = null
let record = null

const categoryBuilder = SB.category('admin')
  .levels('region', 'district', 'village')
  .items(
    SB.categoryItem('1').items(SB.categoryItem('11').items(SB.categoryItem('111'))),
    SB.categoryItem('2').items(SB.categoryItem('21').items(SB.categoryItem('211')))
  )

// the survey built by the survey builder has no category items index: find them among the built ones
const getItemUuid = (codesPath: string[]): ArenaUuid => {
  const { items } = categoryBuilder.build()
  let parentUuid = null
  for (const code of codesPath) {
    const item = items.find(
      (itm) => CategoryItem.getCode(itm) === code && CategoryItem.getParentUuid(itm) === parentUuid
    )
    parentUuid = CategoryItem.getUuid(item)
  }
  return parentUuid
}
const codeValue = (codesPath: string[]) => Node.newNodeValueCode({ itemUuid: getItemUuid(codesPath) })

const getNodeDefUuid = (name: string) => NodeDef.getUuid(Survey.getNodeDefByName(name)(survey))
const getNodes = (name: string) => Record.getNodesByDefUuid(getNodeDefUuid(name))(record)
const getChild = (parentNode, name: string) => Record.getNodeChildByDefUuid(parentNode, getNodeDefUuid(name))(record)

const fetchHierarchyCodeByUuid = async (): Promise<Record<ArenaUuid, unknown>> => {
  const rows = await db.any(
    `SELECT uuid, meta -> '${Node.metaKeys.hierarchyCode}' AS h_code
    FROM ${Schemata.getSchemaSurvey(Survey.getId(survey))}.node
    WHERE record_uuid = $1`,
    [record.uuid]
  )
  return Object.fromEntries(rows.map((row) => [row.uuid, row.h_code]))
}

const setHierarchyCode = (nodeUuid: ArenaUuid, hierarchyCode: unknown[]) =>
  db.none(
    `UPDATE ${Schemata.getSchemaSurvey(Survey.getId(survey))}.node
    SET meta = meta || jsonb_build_object('${Node.metaKeys.hierarchyCode}', $2::jsonb)
    WHERE uuid = $1`,
    [nodeUuid, JSON.stringify(hierarchyCode)]
  )

const clearHierarchyCode = (nodeUuid: ArenaUuid) =>
  db.none(
    `UPDATE ${Schemata.getSchemaSurvey(Survey.getId(survey))}.node
    SET meta = meta - '${Node.metaKeys.hierarchyCode}'
    WHERE uuid = $1`,
    [nodeUuid]
  )

describe('Code attributes hierarchy code (meta.hCode) data migration', () => {
  beforeAll(async () => {
    const user = getContextUser()
    survey = await SB.survey(
      user,
      SB.entity(
        'cluster',
        SB.attribute('cluster_id', NodeDef.nodeDefType.integer).key(),
        SB.attribute('region', NodeDef.nodeDefType.code).category('admin'),
        SB.entity(
          'plot',
          SB.attribute('plot_id', NodeDef.nodeDefType.integer).key(),
          SB.attribute('district', NodeDef.nodeDefType.code).category('admin'),
          SB.attribute('village', NodeDef.nodeDefType.code).category('admin').parentCode('district')
        ).multiple()
      )
    )
      .categories(categoryBuilder)
      .buildAndStore()

    // the region (parent code of district) is not a sibling of district: not supported by the survey builder
    const districtDef = Survey.getNodeDefByName('district')(survey)
    await NodeDefManager.updateNodeDefProps({
      user,
      survey,
      nodeDefUuid: NodeDef.getUuid(districtDef),
      parentUuid: NodeDef.getParentUuid(districtDef),
      props: { [NodeDef.propKeys.parentCodeDefUuid]: getNodeDefUuid('region') },
    })
    await SurveyUtils.publishSurvey(user, Survey.getId(survey))

    record = await RB.record(
      user,
      survey,
      RB.entity(
        'cluster',
        RB.attribute('cluster_id', 1),
        RB.attribute('region', codeValue(['1'])),
        RB.entity(
          'plot',
          RB.attribute('plot_id', 1),
          RB.attribute('district', codeValue(['1', '11'])),
          RB.attribute('village', codeValue(['1', '11', '111']))
        ),
        RB.entity(
          'plot',
          RB.attribute('plot_id', 2),
          RB.attribute('district', codeValue(['1', '11'])),
          RB.attribute('village', codeValue(['1', '11', '111']))
        )
      )
    ).buildAndStore()
  })

  afterAll(async () => {
    if (survey) {
      await SurveyManager.deleteSurvey(Survey.getId(survey))
    }
  })

  test('replaces the category item uuids and codes with the ancestor code attribute node uuids', async () => {
    const [regionNode] = getNodes('region')
    const plots = getNodes('plot')
    const [districtNode1, villageNode1] = [getChild(plots[0], 'district'), getChild(plots[0], 'village')]
    const [districtNode2, villageNode2] = [getChild(plots[1], 'district'), getChild(plots[1], 'village')]
    const regionUuid = Node.getUuid(regionNode)
    const districtUuid1 = Node.getUuid(districtNode1)
    const districtUuid2 = Node.getUuid(districtNode2)

    // as stored by the Collect import: the parent item uuids (or codes)
    await setHierarchyCode(districtUuid1, [getItemUuid(['1'])])
    await setHierarchyCode(Node.getUuid(villageNode1), ['1', '11'])
    await setHierarchyCode(Node.getUuid(regionNode), [getItemUuid(['2'])])
    // made of node uuids of the same record: not broken, left as it is (even if it is not the computed one)
    await setHierarchyCode(Node.getUuid(villageNode2), [districtUuid2])
    // no hCode: not broken (rebuilt when loading the record), left as it is
    await clearHierarchyCode(districtUuid2)

    await migrateCodeAttributesHierarchyCode({ surveyId: Survey.getId(survey) })

    const hierarchyCodeByUuid = await fetchHierarchyCodeByUuid()
    expect(hierarchyCodeByUuid[districtUuid1]).toEqual([regionUuid])
    expect(hierarchyCodeByUuid[Node.getUuid(villageNode1)]).toEqual([regionUuid, districtUuid1])
    expect(hierarchyCodeByUuid[districtUuid2]).toBeNull()
    expect(hierarchyCodeByUuid[Node.getUuid(villageNode2)]).toEqual([districtUuid2])
    // not a dependent code attribute: left as it is
    expect(hierarchyCodeByUuid[regionUuid]).toEqual([getItemUuid(['2'])])
  })
})
