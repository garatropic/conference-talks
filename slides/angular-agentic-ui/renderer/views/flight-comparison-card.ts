import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { type Flight } from '../../fixtures/scenario';
import { FlightResults } from './flight-results';
import { FlightRow } from './flight-row';

@Component({
  selector: 'demo-flight-comparison-card',
  imports: [FlightResults, FlightRow],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <demo-flight-results [route]="origin() + ' → ' + destination()" [date]="date()" [budget]="highlightUnder()">
      @for (flight of flights(); track flight.id) {
        <!-- #region handle-selection -->
        <demo-flight-row [flight]="flight" [pending]="pending()"
          (selected)="selectFlight()($event)" />
        <!-- #endregion handle-selection -->
      }
    </demo-flight-results>
  `,
})
export class FlightComparisonCard {
  // #region card-inputs
  readonly origin = input.required<string>();
  readonly destination = input.required<string>();
  readonly date = input.required<string>();
  readonly highlightUnder = input<number>();
  readonly flights = input.required<Flight[]>();
  // #endregion card-inputs
  readonly pending = input(false);
  readonly selectFlight = input.required<(flightId: string) => void>();
}
