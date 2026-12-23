import { ArenaValidationFields, ArenaValidationResult, ValidationFactory, Validations } from '@openforis/arena-core'

// Const objectInvalid = {
//   [keys.valid]: false,
//   [keys.errors]: [{ key: 'error_key', params }],
//   [keys.warnings]: [{ key: 'error_key', params }],
//   [keys.fields]: {
//      'aaa': {
//        [keys.valid]: false,
//        [keys.errors]: [{ key: 'error_key', params }],
//        [keys.warnings]: [{ key: 'error_key', params }],
//        [keys.fields]: {
//          'bbb': {
//            [keys.valid]: false,
//            [keys.errors]: [{ key: 'error_key', params }],
//            [keys.warnings]: [{ key: 'error_key', params }],
//        }
//     }
//   },
// }

export const keys = Validations.keys

export { ValidatorErrorKeys as messageKeys } from './_validator/validatorErrorKeys'

// ====== CREATE

export const newInstance = (
  valid: boolean = true,
  fields: ArenaValidationFields = {},
  errors: ArenaValidationResult[] = [],
  warnings: ArenaValidationResult[] = []
) => ValidationFactory.createInstance({ valid, fields, errors, warnings })

export const {
  isValid,
  isNotValid,
  getFieldValidations,
  getFieldValidation,
  getFieldValidationsByFields,
  getErrors,
  hasErrors: isError,
  getWarnings,
  hasWarnings: isWarning,
  getCounts,
  getErrorsCount,
  getWarningsCount,
  cleanup,
  recalculateValidity,
  updateCounts,
  setValid,
  setFieldValidation: setField,
  setErrors,
  setWarnings,
  assocFieldValidation,
  dissocFieldValidation,
  mergeValidation,
  mergeFieldValidations,
  getValidation,
  hasValidation,
  isObjValid,
  assocValidation,
  dissocValidation,
} = Validations
