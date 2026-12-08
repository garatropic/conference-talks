import { dateLabel, search, selectedFlight, timeLabel } from '../fixtures/scenario'
import actions from '../fixtures/a2ui-actions.json'

const flightId = selectedFlight.id
const flightTime = timeLabel(selectedFlight.departureTime)
const action = actions.find(message => message.action.context.flightId === flightId)!.action
const component = search.instruction.component

type Frame = {
  heading: string
  detail: string
  packet?: { text: string; direction: 'forward' | 'back' }
  view:
    | { kind: 'figures'; label: string; fields: ReadonlyArray<{ label: string; value: string; icon: string }> }
    | { kind: 'flights'; press?: boolean }
    | { kind: 'seats' }
}

type Outro = {
  endpoints: [string, string]
  frames: readonly Frame[]
}

export const outros: Record<1 | 2 | 3 | 4, Outro> = {
  1: {
    endpoints: ['Saved reply', 'Angular'],
    frames: [
      { heading: 'Start with the checked reply', detail: 'Asha’s two fares are ready to render.',
        view: { kind: 'figures', label: 'flight-search.json', fields: [
          { label: 'Component name', value: component, icon: 'code' },
          { label: 'Data', value: 'Two flights and their fares', icon: 'list' },
        ] } },
      { heading: 'Match the name and bind inputs', detail: 'The registry finds the Angular component and passes the flight data to it.',
        packet: { text: component, direction: 'forward' },
        view: { kind: 'figures', label: 'Angular component registry', fields: [
          { label: 'Component', value: component, icon: 'cards' },
          { label: 'Input bound', value: 'flights → two fares', icon: 'link' },
        ] } },
      { heading: 'The comparison is on screen', detail: 'Asha can now scan both fares and choose a departure.',
        view: { kind: 'flights' } },
    ],
  },
  2: {
    endpoints: ['Angular card', 'Server and assistant'],
    frames: [
      { heading: 'Asha sees the two fares', detail: 'She wants the ' + flightTime + ' departure so she has more time to get to the airport.',
        view: { kind: 'flights' } },
      { heading: 'Her click sends the flight ID', detail: 'Angular captures View seats as a named event. The server checks that this flight is still in her results.',
        packet: { text: 'FLIGHT_SELECTED · ' + flightId, direction: 'forward' },
        view: { kind: 'flights', press: true } },
      { heading: 'The next reply shows the seats', detail: 'Angular matches the reply to Asha’s selection and replaces the comparison.',
        packet: { text: 'SeatMapCard · ' + flightId, direction: 'back' },
        view: { kind: 'seats' } },
    ],
  },
  3: {
    endpoints: ['Client renderer', 'Agent'],
    frames: [
      { heading: 'The workshop app sends a selection', detail: 'Its own event names the action and carries the chosen flight ID.',
        view: { kind: 'figures', label: 'Custom Angular event', fields: [
          { label: 'Event', value: 'FLIGHT_SELECTED', icon: 'click' },
          { label: 'Selected flight', value: flightId, icon: 'flight' },
        ] } },
      { heading: 'Replay the click through A2UI', detail: 'An A2UI button sends a protocol action with the same flight ID in its context.',
        packet: { text: 'action · ' + flightId, direction: 'forward' },
        view: { kind: 'figures', label: 'A2UI v1.0 · Renderer to agent', fields: [
          { label: 'action.name', value: action.name, icon: 'click' },
          { label: 'action.context.flightId', value: action.context.flightId, icon: 'flight' },
        ] } },
      { heading: 'The agent updates the same surface', detail: 'The flights surface now shows seats for ' + flightId + '.',
        packet: { text: 'updateComponents · ' + action.surfaceId, direction: 'back' },
        view: { kind: 'seats' } },
    ],
  },
  4: {
    endpoints: ['Asha’s screen', 'Server and assistant'],
    frames: [
      { heading: 'Asha asks for a morning flight', detail: 'Her request and travel date give the app enough information to search.',
        view: { kind: 'figures', label: 'Asha’s request', fields: [
          { label: 'Route and date', value: 'Nairobi → Mombasa · ' + dateLabel(search.instruction.inputs.date), icon: 'flight' },
          { label: 'Time and budget', value: 'Before noon · Under KSh 8,000', icon: 'calendar' },
        ] } },
      { heading: 'The checked reply becomes a card', detail: 'The renderer uses its catalog to display the two morning fares.',
        packet: { text: 'Flight comparison', direction: 'back' },
        view: { kind: 'flights' } },
      { heading: 'Asha chooses the later flight', detail: 'View seats sends the flight ID. The server checks the selection.',
        packet: { text: 'View seats · ' + flightId, direction: 'forward' },
        view: { kind: 'flights', press: true } },
      { heading: 'Asha sees the right seat map', detail: 'Try it yourself. Pick the other flight and trace its ID from the action to the seat map.',
        packet: { text: 'Seat map · ' + flightId, direction: 'back' },
        view: { kind: 'seats' } },
    ],
  },
}
