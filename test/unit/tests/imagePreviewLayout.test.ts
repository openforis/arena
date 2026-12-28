import * as NodeDef from '@core/survey/nodeDef'
import * as NodeDefLayout from '@core/survey/nodeDefLayout'
import { NodeDefLayoutSizes } from '@core/survey/nodeDefLayoutSizes'
import * as NodeDefLayoutUpdater from '@core/survey/nodeDefLayoutUpdater'
import * as Survey from '@core/survey/survey'
import { getContextUser } from '../../integration/config/context'
import * as SB from '../../utils/surveyBuilder'

const cycle = Survey.cycleOneKey

const createSurvey = ({ table, previewShown = true }: { table: boolean; previewShown?: boolean }) => {
  const plot = SB.entity(
    'plot',
    SB.attribute('plot_id').key(),
    SB.attribute('photo', NodeDef.nodeDefType.file)
      .prop(NodeDef.propKeys.fileType, NodeDef.fileTypeValues.image)
      .prop(NodeDef.propKeys.imagePreviewShown, previewShown)
      .layoutSize({ w: 1, h: 1 }),
    SB.attribute('notes')
  ).multiple()
  if (table) plot.renderAsTable()
  return SB.survey(getContextUser(), SB.entity('root', SB.attribute('root_id').key(), plot)).build()
}

const adjustPlot = (survey: any) => {
  const plot = Survey.getNodeDefByName('plot')(survey)
  return { plot, adjusted: NodeDefLayoutUpdater.adjustLayoutChildrenHeights({ survey, nodeDef: plot }) }
}

describe('Image preview in the form layout', () => {
  it('needs more rows only when the preview is shown', async () => {
    const getMinHeight = async (previewShown: boolean) => {
      const survey = await createSurvey({ table: false, previewShown })
      return NodeDefLayoutSizes.getMinGridItemHeight({ nodeDef: Survey.getNodeDefByName('photo')(survey) })
    }
    expect(await getMinHeight(true)).toBe(3)
    expect(await getMinHeight(false)).toBe(1)
  })

  it('makes the item higher and moves down the ones below', async () => {
    const survey = await createSurvey({ table: false })
    const { adjusted } = adjustPlot(survey)
    const getItem = (name: string) =>
      NodeDefLayout.getLayoutChild({ cycle, childDefUuid: Survey.getNodeDefByName(name)(survey).uuid })(adjusted)
    const photo = getItem('photo')
    expect(photo.h).toBe(3)
    expect(getItem('notes').y).toBe(photo.y + 3)
  })

  it('does not change the columns of a table', async () => {
    const { plot, adjusted } = adjustPlot(await createSurvey({ table: true }))
    expect(NodeDefLayout.getLayoutChildren(cycle)(adjusted)).toEqual(NodeDefLayout.getLayoutChildren(cycle)(plot))
  })
})
