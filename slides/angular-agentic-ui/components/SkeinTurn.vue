<script setup lang="ts">
import { computed } from 'vue'
import { useSlidePlayback } from '../composables/useSlidePlayback'

const steps = [
  'The Angular SDK sends Asha’s question to the Skein API.',
  'Skein queues the run in Redis. Its worker runs the LangGraph.js workflow.',
  'Skein saves the thread in PostgreSQL. Angular reads the reply and renders the chart.',
] as const
const { index, playing, showControls, togglePlayback, stepForward, stepBack } = useSlidePlayback(2, 1250, 2350)
const detail = computed(() => steps[index.value])
</script>

<template>
  <section class="skein-turn">
    <header class="turn-header">
      <h1>Follow one turn through Skein</h1>
      <button v-if="showControls" type="button" class="flight-button handoff-player"
        @click.stop="togglePlayback" @keydown.enter.stop @keydown.space.stop
        @keydown.right.stop.prevent="stepForward" @keydown.left.stop.prevent="stepBack">
        {{ playing ? 'Pause animation' : index === 2 ? 'Replay animation' : 'Play animation' }}
      </button>
    </header>
    <div class="turn-diagram">
      <div class="turn-card" :class="{ active: index === 0 }">
        <h2>Angular sends</h2>
        <p>Asha’s November question</p>
      </div>
      <span aria-hidden="true">→</span>
      <div class="turn-card host" :class="{ active: index === 1 }">
        <h2>Skein JS</h2>
        <p>API, worker, and progress stream</p>
        <p class="host-graph">LangGraph.js shop graph</p>
      </div>
      <span aria-hidden="true">→</span>
      <div class="turn-card" :class="{ active: index === 2 }">
        <h2>Angular renders</h2>
        <p>November expenses chart</p>
      </div>
    </div>
    <dl class="turn-stores">
      <div :class="{ active: index === 1 }"><dt>Redis</dt><dd>Queues the run</dd></div>
      <div :class="{ active: index === 2 }"><dt>PostgreSQL</dt><dd>Saves thread checkpoints</dd></div>
    </dl>
    <p class="turn-detail" aria-live="polite">{{ detail }}</p>
  </section>
</template>

<style scoped>
.turn-header { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 12px; align-items: start; }
.turn-header h1 { font-size: 46px; }
.turn-header button { margin-top: 3px; }
.turn-diagram { display: grid; grid-template-columns: minmax(0, 1fr) 26px minmax(0, 1.38fr) 26px minmax(0, 1fr); gap: 8px; align-items: center; }
.turn-diagram > span { color: var(--deep); font-size: 27px; text-align: center; }
.turn-card { min-width: 0; padding: 12px 14px; border: 1px solid var(--line); border-radius: 12px; background: var(--white); }
.turn-card h2 { font-size: 21px; }
.turn-card p { font-size: 16px; line-height: 1.25; margin-top: 5px; color: var(--muted); }
.turn-card.host { background: var(--wash); }
.turn-card .host-graph { padding: 7px 9px; margin-top: 9px; border: 1px solid var(--line); border-radius: 7px; color: var(--deep); background: var(--white); font-weight: 740; }
.turn-card.active, .turn-stores .active { border-color: var(--deep); box-shadow: inset 0 0 0 1px var(--deep); }
.turn-card, .turn-stores div { transition: box-shadow var(--motion), border-color var(--motion); }
.turn-stores { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin: 16px 0 0; }
.turn-stores div { background: var(--wash); border: 1px solid var(--line); border-radius: 9px; padding: 7px 11px; font-size: 17px; }
.turn-stores dt { color: var(--deep); font-weight: 740; }
.turn-stores dd { margin: 1px 0 0; color: var(--muted); }
.skein-turn .turn-detail { margin-top: 12px; font-size: 20px; }
@media (prefers-reduced-motion: reduce) { .turn-card, .turn-stores div { transition: none; } }
:global(.print-slide-container) .handoff-player { display: none; }
</style>
