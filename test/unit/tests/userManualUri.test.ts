import { getUserManualUri } from '@webapp/app/appModules'

const baseUrl = 'https://openforis.github.io/arena/'

describe('User manual URI', () => {
  test.each([
    ['fr', 'arena-user-manual-fr.pdf'],
    ['es-ES', 'arena-user-manual-es.pdf'],
    ['en', 'arena-user-manual-en.pdf'],
    ['ru', 'arena-user-manual-en.pdf'],
    [undefined, 'arena-user-manual-en.pdf'],
  ])('language %s', (lang, fileName) => {
    expect(getUserManualUri(lang)).toBe(`${baseUrl}${fileName}`)
  })
})
