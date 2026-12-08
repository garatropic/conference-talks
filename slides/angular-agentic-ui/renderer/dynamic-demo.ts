import { NgComponentOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, signal, type Type } from '@angular/core';
import { flightSearchResponse, seatMapResponse } from '../fixtures/contract';
import { askDate, search, seatMapFor } from '../fixtures/scenario';
import { DemoPanel } from './views/demo-panel';
import { FlightComparisonCard } from './views/flight-comparison-card';
import { SeatMapCard } from './views/seat-map-card';

const unknownReply = {
  ...search,
  instruction: { ...search.instruction, component: 'FlightTimeline' },
};

const flightProps = search.instruction.props;
const invalidFareReply = {
  ...search,
  instruction: {
    ...search.instruction,
    props: {
      ...flightProps,
      flights: flightProps.flights.map((flight, index) =>
        index === 0 ? { ...flight, price: 'KSh 6,800' } : flight),
    },
  },
};

// #region component-registry
const registry = {
  FlightComparisonCard,
  SeatMapCard,
} satisfies Record<string, Type<unknown>>;
// #endregion component-registry

type View = { text: string } | { component: Type<unknown>; inputs: Record<string, unknown> };

@Component({
  selector: 'demo-dynamic',
  imports: [DemoPanel, NgComponentOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <demo-panel title="Dynamic Angular components"
      description="Validate the reply, look up the component name, and pass its data to Angular inputs."
      [reply]="reply()" [action]="action()">
      <div class="demo-options" aria-label="Example replies">
        <button type="button" class="secondary" (click)="showSearch()">Flight reply</button>
        <button type="button" class="secondary" (click)="showText()">Text reply</button>
        <button type="button" class="secondary" (click)="showInvalidFare()">Invalid fare</button>
        <button type="button" class="secondary" (click)="showUnknown()">Unknown component</button>
      </div>
      <p class="visually-hidden" role="status">{{ status() }}</p>
      @if (view(); as current) {
        @if ('text' in current) {
          <p class="message">{{ current.text }}</p>
        } @else {
          <!-- #region component-outlet -->
          <ng-container
            *ngComponentOutlet="current.component; inputs: current.inputs" />
          <!-- #endregion component-outlet -->
          @if (action()) {
            <button type="button" class="secondary" (click)="showSearch()">Back to results</button>
          }
        }
      } @else {
        <p class="message" role="alert">We couldn’t display this flight reply. Choose Flight reply to return to the results.</p>
      }
    </demo-panel>
  `,
})
export class DynamicDemo {
  protected readonly reply = signal<unknown>(search);
  protected readonly action = signal<{ type: string; flightId: string } | null>(null);
  protected readonly status = signal('');

  protected readonly view = computed<View | null>(() => {
    // #region parse-flight-reply
    const reply = this.reply();
    const flight = flightSearchResponse.safeParse(reply);
    if (flight.success) {
      if (flight.data.kind === 'text') return { text: flight.data.text };

      const { component, props } = flight.data.instruction;
      return {
        component: registry[component],
        inputs: { ...props, selectFlight: this.selectFlight },
      };
    }
    // #endregion parse-flight-reply

    const seat = seatMapResponse.safeParse(reply);
    if (seat.success) {
      const { component, props } = seat.data.instruction;
      return { component: registry[component], inputs: { props } };
    }

    return null;
  });

  protected showSearch() {
    this.show(search, 'The two flight results are displayed.');
  }

  protected showText() {
    this.show(askDate, askDate.text);
  }

  protected showUnknown() {
    this.show(unknownReply, '');
  }

  protected showInvalidFare() {
    this.show(invalidFareReply, '');
  }

  private show(reply: unknown, status: string) {
    this.reply.set(reply);
    this.action.set(null);
    this.status.set(status);
  }

  private readonly selectFlight = (flightId: string) => {
    const reply = seatMapFor(flightId);
    if (!reply) return;

    this.action.set({ type: 'FLIGHT_SELECTED', flightId });
    this.reply.set(reply);
    this.status.set('Sample seat map loaded for ' + flightId + '.');
  };
}
