import { clampPanelWidth } from '@webapp/components/hooks/usePanelResize'

describe('panel resize', () => {
  test('keeps the width between the min and the max', () => {
    const limits = { minWidth: 200, maxWidth: 720 }
    expect(clampPanelWidth({ width: 50, ...limits })).toBe(200)
    expect(clampPanelWidth({ width: 10000, ...limits })).toBe(720)
    expect(clampPanelWidth({ width: 300.4, ...limits })).toBe(300)
  })
})
