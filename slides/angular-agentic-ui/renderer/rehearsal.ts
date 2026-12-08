import { A2uiRendererService } from '@a2ui/angular';
import { type ActionPayload } from '@a2ui/web_core/v1_0';
import { Injectable, inject, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class Rehearsal {
  private readonly renderer = inject(A2uiRendererService);
  private initialMessages: unknown[] = [];
  private seatUpdates = new Map<string, Record<string, unknown>>();
  readonly status = signal('Loading the saved flight results…');
  readonly action = signal<{ version: '1.0'; action: ActionPayload } | null>(null);
  readonly reply = signal<unknown>(null);
  readonly busy = signal(false);

  async load(): Promise<void> {
    try {
      const [stream, updates] = await Promise.all([
        fetch('fixtures/a2ui-v1.jsonl'),
        fetch('fixtures/a2ui-seat-updates.json'),
      ]);
      if (!stream.ok || !updates.ok) throw new Error('Missing rehearsal fixture');

      const lines = (await stream.text()).trim().split('\n');
      this.initialMessages = lines.slice(0, 3).map(line => JSON.parse(line));
      this.seatUpdates = new Map(Object.entries(await updates.json()));
      await this.renderer.processMessagesAsync(this.initialMessages);
      this.reply.set(this.initialMessages);
      this.status.set('Choose a flight to view sample seats.');
    } catch {
      this.status.set('We couldn’t load the saved flight results. Reload to try again.');
    }
  }

  async select(action: ActionPayload): Promise<void> {
    if (this.busy()) return;

    // #region a2ui-selection
    const flightId = action.context?.['flightId'];
    const update = typeof flightId === 'string'
      && action.surfaceId === 'flights'
      && action.name === 'view_seats'
      ? this.seatUpdates.get(flightId)
      : undefined;
    if (!update) {
      this.status.set('That flight is no longer in your results.');
      return;
    }
    // #endregion a2ui-selection

    this.busy.set(true);
    try {
      await this.renderer.processMessagesAsync(update);
      this.action.set({ version: '1.0', action });
      this.reply.set(update);
      this.status.set('Sample seat map loaded for ' + flightId + '.');
    } catch {
      this.status.set('We couldn’t show the sample seats. Try again.');
    } finally {
      this.busy.set(false);
    }
  }

  async backToResults(): Promise<void> {
    this.busy.set(true);
    try {
      await this.renderer.processMessagesAsync(this.initialMessages.slice(1));
      this.action.set(null);
      this.reply.set(this.initialMessages);
      this.status.set('Choose a flight to view sample seats.');
    } catch {
      this.status.set('We couldn’t restore the sample results. Reload to try again.');
    } finally {
      this.busy.set(false);
    }
  }
}
