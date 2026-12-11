<script setup lang="ts">
import { computed } from 'vue'
import { useSlidePlayback } from '../composables/useSlidePlayback'
import BranchDiagram from './BranchDiagram.vue'
import ShopPreview from './ShopPreview.vue'
import ShopReport from './ShopReport.vue'

type Renderer = 'native' | 'json' | 'a2ui'
const props = defineProps<{ renderer: Renderer }>()

const concepts = {
  native: {
    title: 'Pick the right component',
    analogy: 'Behind the counter, Asha picks a form and fills in its fields.',
    steps: [
      { label: 'Find the component', source: 'November expense reply', rows: [['Component', 'ExpenseChart'], ['Total', 'KSh 120,000']], result: 'catalog', detail: 'The service finds ExpenseChart in the catalog and checks its inputs.' },
      { label: 'Fill in the card', source: 'Validated inputs', rows: [['Total', 'KSh 120,000'], ['Stock', 'KSh 66,000 · 55%']], result: 'chart', detail: 'Angular passes the inputs to the chart and shows it in the chat.' },
      { label: 'Send an action back', source: 'Asha chooses Stock', rows: [['On the chart', 'Stock stays highlighted'], ['Back to chat', 'Category, month, reply ID']], result: 'stock', detail: 'The chart emits a selection. The service publishes it, and chat asks for the Stock entries.' },
    ],
  },
  json: {
    title: 'Arrange the report from a JSON spec',
    analogy: 'A shelf plan tells Asha what goes where. The catalog lists what she can put on it.',
    steps: [
      { label: 'Follow the spec', source: 'JSON Render spec', rows: [['root', 'A Card element'], ['Child IDs', 'Chart and Table']], result: 'outline', detail: 'The root starts the layout. Child IDs place the chart and table inside the card.' },
      { label: 'Bind the rows', source: 'Saved sales data', rows: [['source', 'Dataset ID from the shop tool'], ['$state', 'Read the rows by path']], result: 'data', detail: 'The server binds the same rows to both elements.' },
      { label: 'Mount Angular components', source: 'Angular registry', rows: [['Chart', 'ChartElement'], ['Table', 'TableElement']], result: 'sales', detail: 'The renderer looks up each component, passes its props and mounts it in the chat.' },
    ],
  },
  a2ui: {
    title: 'Build an A2UI surface',
    analogy: 'Asha reserves a spot on a shelf, sets up a display, then fills in its labels.',
    steps: [
      { label: 'Reserve the spot', source: 'createSurface', rows: [['Surface ID', 'One reply in the chat'], ['Catalog', 'Shop primitives']], result: 'empty', detail: 'The first message reserves a named surface and names its catalog.' },
      { label: 'Arrange the parts', source: 'updateComponents', rows: [['Root', 'A container with child IDs'], ['Children', 'Chart, Table and Form']], result: 'outline', detail: 'The next message places the validated parts on that same surface.' },
      { label: 'Supply its data', source: 'updateDataModel', rows: [['Dataset', 'Actual expenses and budgets'], ['Form values', 'November to start']], result: 'budget', detail: 'The renderer resolves data and form values from paths on the surface.' },
    ],
  },
} as const

const { index, playing, showControls, togglePlayback, stepForward, stepBack } = useSlidePlayback(2, 1200, 2500)
const concept = computed(() => concepts[props.renderer])
const step = computed(() => concept.value.steps[index.value])
</script>

<template>
  <section class="concept">
    <p v-if="renderer !== 'native'" class="label">Step 3 · Render the reply</p>
    <header class="concept-header">
      <h1>{{ concept.title }}</h1>
      <button v-if="showControls" type="button" class="flight-button handoff-player"
        @click.stop="togglePlayback" @keydown.enter.stop @keydown.space.stop
        @keydown.right.stop.prevent="stepForward" @keydown.left.stop.prevent="stepBack">
        {{ playing ? 'Pause animation' : index === 2 ? 'Replay animation' : 'Play animation' }}
      </button>
    </header>
    <p class="analogy">{{ concept.analogy }}</p>
    <ol class="concept-steps">
      <li v-for="(item, position) in concept.steps" :key="item.label"
        :aria-current="position === index ? 'step' : undefined">
        {{ item.label }}
      </li>
    </ol>
    <div class="concept-visual">
      <div>
        <article :key="step.source" class="app-card source">
          <h2>{{ step.source }}</h2>
          <dl>
            <div v-for="[label, value] in step.rows" :key="label">
              <dt>{{ label }}</dt>
              <dd>{{ value }}</dd>
            </div>
          </dl>
        </article>
        <p class="concept-caption" aria-live="polite">{{ step.detail }}</p>
      </div>
      <div :key="index" class="concept-arrow" aria-hidden="true">→</div>
      <div class="destination" :class="{ surface: renderer === 'a2ui' }">
        <p v-if="renderer === 'a2ui'" class="surface-label">Budget report surface</p>
        <article v-if="step.result === 'catalog'" class="app-card catalog">
          <h2>NativeUi catalog</h2>
          <ul>
            <li>ExpenseChart</li>
            <li>DataTable</li>
            <li>ApprovalSummary</li>
          </ul>
        </article>
        <BranchDiagram v-else-if="step.result === 'data'" source="/datasets/data_0"
          :branches="[{ input: '$state', output: 'Chart' }, { input: '$state', output: 'Table' }]" :active="null" />
        <div v-else-if="step.result === 'empty'" class="placeholder" aria-label="Empty chart surface" />
        <div v-else-if="step.result === 'outline'" class="placeholder outline" aria-label="Chart and legend outline">
          <span class="empty-chart" aria-hidden="true"><i></i><i></i><i></i></span>
          <span class="empty-legend" aria-hidden="true"><i></i><i></i><i></i></span>
        </div>
        <ShopReport v-else-if="step.result === 'sales' || step.result === 'budget'" :kind="step.result" />
        <ShopPreview v-else :key="step.result" :view="step.result" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.concept-header { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: start; gap: 12px; }
.concept-header h1 { font-size: 42px; margin-bottom: 10px; }
.concept-header button { margin-top: 2px; white-space: nowrap; }
.concept .analogy { color: var(--muted); font-size: 21px; }
.concept-steps { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; list-style: none; margin: 17px 0 14px; padding: 0; }
.concept-steps li { padding: 6px 10px; border-radius: 8px; background: var(--wash); color: var(--deep); font-size: 16px; font-weight: 750; }
.concept-steps [aria-current='step'] { background: var(--deep); color: white; }
.concept-visual { display: grid; grid-template-columns: minmax(0, 1fr) 40px minmax(0, 1.15fr); min-height: 244px; align-items: start; }
.concept-visual h2 { padding: 12px 14px; font-size: 21px; background: var(--wash); }
.source, .destination { min-width: 0; }
.source { animation: card-in 260ms ease both; }
.source dl { margin: 0; padding: 5px 14px; }
.source dl div { display: grid; grid-template-columns: 1fr 1.35fr; gap: 8px; padding: 9px 0; font-size: 16px; }
.source dl div + div { border-top: 1px solid var(--line); }
.source dt { color: var(--deep); font-weight: 750; }
.source dd { margin: 0; }
.concept-arrow { align-self: center; justify-self: center; color: var(--deep); font-size: 32px; font-weight: 750; animation: arrow-in 440ms ease both; }
.catalog ul { margin: 0; padding: 10px 14px; list-style: none; }
.catalog li { padding: 5px 0; font-size: 16px; }
.catalog li:first-child { color: var(--deep); font-weight: 750; }
.destination > .shop-preview { animation: card-in 280ms ease both; }
.destination :deep(.shop-preview header) { padding: 9px 13px; }
.destination :deep(.shop-chart) { padding: 10px 13px; }
.destination :deep(.shop-chart li) { padding: 4px 0; }
.surface { padding: 9px; border: 1px solid var(--line); border-radius: 12px; }
.surface .surface-label { margin: 0 0 6px; color: var(--deep); font-size: 14px; font-weight: 750; }
.placeholder { min-height: 182px; border: 1px dashed var(--line); border-radius: 10px; background: #fff; }
.outline { display: grid; grid-template-columns: 1fr 1.25fr; gap: 16px; align-items: center; padding: 18px; }
.empty-chart { display: flex; align-items: end; gap: 7px; height: 90px; padding: 0 7px; border-bottom: 1px solid var(--line); }
.empty-chart i { flex: 1; height: 75%; background: var(--wash); border-radius: 3px 3px 0 0; }
.empty-chart i:nth-child(2) { height: 45%; }
.empty-chart i:nth-child(3) { height: 30%; }
.empty-legend { display: grid; gap: 12px; }
.empty-legend i { display: block; height: 9px; border-radius: 9px; background: var(--wash); }
.concept .concept-caption { margin-top: 12px; color: var(--muted); font-size: 19px; }
@keyframes card-in { from { opacity: .35; transform: translateY(5px); } }
@keyframes arrow-in { from { opacity: .35; transform: translateX(-7px); } }
@media (prefers-reduced-motion: reduce) {
  .source, .concept-arrow, .destination > .shop-preview { animation: none; }
}
:global(.print-slide-container) .handoff-player { display: none; }
</style>
