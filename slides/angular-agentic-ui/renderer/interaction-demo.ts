import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import type { z } from 'zod';
import { seatMapResponse } from '../fixtures/contract';
import { flights, search } from '../fixtures/scenario';
import { requestSeats } from './seat-gateway';
import { DemoPanel } from './views/demo-panel';
import { FlightComparisonCard } from './views/flight-comparison-card';
import { SeatMapCard } from './views/seat-map-card';

type SeatAction = { type: 'FLIGHT_SELECTED'; flightId: string; searchId: number };
type SeatReply = z.infer<typeof seatMapResponse>;
type SeatState =
  | { kind: 'idle' }
  | { kind: 'loading' | 'failed' | 'stale'; action: SeatAction }
  | { kind: 'ready'; action: SeatAction; reply: SeatReply };

const flightSearch = search.instruction.inputs;

@Component({
  selector: 'demo-interaction',
  imports: [DemoPanel, FlightComparisonCard, SeatMapCard],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <demo-panel title="The interaction loop"
      description="Submit a date, follow a seat action, and see how the app handles a late or failed reply."
      [reply]="traceReply()" [action]="action()">
      <form class="search" aria-label="Search flights" (submit)="submitSearch($event)">
        <label>Travel date
          <input #dateField type="date" required [value]="draftDate()"
            (input)="draftDate.set(dateField.value)" />
        </label>
        <button type="submit" class="secondary">Search</button>
      </form>
      @let current = state();
      <p class="status" role="status">{{ status() }}</p>
      @if (current.kind === 'ready') {
        @let seats = current.reply.instruction.inputs;
        <demo-seat-map-card [flightId]="seats.flightId" [rows]="seats.rows"
          [seatsPerRow]="seats.seatsPerRow" [occupied]="seats.occupied" />
        <button type="button" class="secondary" (click)="showResults()">Back to results</button>
      } @else if (results().length) {
        <demo-flight-comparison-card [origin]="route.origin" [destination]="route.destination"
          [date]="submittedDate()" [highlightUnder]="route.highlightUnder"
          [flights]="results()" [pending]="current.kind === 'loading'"
          (flightSelected)="viewSeats($event)" />
        <div class="controls">
          @if (current.kind === 'failed') {
            <button type="button" (click)="viewSeats(current.action.flightId)">Try again</button>
          }
          <label><input #failure type="checkbox" [checked]="failNext()"
            (change)="failNext.set(failure.checked)" /> Fail next seat request</label>
          <button type="button" class="secondary" [disabled]="current.kind === 'loading'"
            (click)="viewSeats('KQ-999')">Try stale ID</button>
        </div>
      }
    </demo-panel>
  `,
  styles: `
    .search, .controls { display: flex; flex-wrap: wrap; align-items: end; gap: 8px 12px; }
    .search label { display: grid; gap: 4px; font-weight: 700; }
    input[type="date"] { background: white; border: 1px solid var(--line); padding: 6px 8px; border-radius: 6px; font: inherit; }
    .status { min-height: 1.4em; color: var(--muted); margin: 10px 0; }
    .controls { align-items: center; margin-top: 12px; }
  `,
})
export class InteractionDemo {
  protected readonly route = flightSearch;
  protected readonly draftDate = signal(flightSearch.date);
  protected readonly submittedDate = signal(flightSearch.date);
  protected readonly state = signal<SeatState>({ kind: 'idle' });
  protected readonly failNext = signal(false);
  private readonly searchId = signal(1);

  protected readonly results = computed(() => this.submittedDate() === flightSearch.date ? flights : []);
  protected readonly action = computed(() => {
    const current = this.state();
    return current.kind === 'idle' ? null : current.action;
  });

  protected readonly status = computed(() => {
    const current = this.state();
    switch (current.kind) {
      case 'loading': return 'Loading seats for ' + current.action.flightId + '…';
      case 'failed': return 'Couldn’t load seats for ' + current.action.flightId + '. Try again.';
      case 'stale': return 'That flight is no longer in the current search.';
      case 'ready': return 'Sample seat map loaded for ' + current.action.flightId + '.';
      case 'idle': return this.results().length
        ? 'Choose a flight to view its seats.'
        : 'No sample flights for this date. Search for 18 December 2026.';
    }
  });

  protected readonly traceReply = computed(() => {
    const current = this.state();
    switch (current.kind) {
      case 'ready': return current.reply;
      case 'idle': return this.results().length ? search : { kind: 'text', text: this.status() };
      case 'loading': return null;
      default: return { kind: 'error', message: this.status() };
    }
  });

  // #region submit-date
  protected submitSearch(event: Event) {
    event.preventDefault();
    this.submittedDate.set(this.draftDate());
    this.searchId.update(id => id + 1);
    this.showResults();
  }
  // #endregion submit-date

  protected showResults() {
    this.state.set({ kind: 'idle' });
  }

  // #region start-selection
  protected readonly viewSeats = async (flightId: string) => {
    if (this.state().kind === 'loading') return;

    const action: SeatAction = {
      type: 'FLIGHT_SELECTED', flightId, searchId: this.searchId(),
    };
    this.state.set({ kind: 'loading', action });
    // #endregion start-selection
    const activeIds = this.results().map(flight => flight.id);
    const fail = this.failNext();
    this.failNext.set(false);

    try {
      const raw = await requestSeats(action.flightId, activeIds, fail);
      if (!this.isCurrent(action)) return;

      if (!raw) {
        this.state.set({ kind: 'stale', action });
        return;
      }

      // #region validate-seat-reply
      const parsed = seatMapResponse.safeParse(raw);
      if (!parsed.success
        || parsed.data.instruction.inputs.flightId !== action.flightId) {
        this.state.set({ kind: 'failed', action });
        return;
      }
      this.state.set({ kind: 'ready', action, reply: parsed.data });
      // #endregion validate-seat-reply
    } catch {
      if (this.isCurrent(action)) this.state.set({ kind: 'failed', action });
    }
  };

  // #region current-selection
  private isCurrent(action: SeatAction) {
    const current = this.state();
    return current.kind === 'loading' && current.action === action
      && action.searchId === this.searchId();
  }
  // #endregion current-selection
}
