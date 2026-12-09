<script setup lang="ts">
import { computed } from 'vue'
import { useSlidePlayback } from '../composables/useSlidePlayback'

const steps = [
  { node: 'model', edge: 'entry', call: 'Tool call', detail: 'start adds Asha’s question to the messages. The model node sends them to Gemini.' },
  { node: 'tools', edge: 'call', call: 'monthly_expenses', detail: 'Gemini calls monthly_expenses with November as the month. The graph moves to tools.' },
  { node: 'model', edge: 'result', call: 'monthly_expenses', detail: 'The ledger returns KSh 120,000 in expenses. A ToolMessage takes the breakdown back to the model.' },
  { node: 'tools', edge: 'call', call: 'show_result', detail: 'Gemini asks for a chart with monthly_expenses as its source. The tools node builds the reply from that result.' },
  { node: 'end', edge: 'exit', call: 'show_result', detail: 'The reply is ready, so the graph reaches END. Angular renders the chart in chat.' },
]

const last = steps.length - 1
const { index, playing, showControls, togglePlayback, stepForward, stepBack } = useSlidePlayback(last, 1250, 2350)
const step = computed(() => steps[index.value])
</script>

<template>
  <section class="app-card agent-flow" aria-labelledby="november-path-title">
    <header>
      <h2 id="november-path-title">LangGraph.js · November read path</h2>
      <button v-if="showControls" type="button" class="flight-button handoff-player"
        @click.stop="togglePlayback" @keydown.enter.stop @keydown.space.stop
        @keydown.right.stop.prevent="stepForward" @keydown.left.stop.prevent="stepBack">
        {{ playing ? 'Pause animation' : index === last ? 'Replay animation' : 'Play animation' }}
      </button>
    </header>
    <div class="agent-graph" role="img" aria-label="START to start to model. The model calls tools. The tool result loops back to model, which calls tools again. When the reply is ready, tools goes to END.">
      <span class="node terminal entry">START</span>
      <span class="edge down entry-edge" :class="{ active: step.edge === 'entry' }"></span>
      <span class="node start">start<small>Read question</small></span>
      <span class="edge down model-edge" :class="{ active: step.edge === 'entry' }"></span>

      <span class="node model" :class="{ active: step.node === 'model' }">model<small>Gemini</small></span>
      <span class="edge call" :class="{ active: step.edge === 'call' }"><span>{{ step.call }}</span></span>
      <span class="node tools" :class="{ active: step.node === 'tools' }">tools<small>Shop tools</small></span>

      <span class="edge loop" :class="{ active: step.edge === 'result' }"><span>Tool result</span></span>
      <span class="edge down exit-edge" :class="{ active: step.edge === 'exit' }"></span>
      <span class="node terminal end" :class="{ active: step.node === 'end' }">END</span>
    </div>
    <p class="agent-detail" aria-live="polite">{{ step.detail }}</p>
  </section>
</template>

<style scoped>
.agent-flow header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 12px 14px;
  background: var(--wash);
}
.agent-flow header h2 { font-size: 20px; }
.agent-graph {
  display: grid;
  grid-template-columns: 30% 40% 30%;
  grid-template-rows: auto 17px auto 17px auto 46px auto;
  padding: 15px 16px 4px;
}
.node {
  display: grid;
  justify-items: center;
  align-content: center;
  min-height: 48px;
  border: 1px solid var(--line);
  border-radius: 9px;
  background: var(--wash);
  color: var(--ink);
  font: 700 18px/1.1 Menlo, Consolas, monospace;
}
.node small { margin-top: 3px; font: 650 12px/1.1 Arial, sans-serif; }
.terminal {
  min-height: 27px;
  padding-inline: 13px;
  border-radius: 18px;
  justify-self: center;
  font-size: 14px;
}
.entry { grid-area: 1 / 1; }
.entry-edge { grid-area: 2 / 1; }
.start { grid-area: 3 / 1; }
.model-edge { grid-area: 4 / 1; }
.model { grid-area: 5 / 1; }
.call { grid-area: 5 / 2; }
.tools { grid-area: 5 / 3; }
.loop { grid-area: 6 / 1 / 7 / 4; }
.exit-edge { grid-area: 6 / 3; }
.end { grid-area: 7 / 3; }

.edge { position: relative; color: var(--muted); }
.edge::after {
  position: absolute;
  width: 8px;
  height: 8px;
  border: solid currentColor;
  border-width: 0 2px 2px 0;
  content: '';
}
.down {
  width: 2px;
  justify-self: center;
  background: currentColor;
}
.down::after { left: -3px; bottom: 3px; transform: rotate(45deg); }
.call {
  display: grid;
  align-self: center;
  justify-items: center;
  height: 24px;
  margin: 0 5px;
  border-bottom: 2px solid currentColor;
}
.call span, .loop span { font-size: 15px; font-weight: 700; }
.call::after { right: 1px; bottom: -5px; transform: rotate(-45deg); }
.loop {
  display: grid;
  justify-items: center;
  align-items: end;
  margin: 0 22% 9px 15%;
  border: 2px solid currentColor;
  border-top: 0;
  border-radius: 0 0 9px 9px;
}
.loop span { margin-left: 12%; padding-bottom: 4px; }
.loop::after { top: 2px; left: -5px; transform: rotate(225deg); }
.node.active { border-color: var(--deep); background: var(--deep); color: white; }
.edge.active { color: var(--deep); animation: edge-in 320ms ease both; }
.agent-flow .agent-detail {
  min-height: 42px;
  margin: 8px 14px 12px;
  color: var(--muted);
  font-size: 16px;
  line-height: 1.3;
}
@keyframes edge-in { from { opacity: .4; } }
@media (prefers-reduced-motion: reduce) { .edge.active { animation: none; } }
:global(.print-slide-container) .handoff-player { display: none; }
</style>
