import { isDefaultOutputFileName, newDefaultOutputFileName } from '@server/job/zipFileCreatorBaseJob'

describe('ZipFileCreatorBaseJob default output file name', () => {
  it('is random and accepted only for the same survey', () => {
    const fileName = newDefaultOutputFileName(5)
    expect(fileName).not.toEqual(newDefaultOutputFileName(5))
    expect(isDefaultOutputFileName({ fileName, surveyId: 5 })).toBe(true)
    expect(isDefaultOutputFileName({ fileName, surveyId: 6 })).toBe(false)
  })

  it.each([
    'export_5_1700000000000.zip',
    'export_5_../../etc/passwd.zip',
    'export_5_0f8fad5b-d9cb-469f-a165-70867728950e.zip/..',
    null,
  ])('refuses %p', (fileName) => {
    expect(isDefaultOutputFileName({ fileName, surveyId: 5 })).toBe(false)
  })
})
