import { seatMapFor } from '../fixtures/scenario';

const seatDelayMs = 1200;

// #region request-seats
export async function requestSeats(
  flightId: string,
  activeIds: readonly string[],
  fail: boolean,
) {
  await new Promise(resolve => setTimeout(resolve, seatDelayMs));

  if (!activeIds.includes(flightId)) return null;
  if (fail) throw new Error('Simulated network failure');

  return seatMapFor(flightId) ?? null;
}
// #endregion request-seats
