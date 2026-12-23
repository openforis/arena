import type { ArenaUuid } from '@openforis/arena-core'

import {
  checkMetaItemNameNotDuplicate,
  isMetaItemNameDuplicate,
  validateMetaItemName,
} from '@core/survey/metaItemNameValidator'
import { StatusCodes } from '@core/systemError'
import * as Validation from '@core/validation/validation'

type Item = { uuid: ArenaUuid; name: string }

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

  describe('checkMetaItemNameNotDuplicate', () => {
    const check = (name: string, uuid: ArenaUuid) =>
      checkMetaItemNameNotDuplicate({ items, getName, name, uuid, errorKey: duplicateErrorKey })

    it('throws a bad request error with the given key and the name as param when the name is used', () => {
      let error: any = null
      try {
        check('land_use', '1')
      } catch (e) {
        error = e
      }
      expect(error?.key).toBe(duplicateErrorKey)
      expect(error?.params).toEqual({ name: 'land_use' })
      expect(error?.statusCode).toBe(StatusCodes.BAD_REQUEST)
    })

    it('does not throw for the name of the item itself or a new name', () => {
      expect(() => check('land_use', '2')).not.toThrow()
      expect(() => check('soil', '1')).not.toThrow()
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
