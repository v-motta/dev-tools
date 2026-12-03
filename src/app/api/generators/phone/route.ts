import {
  badRequest,
  generatorResponse,
  parseBooleanParam,
  parseChoiceParam,
  parseStateParam,
} from '@/lib/api'
import { generatePhone, PHONE_TYPES, randomDDD } from '@/utils/generate-phone'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)

  const type = parseChoiceParam(searchParams, 'type', PHONE_TYPES, 'mobile')
  if (!type) return badRequest('type must be "mobile" or "landline".')

  const state = parseStateParam(searchParams)
  if (state === null)
    return badRequest('state must be a state code, e.g. "SP".')

  const formatted = parseBooleanParam(searchParams, 'formatted', true)
  if (formatted === null) return badRequest('formatted must be true or false.')

  return generatorResponse(searchParams, 'phone', () =>
    generatePhone(randomDDD(state), type, formatted)
  )
}
