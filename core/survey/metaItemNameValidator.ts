import type { ArenaUuid } from '@openforis/arena-core'

import * as StringUtils from '@core/stringUtils'
import SystemError, { StatusCodes } from '@core/systemError'
import * as Validation from '@core/validation/validation'
import * as Validator from '@core/validation/validator'

export type MetaItemNameValidationResult = { key: string; params?: Record<string, unknown> } | null

type MetaItem = { uuid?: ArenaUuid }

/**
 * Returns true if another item (with a different uuid) has the given name.
 */
export const isMetaItemNameDuplicate = <T extends MetaItem>({
  items,
  getName,
  name,
  uuid = null,
}: {
  items: T[]
  getName: (item: T) => string
  name: string
  uuid?: ArenaUuid | null
}): boolean => !StringUtils.isBlank(name) && items.some((item) => item.uuid !== uuid && getName(item) === name)

/**
 * Throws a bad request error with the given key if another item (with a different uuid) has the given name.
 */
export const checkMetaItemNameNotDuplicate = <T extends MetaItem>({
  items,
  getName,
  name,
  uuid,
  errorKey,
}: {
  items: T[]
  getName: (item: T) => string
  name: string
  uuid: ArenaUuid
  errorKey: string
}): void => {
  if (isMetaItemNameDuplicate({ items, getName, name, uuid })) {
    throw new SystemError(errorKey, { name }, StatusCodes.BAD_REQUEST)
  }
}

/**
 * Validates the name of a new category or taxonomy: required, valid, not a reserved word and not used by another one.
 * @param params.duplicateErrorKey - The key of the error returned when the name is already used.
 */
export const validateMetaItemName = ({
  name,
  nameDuplicate,
  duplicateErrorKey,
}: {
  name: string
  nameDuplicate: boolean
  duplicateErrorKey: string
}): MetaItemNameValidationResult => {
  if (StringUtils.isBlank(name)) {
    return { key: Validation.messageKeys.nameRequired }
  }
  const nameInvalid = Validator.validateName(Validation.messageKeys.nameInvalid)('name', { name })
  if (nameInvalid) {
    return nameInvalid as MetaItemNameValidationResult
  }
  if (Validator.isKeyword(name)) {
    return { key: Validation.messageKeys.nameCannotBeKeyword, params: { value: name } }
  }
  return nameDuplicate ? { key: duplicateErrorKey, params: { name } } : null
}
