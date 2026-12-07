import { SurfaceComponent } from '@a2ui/angular';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Rehearsal } from './rehearsal';
import { DemoPanel } from './views/demo-panel';

@Component({
  selector: 'demo-a2ui',
  imports: [DemoPanel, SurfaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <demo-panel title="A2UI v1.0"
      description="Render a surface with the official Angular renderer. Follow its action out and the update back."
      [reply]="rehearsal.reply()" [action]="rehearsal.action()">
      <p class="status" role="status">{{ rehearsal.status() }}</p>
      <a2ui-v09-surface surfaceId="flights" />
      @if (rehearsal.action()) {
        <button type="button" class="secondary" [disabled]="rehearsal.busy()"
          (click)="rehearsal.backToResults()">Back to results</button>
      }
    </demo-panel>
  `,
  styles: `
    a2ui-v09-surface { display: block; margin-block: 8px 12px; }
    .status { margin: 0 0 6px; color: var(--muted); }
  `,
})
export class A2uiDemo {
  protected readonly rehearsal = inject(Rehearsal);

  constructor() {
    void this.rehearsal.load();
  }
}
