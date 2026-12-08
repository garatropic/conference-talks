import { z } from 'zod'

// #region flight-shape
const flight = z.object({
  id: z.string(),
  airline: z.string(),
  price: z.number().nonnegative(),
  departureTime: z.string(),
  arrivalTime: z.string(),
  durationMinutes: z.number(),
  recommended: z.boolean().optional(),
})
// #endregion flight-shape

// The workshop reply carries either text or inputs for a flight comparison component.
export const flightSearchResponse = z.discriminatedUnion('kind', [
  z.object({ kind: z.literal('text'), text: z.string() }),
  z.object({
    kind: z.literal('component'),
    instruction: z.object({
      component: z.literal('FlightComparisonCard'),
      message: z.string(),
      inputs: z.object({
        origin: z.string(),
        destination: z.string(),
        date: z.string(),
        highlightUnder: z.number().optional(),
        flights: z.array(flight).min(2).max(5),
      }),
    }),
  }),
])

export const seatMapResponse = z.object({
  kind: z.literal('component'),
  instruction: z.object({
    component: z.literal('SeatMapCard'),
    message: z.string(),
    inputs: z.object({
      flightId: z.string(),
      rows: z.number().int().positive(),
      seatsPerRow: z.number().int().min(1).max(6),
      occupied: z.array(z.string()),
    }),
  }),
})
