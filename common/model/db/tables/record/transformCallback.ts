import * as A from '../../../../../core/arena'
import * as Validation from '../../../../../core/validation/validation'

// validation is kept as it is (not camelized)
const camelizeRecordRow = A.camelizePartial({ skip: [Validation.keys.validation] })

// transforms a row of the record table into a record (with only the validation counts if includeValidationFields is false)
const recordTransformCallback =
  (surveyId: number, includeValidationFields = true) =>
  (row: Record<string, any>): Record<string, any> => {
    const validation = Validation.getValidation(row)
    // a single new object: camelized columns, survey id and validation set on it
    const record: Record<string, any> = row ? camelizeRecordRow(row) : {}
    record.surveyId = surveyId
    record[Validation.keys.validation] = includeValidationFields
      ? validation
      : {
          ...Validation.newInstance(Validation.isValid(validation)),
          [Validation.keys.counts]: Validation.getCounts(validation),
        }
    return record
  }

export default recordTransformCallback
