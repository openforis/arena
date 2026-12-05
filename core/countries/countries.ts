import countriesData from './countries_data.json'

type CountryItem = {
  name: string
  // ISO 3166-1 alpha-2 code (the keys are alpha-3 codes)
  alpha2: string
}

type CountryMap = Record<string, CountryItem>

const data = countriesData as CountryMap

const list = Object.entries(data).map(([code, item]) => ({ code, ...item }))

const _getCountry = ({ code }: { code: string }): CountryItem | undefined => data[code]

const getCountryName = ({ code, defaultToCode = true }: { code: string; defaultToCode?: boolean }): string | null => {
  const country = _getCountry({ code })
  if (country) return country.name
  if (defaultToCode) return code
  return null
}

// alpha-3 code by alpha-2 code (e.g. "ITA" by "IT")
const codeByAlpha2: Record<string, string> = Object.fromEntries(list.map(({ code, alpha2 }) => [alpha2, code]))

const getCodeByAlpha2 = (alpha2: string): string | null => codeByAlpha2[alpha2] ?? null

export const Countries = {
  list,
  codeByAlpha2,
  getCountryName,
  getCodeByAlpha2,
}
