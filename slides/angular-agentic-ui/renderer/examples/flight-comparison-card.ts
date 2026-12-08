import { Component, input, output } from '@angular/core';
import type { Flight } from '../../fixtures/scenario';

// #region component-example
@Component({
  template: `
    @for (flight of flights(); track flight.id) {
      <button type="button" (click)="flightSelected.emit(flight.id)">
        View seats for {{ flight.id }}
      </button>
    }
  `,
})
export class FlightComparisonCard {
  readonly flights = input.required<Flight[]>();
  readonly flightSelected = output<string>();
}
// #endregion component-example
