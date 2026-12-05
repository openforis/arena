import { Countries } from '@core/countries'

describe('Countries.getCodeByAlpha2', () => {
  it('returns the alpha-3 code of an alpha-2 code', () => {
    expect(Countries.getCodeByAlpha2('IT')).toBe('ITA')
    expect(Countries.getCodeByAlpha2('KE')).toBe('KEN')
    expect(Countries.getCodeByAlpha2('US')).toBe('USA')
  })

  it('returns null for an unknown code', () => {
    expect(Countries.getCodeByAlpha2('XX')).toBeNull()
  })

  it('has a distinct alpha-2 code for every country', () => {
    const alpha2Codes = Countries.list.map((country) => country.alpha2)
    expect(alpha2Codes.every((code) => /^[A-Z]{2}$/.test(code))).toBe(true)
    expect(new Set(alpha2Codes).size).toBe(Countries.list.length)
  })
})
