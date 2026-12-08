import askDate from './ask-date.json'
import search from './flight-search.json'
import kenyaAirwaysSeats from './seat-map.json'
import jambojetSeats from './jambojet-seats.json'

export { askDate, search }
export const request = 'I’m looking for a morning flight from Nairobi to Mombasa for under KSh 8,000.'
export const dateAnswer = 'Friday, 18 December.'
export const flights = search.instruction.inputs.flights
export const selectedFlight = flights[1]
export const seatMaps = [jambojetSeats, kenyaAirwaysSeats]

export type Flight = (typeof flights)[number]
export type FlightSearchData = typeof search.instruction.inputs
export type SeatMapData = typeof kenyaAirwaysSeats.instruction.inputs

const money = new Intl.NumberFormat('en-KE')
const date = new Intl.DateTimeFormat('en-GB', {
  weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
})

export function dateLabel(isoDate: string) {
  return date.format(new Date(isoDate))
}

export function fare(price: number) {
  return 'KSh ' + money.format(price)
}

export function timeLabel(time: string) {
  return time.replace(' AM', '')
}

export function seatMapFor(flightId: string) {
  return seatMaps.find(({ instruction }) => instruction.inputs.flightId === flightId)
}

export function sampleSeatRows({ rows, seatsPerRow, occupied }: SeatMapData) {
  const letters = Array.from('ABCDEF').slice(0, seatsPerRow)
  const taken = new Set(occupied)
  const rowCount = Math.min(3, rows)

  return Array.from({ length: rowCount }, (_, index) => {
    const number = rows - rowCount + index + 1
    const seats = letters.map(letter => {
      const id = number + letter
      return { id, letter, occupied: taken.has(id) }
    })
    return { number, seats }
  })
}
