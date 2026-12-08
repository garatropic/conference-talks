import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { fare, flights, timeLabel } from '../../fixtures/scenario';

@Component({
  selector: 'demo-seat-map-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section [attr.aria-label]="'Seat map for ' + flightId()">
      <header>
        <h3>Seat map for {{ flightId() }}</h3>
        @if (flight(); as option) {
          <p>{{ timeLabel(option.departureTime) }} departure · {{ option.airline }} · {{ fare(option.price) }}</p>
        }
      </header>
      <div class="cabin">
        @for (row of rowNumbers(); track row) {
          <div class="row" [style.--seats]="letters().length">
            <span>Row {{ row }}</span>
            @for (letter of letters(); track letter) {
              @let seat = row + letter;
              @let taken = occupiedSeats().has(seat);
              <span class="seat" [class.occupied]="taken" [class.aisle]="letter === 'D'">
                {{ seat }}<span aria-hidden="true">{{ taken ? ' ×' : '' }}</span>
                <span class="visually-hidden">{{ taken ? ' occupied' : ' available' }}</span>
              </span>
            }
          </div>
        }
      </div>
      <footer>Sample availability · × Occupied</footer>
    </section>
  `,
  styles: `
    section { background: white; border: 1px solid var(--line); border-radius: 16px; overflow: hidden; margin-bottom: 12px; }
    header { background: var(--wash); padding: 16px; }
    h3 { margin: 0; font-size: 1.45rem; }
    p { margin: 5px 0 0; color: var(--muted); }
    .cabin { display: grid; gap: 8px; padding: 16px; }
    .row { display: grid; grid-template-columns: 48px repeat(var(--seats), minmax(0, 48px)); align-items: center; font-size: .78rem; gap: 4px; }
    .seat { background: var(--wash); color: var(--accent); text-align: center; border: 1px solid var(--line); border-radius: 5px; padding: 7px 2px; font-weight: 750; white-space: nowrap; }
    .occupied { background: #eee9ef; color: var(--muted); }
    .aisle { margin-left: 4px; }
    footer { padding: 0 16px 12px; font-size: .86rem; color: var(--muted); }
  `,
})
export class SeatMapCard {
  readonly flightId = input.required<string>();
  readonly rows = input.required<number>();
  readonly seatsPerRow = input.required<number>();
  readonly occupied = input.required<string[]>();
  protected readonly flight = computed(() => flights.find(flight => flight.id === this.flightId()));
  protected readonly rowNumbers = computed(() => {
    const rows = this.rows();
    return Array.from({ length: Math.min(rows, 3) }, (_, index) => Math.max(1, rows - 2) + index);
  });
  protected readonly letters = computed(() => Array.from('ABCDEF').slice(0, this.seatsPerRow()));
  protected readonly occupiedSeats = computed(() => new Set(this.occupied()));
  protected readonly fare = fare;
  protected readonly timeLabel = timeLabel;
}
