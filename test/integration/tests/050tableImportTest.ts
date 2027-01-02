import { fileFormats } from '../../utils/flatDataImportTestUtils'
import { getContextUser } from '../config/context'

import * as TableImportTest from './_record/tableImportTest'

describe.each(fileFormats)('Table import (%s)', (fileFormat) => {
  test('Table template omits ancestor key columns', () =>
    TableImportTest.tableImportTemplateOmitsAncestorKeysTest({ user: getContextUser(), fileFormat }))

  test('Scoped import updates and adds rows under the open record parent', () =>
    TableImportTest.tableImportScopedToOpenRecordTest({ user: getContextUser(), fileFormat }))

  test('Batch delete removes selected table rows in the open record', () =>
    TableImportTest.tableImportBatchDeleteSelectedRowsTest({ user: getContextUser(), fileFormat }))

  test('Dry-run skips an unchanged table row', () =>
    TableImportTest.tableImportSkipUnchangedRowTest({ user: getContextUser(), fileFormat }))

  test('Duplicate table keys in the file are errors and write nothing', () =>
    TableImportTest.tableImportDuplicateKeyIsErrorTest({ user: getContextUser(), fileFormat }))

  test('Scoped import adds and updates rows only in the open nested table', () =>
    TableImportTest.tableImportIntoNestedTableTest({ user: getContextUser(), fileFormat }))

  test('Failed validation writes nothing', () =>
    TableImportTest.tableImportFailedValidationWritesNothingTest({ user: getContextUser(), fileFormat }))
})
