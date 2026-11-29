import type { ArenaSurvey, ArenaValidation, ArenaValidationResult } from '@openforis/arena-core'

import * as Validation from '@core/validation/validation'
import { ValidationUtils } from '@core/validation/validationUtils'

const i18n = {
  language: 'en',
  t: (key, params) => params?.text ?? key,
  exists: () => true,
}

describe('ValidationUtils.getJointMessages', () => {
  test('renders the message from a well-formed fields-map (error field, per Job.addError convention)', () => {
    const validation = Validation.newInstance(false, {
      error: Validation.newInstance(false, {}, [
        { key: 'appErrors:generic', params: { text: 'boom' } } as unknown as ArenaValidationResult,
      ]),
    })

    const messages = ValidationUtils.getJointMessages({ i18n, survey: {} as ArenaSurvey, showKeys: false })(validation)

    expect(messages).toEqual([{ severity: expect.anything(), text: 'boom' }])
  })

  test('normalizes a bare ValidationResult stored directly as the fields-map, instead of rendering "key"/"params" as invalid fields', () => {
    // Shape a job error row can end up with when persisted without going through Job.addError's
    // { error: { valid, errors: [...] } } wrapping (see failOrphanedByInstanceId / staleJobsCleanup).
    const bareResult = { key: 'appErrors:generic', params: { text: 'boom' } }
    const validation = Validation.newInstance(false, bareResult as unknown as Record<string, ArenaValidation>)

    const messages = ValidationUtils.getJointMessages({ i18n, survey: {} as ArenaSurvey, showKeys: false })(validation)

    expect(messages).toEqual([{ severity: expect.anything(), text: 'boom' }])
    expect(messages.some(({ text }) => text.includes('key') || text.includes('params'))).toBe(false)
  })

  describe('custom validation messages', () => {
    const survey = { info: { props: { languages: ['en', 'fr', 'es'] } } } as unknown as ArenaSurvey
    const validation = Validation.newInstance(false, {}, [
      {
        key: 'record.attribute.customValidation',
        messages: { en: 'Too many trees', fr: 'Trop d’arbres', es: '' },
      } as unknown as ArenaValidationResult,
    ])
    const getText = (lang?: string) =>
      ValidationUtils.getJointMessage({ i18n, survey, lang, showKeys: false })(validation)

    test('uses the message in the survey language', () => {
      expect(getText('fr')).toBe('Trop d’arbres')
    })

    test('falls back to the message in the survey default language when missing in the survey language', () => {
      expect(getText('es')).toBe('Too many trees')
      expect(getText('it')).toBe('Too many trees')
    })

    test('uses the UI language when the survey language is not specified', () => {
      expect(getText()).toBe('Too many trees')
    })
  })
})
