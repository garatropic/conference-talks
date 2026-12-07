import { BasicCatalog, SurfaceComponent, provideA2UI } from '@a2ui/angular';
import { injectBasicCatalogStyles } from '@a2ui/web_core/v1_0';
import { ChangeDetectionStrategy, Component, Injector, inject } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { Rehearsal } from './rehearsal';

@Component({
  selector: 'flight-rehearsal',
  imports: [SurfaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <main>
      <header>
        <p>Agentic UI with Angular</p>
        <h1>The flight comparison through A2UI</h1>
      </header>
      <p class="status" role="status">{{ rehearsal.status() }}</p>
      <div class="rehearsal">
        <a2ui-v09-surface surfaceId="flights" />
        @if (rehearsal.action(); as action) {
          <section>
            <h2>Action from the Angular renderer</h2>
            <pre>{{ action }}</pre>
            <button type="button" (click)="rehearsal.backToResults()">Back to results</button>
          </section>
        }
      </div>
      <p class="caption">Simulated flight data · Local fixture replay</p>
    </main>
  `,
  styles: `
    main { max-width: 960px; margin: 0 auto; padding: 36px 30px; }
    header p { color: #68189c; font-weight: 700; margin: 0; }
    h1 { font-size: clamp(1.9rem, 4vw, 3rem); margin: 8px 0 24px; letter-spacing: -.04em; }
    h2 { font-size: 1.1rem; margin: 0; }
    .status { font-size: 1.1rem; }
    .rehearsal { display: flex; flex-wrap: wrap; align-items: start; gap: 20px; }
    a2ui-v09-surface { flex: 2 1 400px; color: #20132f; }
    section { flex: 1 1 250px; padding: 18px; border-radius: 13px; background: #f5edff; }
    pre { white-space: pre-wrap; }
    button { background: #68189c; color: #fff; border: 0; border-radius: 7px; padding: 8px 14px; }
    button:focus-visible { outline: 3px solid #7702ff; outline-offset: 3px; }
    .caption { color: #574762; }
  `,
})
class FlightRehearsal {
  protected readonly rehearsal = inject(Rehearsal);

  constructor() {
    void this.rehearsal.load();
  }
}

injectBasicCatalogStyles();
void bootstrapApplication(FlightRehearsal, {
  providers: [
    provideA2UI(() => {
      const injector = inject(Injector);
      return {
        catalogs: [new BasicCatalog()],
        actionHandler: action => void injector.get(Rehearsal).select(action),
      };
    }),
  ],
});
