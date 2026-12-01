import { isMetaItemNameDuplicate, validateMetaItemName } from '@core/survey/metaItemNameValidator'
import * as Validation from '@core/validation/validation'

type Item = { uuid: string; name: string }

const items: Item[] = [
  { uuid: '1', name: 'tree_species' },
  { uuid: '2', name: 'land_use' },
]
const getName = (item: Item) => item.name
const duplicateErrorKey = Validation.messageKeys.categoryImport.nameDuplicate

describe('metaItemNameValidator', () => {
  describe('isMetaItemNameDuplicate', () => {
    it('is true when another item has the same name', () => {
      expect(isMetaItemNameDuplicate({ items, getName, name: 'land_use' })).toBe(true)
    })

    it('is false when only the item itself has the name', () => {
      expect(isMetaItemNameDuplicate({ items, getName, name: 'land_use', uuid: '2' })).toBe(false)
    })

    it('is false for a new or blank name', () => {
      expect(isMetaItemNameDuplicate({ items, getName, name: 'soil' })).toBe(false)
      expect(isMetaItemNameDuplicate({ items: [...items, { uuid: '3', name: '' }], getName, name: '' })).toBe(false)
    })
  })

  describe('validateMetaItemName', () => {
    const validate = (name: string, nameDuplicate = false) =>
      validateMetaItemName({ name, nameDuplicate, duplicateErrorKey })

    it('accepts a valid unique name', () => {
      expect(validate('soil')).toBeNull()
    })

    it('requires the name', () => {
      expect(validate('')?.key).toBe(Validation.messageKeys.nameRequired)
    })

    it('rejects an invalid name', () => {
      expect(validate('1_soil')?.key).toBe(Validation.messageKeys.nameInvalid)
    })

    it('rejects a reserved word', () => {
      expect(validate('category')?.key).toBe(Validation.messageKeys.nameCannotBeKeyword)
    })

    it('rejects a duplicate name with the given key and the name as param', () => {
      expect(validate('land_use', true)).toEqual({ key: duplicateErrorKey, params: { name: 'land_use' } })
    })
  })
})
