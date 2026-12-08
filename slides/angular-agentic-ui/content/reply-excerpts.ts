import { search, selectedFlight, type SeatMapData } from '../fixtures/scenario'

const { id, price } = selectedFlight

export const flightReplyExcerpt = JSON.stringify({
  component: search.instruction.component,
  inputs: { flights: [{ id, price }] },
}, null, 2)

export function seatReplyExcerpt(instruction: { component: string; inputs: SeatMapData }) {
  return JSON.stringify({
    component: instruction.component,
    inputs: { flightId: instruction.inputs.flightId },
  }, null, 2)
}
