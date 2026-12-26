import {
  assocNodeDefCodeView,
  createCodeViewMenuItems,
  getNodeDefCodeView,
  getVisibleColumnNames,
  getVisibleColumnsWidthRatio,
} from '@webapp/components/survey/codeViewOptions'
import { RecordKeyValuesExtractor } from '@webapp/views/Data/Records/recordKeyValuesExtractor'

const newNodeDef = (type: string, name: string): any => ({ uuid: name, type, props: { name }, propsAdvanced: {} })

const region = newNodeDef('code', 'region')
const species = newNodeDef('taxon', 'species')
const dbh = newNodeDef('decimal', 'dbh')

const codesOnly = { codesVisible: true, codeLabelsVisible: false }
const labelsOnly = { codesVisible: false, codeLabelsVisible: true }
const both = { codesVisible: true, codeLabelsVisible: true }

describe('code view options: Data Explorer columns', () => {
  test('code attribute', () => {
    expect(getVisibleColumnNames({ nodeDef: region, ...codesOnly })).toEqual(['region'])
    expect(getVisibleColumnNames({ nodeDef: region, ...labelsOnly })).toEqual(['region_label'])
    expect(getVisibleColumnNames({ nodeDef: region, ...both })).toEqual(['region', 'region_label'])
  })

  test('taxon attribute', () => {
    expect(getVisibleColumnNames({ nodeDef: species, ...codesOnly })).toEqual(['species'])
    expect(getVisibleColumnNames({ nodeDef: species, ...labelsOnly })).toContain('species_scientific_name')
    expect(getVisibleColumnNames({ nodeDef: species, ...labelsOnly })).not.toContain('species')
  })

  test('other attributes are not affected', () => {
    expect(getVisibleColumnNames({ nodeDef: dbh, ...codesOnly })).toEqual(['dbh'])
    expect(getVisibleColumnsWidthRatio({ nodeDef: dbh, ...codesOnly })).toBe(1)
  })

  test('columns with only codes are narrower', () => {
    expect(getVisibleColumnsWidthRatio({ nodeDef: region, ...codesOnly })).toBeLessThan(1)
    expect(getVisibleColumnsWidthRatio({ nodeDef: region, ...labelsOnly })).toBe(1)
    expect(getVisibleColumnsWidthRatio({ nodeDef: region, ...both })).toBe(2)
  })
})

describe('code view options: menu items', () => {
  const getDisabledKeys = (options: typeof both) =>
    createCodeViewMenuItems({ ...options, onChange: () => {} })
      .filter((item) => item.disabled)
      .map((item) => item.key)

  test('the only visible one cannot be hidden', () => {
    expect(getDisabledKeys(codesOnly)).toEqual(['codes'])
    expect(getDisabledKeys(labelsOnly)).toEqual(['codeLabels'])
    expect(getDisabledKeys(both)).toEqual([])
  })
})

describe('code view options: records list values', () => {
  const survey: any = { nodeDefs: { region, species } }
  const record: any = {
    cycle: '0',
    keysObj: { region: '01', region_label: 'North' },
    summaryAttributesObj: { species: 'ALB', species_scientific_name: 'Albizia' },
  }
  const categoryItemsByCodeDefUuid = { region: [{ props: { code: '01', labels: { en: 'North' } } }] }
  const getValue = (nodeDef: any, codeView: any) =>
    RecordKeyValuesExtractor.extractKeyOrSummaryValue({
      survey,
      nodeDef,
      record,
      categoryItemsByCodeDefUuid,
      lang: 'en',
      codeView,
    })

  test('code attribute', () => {
    expect(getValue(region, codesOnly)).toBe('01')
    expect(getValue(region, labelsOnly)).toBe('North')
    expect(getValue(region, both)).toBe('North (01)')
  })

  test('taxon attribute', () => {
    expect(getValue(species, codesOnly)).toBe('ALB')
    expect(getValue(species, labelsOnly)).toBe('Albizia')
    expect(getValue(species, both)).toBe('Albizia (ALB)')
  })

  test('unchanged until the user selects an option', () => {
    expect(getValue(region, null)).toBe('North (01)')
    expect(getValue(species, null)).toBe('ALB')
  })
})

describe('code view options: single attributes', () => {
  test('the options of an attribute win over the View menu, until removed', () => {
    const codeViewByNodeDefUuid = assocNodeDefCodeView({ nodeDefUuid: 'region', codeView: codesOnly })({})
    const settings = { codeView: labelsOnly, codeViewByNodeDefUuid }
    expect(getNodeDefCodeView({ nodeDef: region, settings })).toEqual(codesOnly)
    expect(getNodeDefCodeView({ nodeDef: species, settings })).toEqual(labelsOnly)
    expect(assocNodeDefCodeView({ nodeDefUuid: 'region', codeView: null })(codeViewByNodeDefUuid)).toEqual({})
  })
})
