import { pick, randomInt } from './random'
import type { StateCode } from './states'

export const PHONE_TYPES = ['mobile', 'landline'] as const
export type PhoneType = (typeof PHONE_TYPES)[number]

/** Every area code (DDD) in use, by state, as assigned by Anatel. */
const DDDS_BY_STATE: Record<StateCode, string[]> = {
  AC: ['68'],
  AL: ['82'],
  AP: ['96'],
  AM: ['92', '97'],
  BA: ['71', '73', '74', '75', '77'],
  CE: ['85', '88'],
  DF: ['61'],
  ES: ['27', '28'],
  GO: ['62', '64'],
  MA: ['98', '99'],
  MT: ['65', '66'],
  MS: ['67'],
  MG: ['31', '32', '33', '34', '35', '37', '38'],
  PA: ['91', '93', '94'],
  PB: ['83'],
  PR: ['41', '42', '43', '44', '45', '46'],
  PE: ['81', '87'],
  PI: ['86', '89'],
  RJ: ['21', '22', '24'],
  RN: ['84'],
  RS: ['51', '53', '54', '55'],
  RO: ['69'],
  RR: ['95'],
  SC: ['47', '48', '49'],
  SP: ['11', '12', '13', '14', '15', '16', '17', '18', '19'],
  SE: ['79'],
  TO: ['63'],
}

const ALL_DDDS = Object.values(DDDS_BY_STATE).flat()

/** A valid area code, from the given state or from any of them. */
export function randomDDD(state?: StateCode) {
  return pick(state ? DDDS_BY_STATE[state] : ALL_DDDS)
}

/**
 * A phone number in an area code: mobiles have 9 digits and start with 9,
 * landlines have 8 and start with 2 to 5, e.g. (11) 98765-4321 or
 * (11) 3456-7890, or only the digits when not formatted.
 */
export function generatePhone(
  ddd: string,
  type: PhoneType,
  formatted = true
) {
  const prefix =
    type === 'mobile' ? `9${randomInt(6, 9)}` : String(randomInt(2, 5))
  const middle = `${prefix}${String(randomInt(0, 999)).padStart(3, '0')}`
  const last = String(randomInt(0, 9999)).padStart(4, '0')

  return formatted ? `(${ddd}) ${middle}-${last}` : `${ddd}${middle}${last}`
}
