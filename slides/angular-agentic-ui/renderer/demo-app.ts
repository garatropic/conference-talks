import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { A2uiDemo } from './a2ui-demo';
import { DynamicDemo } from './dynamic-demo';
import { InteractionDemo } from './interaction-demo';
import { JsonRenderDemo } from './json-render-demo';

const modes = [
  { id: 'dynamic', label: 'Dynamic components' },
  { id: 'interaction', label: 'Interaction loop' },
  { id: 'json-render', label: 'json-render' },
  { id: 'a2ui', label: 'A2UI' },
] as const;

@Component({
  selector: 'flight-rehearsal',
  imports: [DynamicDemo, InteractionDemo, JsonRenderDemo, A2uiDemo],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(window:hashchange)': 'readLocation()' },
  template: `
    <main>
      <header>
        <p class="route">Nairobi → Mombasa</p>
        <h1>Agentic UI with Angular</h1>
        <p class="summary">Render Asha’s flights, follow her seat selection, and compare the messages each renderer handles.</p>
      </header>
      <nav aria-label="Workshop demos">
        @for (item of modes; track item.id) {
          <a [href]="'#' + item.id" [attr.aria-current]="mode() === item.id ? 'page' : null">{{ item.label }}</a>
        }
      </nav>
      <div [hidden]="mode() !== 'dynamic'"><demo-dynamic /></div>
      <div [hidden]="mode() !== 'interaction'"><demo-interaction /></div>
      <div [hidden]="mode() !== 'json-render'"><demo-json-render /></div>
      <div [hidden]="mode() !== 'a2ui'"><demo-a2ui /></div>
      <p class="caption">Simulated flights and seat availability · Saved replies run locally</p>
    </main>
  `,
  styles: `
    main { max-width: 1100px; margin: auto; padding: clamp(20px, 4vw, 36px); }
    .route { color: var(--accent); font-weight: 750; margin: 0 0 7px; }
    h1 { font-size: clamp(2rem, 5.5vw, 3.6rem); line-height: 1; margin: 0; letter-spacing: -.05em; }
    .summary { color: var(--muted); max-width: 590px; line-height: 1.4; }
    nav { display: flex; flex-wrap: wrap; gap: 9px; margin: 18px 0; }
    nav a { display: block; border: 1px solid var(--line); border-radius: 9px; color: var(--accent); padding: 9px 14px; font-weight: 750; text-decoration: none; }
    nav a[aria-current] { background: var(--accent); border-color: var(--accent); color: white; }
    .caption { color: var(--muted); font-size: .87rem; margin-top: 30px; }
  `,
})
export class DemoApp {
  protected readonly modes = modes;
  protected readonly mode = signal(this.modeFromHash());

  protected readLocation() {
    this.mode.set(this.modeFromHash());
  }

  private modeFromHash() {
    return modes.find(item => '#' + item.id === location.hash)?.id ?? modes[0].id;
  }
}
