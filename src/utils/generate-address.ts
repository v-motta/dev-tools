import addresses from '@/data/addresses.json'
import { pick } from './random'
import type { StateCode } from './states'

/** A real address from ViaCEP, built by `bun run build:addresses`. */
export type Address = (typeof addresses)[number]

export function formatCEP(cep: string) {
  return cep.replace(/^(\d{5})(\d{3})$/, '$1-$2')
}

/** A real CEP with its street, neighborhood, city and area code. */
export function pickAddress(state?: StateCode): Address {
  const candidates = state
    ? addresses.filter((address) => address.state === state)
    : addresses

  return pick(candidates)
}
