import { fileFormats } from '../../utils/flatDataImportTestUtils'
import { getContextUser } from '../config/context'

import * as TableImportTest from './_record/tableImportTest'

describe.each(fileFormats)('Table import (%s)', (fileFormat) => {
  test('Table template omits ancestor key columns', () =>
    TableImportTest.tableImportTemplateOmitsAncestorKeysTest({ user: getContextUser(), fileFormat }))

  test('Scoped import updates and adds rows under the open record parent', () =>
    TableImportTest.tableImportScopedToOpenRecordTest({ user: getContextUser(), fileFormat }))
})