import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { type Flight } from '../../fixtures/scenario';
import { FlightResults } from './flight-results';
import { FlightRow } from './flight-row';

@Component({
  selector: 'demo-flight-comparison-card',
  imports: [FlightResults, FlightRow],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <demo-flight-results [route]="origin() + ' → ' + destination()" [date]="date()" [budget]="highlightUnder()">
      <!-- #region handle-selection -->
      @for (flight of flights(); track flight.id) {
        <demo-flight-row [flight]="flight" [pending]="pending()"
          (selected)="flightSelected.emit($event)" />
      }
      <!-- #endregion handle-selection -->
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
  // #region card-output
  readonly flightSelected = output<string>();
  // #endregion card-output
}
