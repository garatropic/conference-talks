<script setup lang="ts">
import { computed } from 'vue'
import { useSlidePlayback } from '../composables/useSlidePlayback'
import { a2uiExcerpts, demoSource } from '../content/a2ui-excerpts.mjs'
import ShopReport from './ShopReport.vue'
import StepDiagram from './StepDiagram.vue'

const frames = [
  {
    step: 'Plan chart',
    label: 'Gemini’s Chart node · Excerpt',
    code: `{
  "component": "Chart",
  "kind": "bar",
  "source": "data_0",
  "x": "category",
  "series": [
    { "field": "actual", "label": "Actual" },
    { "field": "budget", "label": "Budget" }
  ]
}`,
    detail: 'Gemini reads the Chart schema and picks data_0 from the budget tool’s result.',
  },
  {
    step: 'Open',
    label: 'createSurface · A2UI message excerpt',
    code: `{
  "version": "1.0",
  "createSurface": {
    "surfaceId": "shop_report",
    "catalogId": "…/primitives/v1"
  }
}`,
    detail: 'Angular opens shop_report and selects its catalog by ID.',
  },
  {
    step: 'Mount chart',
    label: 'updateComponents · Only the Chart node',
    code: `{
  "surfaceId": "shop_report",
  "components": [{
    "id": "budget-bars",
    "component": "Chart",
    "data": { "@path": "/datasets/data_0" }
  }]
}`,
    detail: 'The registry finds ChartElement. Its data input points to /datasets/data_0.',
  },
  {
    step: 'Bind rows',
    label: 'updateDataModel · Dataset excerpt',
    code: `{
  "surfaceId": "shop_report",
  "path": "/",
  "value": { "datasets": { "data_0": {
    "rows": [{
      "category": "Stock",
      "actual": 66000, "budget": 60000
    }]
  } } }
}`,
    detail: 'The path resolves to the budget rows. Angular passes them to ChartView.',
  },
  {
    step: 'Stream',
    label: 'A2uiResult · Apply the next preview',
    code: a2uiExcerpts.previewUpdate.code,
    detail: 'Previews keep the same ID, so Angular applies only the component and data updates.',
  },
  {
    step: 'Send action',
    label: 'composition.ts · Bind the action to the form',
    code: a2uiExcerpts.actionBinding.code,
    detail: 'The renderer reads the chosen month from the form path. The October reply has its own surface on the same thread.',
  },
] as const

const steps = frames.map(({ step }) => step)
const { index, playing, showControls, togglePlayback, stepForward, stepBack } = useSlidePlayback(frames.length - 1, 5000, 5000)
const frame = computed(() => frames[index.value])
</script>

<template>
  <section class="a2ui-walkthrough">
    <header>
      <h1>How Angular renders a chart</h1>
      <button v-if="showControls" type="button" class="flight-button handoff-player"
        @click.stop="togglePlayback" @keydown.enter.stop @keydown.space.stop
        @keydown.right.stop.prevent="stepForward" @keydown.left.stop.prevent="stepBack">
        {{ playing ? 'Pause animation' : 'Play animation' }}
      </button>
    </header>
    <StepDiagram :steps="steps" :active="index" />
    <div class="scene-grid balanced">
      <div class="stack">
        <p class="label"><a v-if="index === 5" :href="demoSource + a2uiExcerpts.actionBinding.file">{{ frame.label }}</a><template v-else>{{ frame.label }}</template></p>
        <pre class="code-box compact"><code>{{ frame.code }}</code></pre>
        <div class="notice" aria-live="polite"><p>{{ frame.detail }}</p></div>
        <p v-if="index === 1" class="wire-note">JSONL puts one message on each line. Here Skein streams reply updates with a <code>wire</code> array.</p>
      </div>
      <div class="stack" aria-live="polite">
        <div v-if="index < 3" class="app-card chart-slot">
          <template v-if="index === 0">
            <strong>“Compare November’s spending with the budget.”</strong>
            <div class="chart-route"><code>Chart</code><span> + </span><code>data_0</code></div>
          </template>
          <template v-else-if="index === 1">
            <strong>Angular surface outlet</strong>
            <code>{{ a2uiExcerpts.surfaceOutlet.code }}</code>
            <p class="label"><a :href="demoSource + a2uiExcerpts.createSurface.file">composition.ts</a> · Select the catalog</p>
            <pre class="code-box compact"><code>{{ a2uiExcerpts.createSurface.code }}</code></pre>
            <p>Waiting for components</p>
          </template>
          <template v-else>
            <div class="chart-route"><code>Chart</code><span> → </span><code>AngularCatalog</code><span> → </span><code>ChartElement</code></div>
            <p class="label"><a :href="demoSource + a2uiExcerpts.chartRegistration.file">catalog.ts</a> · Angular registration</p>
            <pre class="code-box compact"><code>{{ a2uiExcerpts.chartRegistration.code }}</code></pre>
            <p>The Chart node can mount before its rows arrive</p>
          </template>
        </div>
        <template v-else>
          <p v-if="index === 4" class="label">Same surface · Read-only preview</p>
          <p v-if="index === 5" class="label">October reply · New surface</p>
          <ShopReport kind="budget" :month="index === 5 ? 'October' : 'November'" chart-only />
          <div v-if="index === 3" class="chart-binding">
            <p class="label"><a :href="demoSource + a2uiExcerpts.chartTemplate.file">chart-element.ts</a> · Angular template</p>
            <pre class="code-box compact"><code>{{ a2uiExcerpts.chartTemplate.code }}</code></pre>
          </div>
        </template>
      </div>
    </div>
  </section>
</template>

<style scoped>
.a2ui-walkthrough header { display: flex; align-items: start; justify-content: space-between; }
.a2ui-walkthrough header button { margin-top: 5px; }
.a2ui-walkthrough .stack { gap: 10px; }
.a2ui-walkthrough .code-box { padding: 10px 14px; font-size: 14px; line-height: 1.27; }
.wire-note { color: var(--muted); font-size: 17px; }
.chart-slot { display: grid; gap: 12px; padding: 16px; font-size: 17px; }
.chart-slot strong { font-size: 21px; }
.chart-slot code { font-size: 14px; }
.chart-slot p { color: var(--muted); }
.chart-route { display: flex; align-items: center; gap: 5px; color: var(--deep); }
.chart-route code { padding: 6px 8px; border: 1px solid var(--line); background: var(--wash); }
.chart-binding .code-box { margin-top: 4px; padding-block: 5px; }
.a2ui-walkthrough .notice { padding: 8px 12px; }
.a2ui-walkthrough .notice p { margin: 0; font-size: 17px; }
.a2ui-walkthrough :deep(.report-body) { padding-block: 5px; }
.a2ui-walkthrough :deep(.bars li) { padding-block: 3px; }
</style>
