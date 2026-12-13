export { v4 as uuidv4 } from 'uuid'

// uuid (versions 1-5) pattern, case-insensitive; also used in SQL regular expressions (~* operator)
export const uuidPattern = '^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$'

const uuidRegExp = new RegExp(uuidPattern, 'i')

export const isUuid = (value: string): boolean => value.length === 36 && uuidRegExp.test(value)
