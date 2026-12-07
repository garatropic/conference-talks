import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { defineRegistry, JrRenderer, type JrActionEvent, type Spec, validateSpec } from '@ng-json-render/core';
import { z } from 'zod';
import comparison from '../fixtures/json-render-example.json';
import { seatMapFor } from '../fixtures/scenario';
import { DemoPanel } from './views/demo-panel';
import { FlightResults } from './views/flight-results';
import { JsonFlightRow } from './views/json-flight-row';
import { SeatMapCard } from './views/seat-map-card';

const registry = defineRegistry({
  FlightComparison: FlightResults,
  FlightRow: JsonFlightRow,
  SeatMap: SeatMapCard,
});

const flightSelection = z.object({ flightId: z.string() });

@Component({
  selector: 'demo-json-render',
  imports: [DemoPanel, JrRenderer],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <demo-panel title="json-render"
      description="Render a catalog of Angular components with Garatropic’s @ng-json-render/core."
      [reply]="spec()" [action]="action()">
      <p class="visually-hidden" role="status">{{ status() }}</p>
      <jr-renderer [spec]="spec()" [registry]="registry" (action)="viewSeats($event)" />
      @if (action()) {
        <button type="button" class="secondary" (click)="backToResults()">Back to results</button>
      }
    </demo-panel>
  `,
})
export class JsonRenderDemo {
  protected readonly registry = registry;
  protected readonly spec = signal<Spec>(comparison);
  protected readonly action = signal<{ action: string; nodeId: string; payload: { flightId: string } } | null>(null);
  protected readonly status = signal('');

  protected viewSeats(event: JrActionEvent) {
    if (event.action !== 'view_seats') return;

    const payload = flightSelection.safeParse(event.payload);
    const response = payload.success ? seatMapFor(payload.data.flightId) : undefined;
    if (!payload.success || !response) {
      this.status.set('That flight is no longer in your results.');
      return;
    }

    const nextSpec: Spec = {
      root: 'seats',
      elements: { seats: { type: 'SeatMap', props: response.instruction.props } },
    };
    if (!validateSpec(nextSpec).valid) {
      this.status.set('We couldn’t display this seat map.');
      return;
    }

    this.action.set({ action: event.action, nodeId: event.nodeId, payload: payload.data });
    this.spec.set(nextSpec);
    this.status.set('Sample seat map loaded for ' + payload.data.flightId + '.');
  }

  protected backToResults() {
    this.action.set(null);
    this.spec.set(comparison);
    this.status.set('The two flight results are displayed.');
  }
}
