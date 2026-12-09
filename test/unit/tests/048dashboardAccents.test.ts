import { iconComponents } from '@webapp/components/AppIcon/iconComponents'
import { themeColors, withAlpha } from '@webapp/theme/tokens'
import { getDashboardAccent } from '@webapp/views/Dashboard/theme/dashboardAccents'

describe('withAlpha', () => {
  it('mixes the color with transparent using alpha 0–1', () => {
    expect(withAlpha('#3885ca', 0.12)).toBe('color-mix(in srgb, #3885ca 12%, transparent)')
  })

  it('supports CSS variables and clamps alpha', () => {
    expect(withAlpha('var(--color-primary)', 2)).toBe('color-mix(in srgb, var(--color-primary) 100%, transparent)')
  })
})

describe('getDashboardAccent', () => {
  it('maps records to primary', () => {
    expect(getDashboardAccent('records').color).toBe(themeColors.primary)
  })

  it('maps contributors to success', () => {
    expect(getDashboardAccent('contributors').color).toBe(themeColors.success)
  })

  it('maps storage to warning', () => {
    expect(getDashboardAccent('storage').color).toBe(themeColors.warning)
  })

  it('exposes an icon of the app icons for each kind', () => {
    for (const kind of ['records', 'contributors', 'storage'] as const) {
      expect(iconComponents[getDashboardAccent(kind).iconName]).toBeDefined()
    }
  })
})
