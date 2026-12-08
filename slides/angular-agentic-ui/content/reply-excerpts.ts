import { flights, search, type SeatMapData } from '../fixtures/scenario'

const flightRows = flights.map(({ id, price }) => `{"id": ${JSON.stringify(id)}, "price": ${price}}`)

export const flightReplyExcerpt = `{
  "component": ${JSON.stringify(search.instruction.component)},
  "inputs": {
    "flights": [
      ${flightRows.join(',\n      ')}
    ]
  }
}`

export function seatReplyExcerpt(instruction: { component: string; inputs: SeatMapData }) {
  return JSON.stringify({
    component: instruction.component,
    inputs: { flightId: instruction.inputs.flightId },
  }, null, 2)
}
