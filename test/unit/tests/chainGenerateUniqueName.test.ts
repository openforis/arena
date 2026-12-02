import * as Chain from '@common/analysis/chain'

const generate = (startingName: string | null, existingNames: string[] = []) =>
  Chain.generateUniqueName({ startingName, existingNames: new Set(existingNames) })

describe('Chain unique name generation', () => {
  test('normalizes the label', () => {
    expect(generate('Volume Calculation 2024')).toBe('volume_calculation_2024')
    expect(generate('  Biomass -- (AGB) ')).toBe('biomass_agb')
  })

  test('starts with a letter and is not a reserved word', () => {
    expect(generate('2024 volume')).toBe('chain_2024_volume')
    expect(generate('Record')).toBe('chain_record')
  })

  test('uses a default name when no character of the label is kept', () => {
    expect(generate(null)).toBe('chain')
    expect(generate('Объём')).toBe('chain')
  })

  test('adds a suffix when the name is already used', () => {
    expect(generate('Volume', ['volume'])).toBe('volume_1')
    expect(generate('Volume', ['volume', 'volume_1'])).toBe('volume_2')
  })

  test('is at most 40 characters long', () => {
    const name = generate('x'.repeat(60), ['x'.repeat(40)])
    expect(name).toBe(`${'x'.repeat(38)}_1`)
  })
})
