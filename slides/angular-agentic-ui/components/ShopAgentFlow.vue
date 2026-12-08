<script setup lang="ts">
import { computed } from 'vue'
import { useSlidePlayback } from '../composables/useSlidePlayback'
import ShopPreview from './ShopPreview.vue'

defineProps<{ lookup?: boolean }>()

const steps = [
  { label: 'Question', detail: 'Asha asks about November. The graph passes her question to Gemini.' },
  { label: 'Tool call', detail: 'Gemini calls monthly_expenses for November.' },
  { label: 'Tool result', detail: 'The shop ledger returns KSh 120,000 in expenses. Gemini reads the breakdown.' },
  { label: 'Chart reply', detail: 'Gemini calls show_result. The graph returns the chart data to Angular.' },
] as const
const { index, playing, showControls, togglePlayback, stepForward, stepBack } = useSlidePlayback(3, 1250, 2350)
const step = computed(() => steps[index.value])
</script>

<template>
  <div :class="{ 'lookup-result': lookup }">
    <section class="app-card agent-flow" :aria-label="lookup ? 'November expense lookup' : 'LangGraph model and tool loop'">
      <header>
        <h2>{{ lookup ? 'Inside one chat turn' : 'LangGraph.js workflow' }}</h2>
        <button v-if="showControls" type="button" class="flight-button handoff-player"
          @click.stop="togglePlayback" @keydown.enter.stop @keydown.space.stop
          @keydown.right.stop.prevent="stepForward" @keydown.left.stop.prevent="stepBack">
          {{ playing ? 'Pause animation' : index === 3 ? 'Replay animation' : 'Play animation' }}
        </button>
      </header>
      <ol v-if="lookup" class="lookup-steps">
        <li v-for="(item, position) in steps" :key="item.label" :aria-current="position === index ? 'step' : undefined">
          {{ item.label }}
        </li>
      </ol>
      <div v-else class="agent-graph" aria-hidden="true">
        <div class="source" :class="{ active: index === 0 }">Question<span>↓</span></div>
        <div class="node model-node" :class="{ active: index === 0 || index === 2 }">Gemini</div>
        <div class="edges">
          <div class="edge forward" :class="{ active: index === 1 }">Tool call<span></span></div>
          <div class="edge backward" :class="{ active: index === 2 }">Tool result<span></span></div>
        </div>
        <div class="node tools-node" :class="{ active: index === 1 || index === 3 }">Shop tools</div>
        <div class="result" :class="{ active: index === 3 }"><span>↓</span>Chart reply</div>
      </div>
      <p class="agent-detail" aria-live="polite">{{ step.detail }}</p>
    </section>
    <ShopPreview v-if="lookup && index === 3" class="lookup-chart" />
  </div>
</template>

<style scoped>
.agent-flow header { display: flex; justify-content: space-between; align-items: center; gap: 8px; padding: 12px 14px; background: var(--wash); }
.agent-flow header h2 { font-size: 20px; }
.agent-graph { display: grid; grid-template-columns: 1fr 1.17fr 1fr; grid-template-areas: 'source . .' 'model edges tools' '. . result'; gap: 0 8px; align-items: center; padding: 10px 14px 2px; }
.source, .result { display: grid; justify-items: center; color: var(--muted); font-size: 16px; font-weight: 720; }
.source { grid-area: source; }
.result { grid-area: result; }
.source span, .result span { font-size: 23px; line-height: 1; }
.node { border: 1px solid var(--line); border-radius: 9px; background: var(--wash); padding: 11px 4px; font-size: 17px; font-weight: 750; text-align: center; }
.model-node { grid-area: model; }
.tools-node { grid-area: tools; }
.node.active { background: var(--deep); border-color: var(--deep); color: white; }
.source.active, .result.active { color: var(--deep); }
.edges { grid-area: edges; display: grid; gap: 7px; }
.edge { color: var(--muted); font-size: 14px; font-weight: 700; text-align: center; line-height: 1.2; }
.edge.active { color: var(--deep); }
.edge span { display: block; position: relative; height: 8px; border-bottom: 2px solid currentColor; }
.edge.active span { animation: edge-in 320ms ease both; }
.edge span::after { position: absolute; bottom: -5px; width: 7px; height: 7px; border: 2px solid currentColor; border-left: 0; border-bottom: 0; content: ''; }
.forward span::after { right: 1px; transform: rotate(45deg); }
.backward span::after { left: 1px; transform: rotate(225deg); }
.agent-flow .agent-detail { margin: 8px 14px 12px; min-height: 42px; color: var(--muted); font-size: 16px; line-height: 1.3; }
.lookup-steps { display: grid; grid-template-columns: repeat(4, 1fr); gap: 4px; padding: 7px 10px 0; margin: 0; list-style: none; }
.lookup-steps li { text-align: center; padding: 4px 2px; font-size: 13px; font-weight: 730; color: var(--deep); background: var(--wash); border-radius: 5px; }
.lookup-steps li[aria-current='step'] { background: var(--deep); color: white; }
.lookup-result .agent-detail { min-height: 38px; margin: 6px 10px 7px; font-size: 15px; }
.lookup-chart { margin-top: 9px; animation: chart-in 280ms ease both; }
.lookup-chart :deep(header) { padding: 7px 12px; }
.lookup-chart :deep(.shop-chart) { padding: 9px 12px; }
.lookup-chart :deep(.shop-chart li) { padding: 3px 0; }
.lookup-chart :deep(.shop-ring) { max-width: 120px; }
@keyframes edge-in { from { opacity: .35; } }
@keyframes chart-in { from { opacity: .4; transform: translateY(5px); } }
@media (prefers-reduced-motion: reduce) {
  .edge.active span, .lookup-chart { animation: none; }
}
:global(.print-slide-container) .handoff-player { display: none; }
</style>
