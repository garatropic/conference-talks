import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { dateLabel, fare } from '../../fixtures/scenario';

@Component({
  selector: 'demo-flight-results',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section aria-label="Flight results">
      <header>
        <div><h3>{{ route() }}</h3><p>{{ dateLabel(date()) }} · Before noon</p></div>
        @let limit = budget();
        @if (limit !== undefined) {
          <span>Under {{ fare(limit) }}</span>
        }
      </header>
      <ng-content />
      <footer>Simulated flight data · All times local</footer>
    </section>
  `,
  styles: `
    section { background: white; border: 1px solid var(--line); border-radius: 16px; overflow: hidden; }
    header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; padding: 16px; background: var(--wash); }
    h3 { font-size: 1.45rem; line-height: 1.1; margin: 0; }
    header p { color: var(--muted); margin: 6px 0 0; }
    header span { color: var(--accent); font-weight: 750; }
    footer { padding: 10px 16px; color: var(--muted); font-size: .86rem; }
  `,
})
export class FlightResults {
  readonly route = input.required<string>();
  readonly date = input.required<string>();
  readonly budget = input<number>();
  protected readonly dateLabel = dateLabel;
  protected readonly fare = fare;
}
