import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { fare, type Flight, timeLabel } from '../../fixtures/scenario';

@Component({
  selector: 'demo-flight-row',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div><strong>{{ flight().airline }}</strong><small>{{ flight().id }}</small></div>
    <strong>{{ timeLabel(flight().departureTime) }} → {{ timeLabel(flight().arrivalTime) }}</strong>
    <strong class="fare">{{ fare(flight().price) }}</strong>
    <!-- #region emit-selection -->
    <button type="button"
      [attr.aria-label]="'View seats for ' + flight().id"
      [disabled]="pending()"
      (click)="selected.emit(flight().id)">
      View seats
    </button>
    <!-- #endregion emit-selection -->
  `,
  styles: `
    :host { display: grid; grid-template-columns: 1.2fr 1fr .8fr auto; align-items: center; gap: 12px; padding: 14px 16px; border-bottom: 1px solid var(--line); }
    small { display: block; color: var(--muted); margin-top: 4px; }
    .fare { color: var(--accent); white-space: nowrap; }
    @media (max-width: 580px) { :host { grid-template-columns: 1fr auto; } }
  `,
})
export class FlightRow {
  // #region row-api
  readonly flight = input.required<Flight>();
  readonly pending = input(false);
  readonly selected = output<string>();
  // #endregion row-api
  protected readonly fare = fare;
  protected readonly timeLabel = timeLabel;
}
