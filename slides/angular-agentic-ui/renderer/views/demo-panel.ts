import { JsonPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'demo-panel',
  imports: [JsonPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section>
      <h2>{{ title() }}</h2>
      <p class="description">{{ description() }}</p>
      <div class="panel">
        <div class="preview"><ng-content /></div>
        <aside aria-label="Message trace">
          <h3>Message trace</h3>
          @if (action(); as sent) {
            <h4>Action sent</h4>
            <pre tabindex="0">{{ sent | json }}</pre>
          }
          <h4>{{ action() ? 'Next reply' : 'Reply received' }}</h4>
          <pre tabindex="0">{{ reply() | json }}</pre>
        </aside>
      </div>
    </section>
  `,
  styles: `
    h2 { margin: 0; font-size: clamp(1.5rem, 4vw, 2.05rem); letter-spacing: -.03em; }
    .description { margin: 6px 0 18px; color: var(--muted); }
    .panel { display: grid; grid-template-columns: minmax(0, 1.58fr) minmax(0, 1fr); align-items: start; gap: 17px; }
    aside { background: var(--wash); border: 1px solid var(--line); border-radius: 16px; padding: 16px; min-width: 0; }
    h3 { margin: 0 0 10px; }
    h4 { font-size: .86rem; color: var(--accent); margin: 12px 0 5px; }
    pre { white-space: pre-wrap; overflow-wrap: anywhere; overflow: auto; max-height: 250px; margin: 0; padding: 10px; background: white; border: 1px solid var(--line); border-radius: 7px; font-size: .8rem; }
    @media (max-width: 860px) { .panel { grid-template-columns: minmax(0, 1fr); } }
  `,
})
export class DemoPanel {
  readonly title = input.required<string>();
  readonly description = input.required<string>();
  readonly reply = input.required<unknown>();
  readonly action = input<unknown>();
}
