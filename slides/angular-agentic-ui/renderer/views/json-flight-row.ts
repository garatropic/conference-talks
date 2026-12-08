import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { JR_CONTEXT } from '@ng-json-render/core';
import { type Flight } from '../../fixtures/scenario';
import { FlightRow } from './flight-row';

@Component({
  selector: 'demo-json-flight-row',
  imports: [FlightRow],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <!-- #region json-render-row -->
    <demo-flight-row [flight]="props()"
      (selected)="context.emit('press', { flightId: $event })" />
    <!-- #endregion json-render-row -->
  `,
})
export class JsonFlightRow {
  readonly props = input.required<Flight>();
  protected readonly context = inject(JR_CONTEXT);
}
