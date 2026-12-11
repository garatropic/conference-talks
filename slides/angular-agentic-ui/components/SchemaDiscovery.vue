<script setup lang="ts">
import { computed } from 'vue'
import { useSlidePlayback } from '../composables/useSlidePlayback'

const props = defineProps<{ renderer: 'json' | 'a2ui' }>()

const examples = {
  json: {
    prompt: 'Show daily November sales as a line chart and table.',
    readTool: 'sales_trend',
    components: ['Card', 'Chart', 'Table'],
    document: 'spec.root and spec.elements',
    result: 'JSON Render spec',
  },
  a2ui: {
    prompt: 'Compare November spending with budget. Add a month filter.',
    readTool: 'budget_comparison',
    components: ['Card', 'Chart', 'Table', 'Form', 'Select'],
    document: 'layout.components',
    result: 'A2UI surface',
  },
} as const

const steps = [
  { label: 'Decide on a visual', response: '' },
  { label: 'List the components', response: 'The catalog returns an index' },
  { label: 'Get their schemas', response: 'The catalog returns schemas' },
  { label: 'Submit the document', response: 'The backend checks the document' },
]
const { index, playing, showControls, togglePlayback, stepForward, stepBack } = useSlidePlayback(steps.length - 1, 4200, 4200)
const example = computed(() => examples[props.renderer])
const schemaRequest = computed(() => JSON.stringify({ components: example.value.components }, null, 2))
const source = 'https://github.com/skein-js/angular-a2ui-demo/blob/5662960164beced2ab4f4ff669c6b0c1125252a1/apps/expense-agent/src/composition'
</script>

<template>
  <section class="schema-discovery">
    <p class="label">Step 2 · Discover schemas</p>
    <header class="discovery-header">
      <h1>When does Gemini need the catalog?</h1>
      <button v-if="showControls" type="button" class="flight-button handoff-player"
        @click.stop="togglePlayback" @keydown.enter.stop @keydown.space.stop
        @keydown.right.stop.prevent="stepForward" @keydown.left.stop.prevent="stepBack">
        {{ playing ? 'Pause animation' : index === steps.length - 1 ? 'Replay animation' : 'Play animation' }}
      </button>
    </header>

    <ol class="discovery-steps">
      <li v-for="(step, position) of steps" :key="step.label" :aria-current="position === index ? 'step' : undefined">
        {{ step.label }}
      </li>
    </ol>

    <div class="discovery-stage" aria-live="polite">
      <template v-if="index === 0">
        <p class="decision">Gemini’s instructions favor a useful visual and honor requests for text only.</p>
        <div class="decision-paths">
          <article class="app-card discovery-card">
            <h2>Text-only reply</h2>
            <div class="discovery-body">
              <p>“How much did we spend in November? Just the total.”</p>
              <p class="tool-path"><code>monthly_expenses</code> → KSh 120,000</p>
              <p>The shop tool supplies the number. Text is enough.</p>
            </div>
          </article>
          <article class="app-card discovery-card">
            <h2>Generated visual</h2>
            <div class="discovery-body">
              <p>“{{ example.prompt }}”</p>
              <p class="tool-path"><code>{{ example.readTool }}</code> → <code>get_ui_catalog</code></p>
              <p>The shop tool supplies the data. The catalog describes what Gemini can build.</p>
            </div>
          </article>
        </div>
      </template>

      <div v-else class="discovery-flow">
        <article class="app-card discovery-card">
          <h2>Gemini calls <code>{{ index === 3 ? 'render_ui' : 'get_ui_catalog' }}</code></h2>
          <div class="discovery-body">
            <template v-if="index === 1">
              <pre><code>{ "components": [] }</code></pre>
              <p>An empty list asks which components are available.</p>
            </template>
            <template v-else-if="index === 2">
              <pre><code>{{ schemaRequest }}</code></pre>
              <p>Gemini names the pieces it plans to use.</p>
            </template>
            <template v-else>
              <p>Gemini sends a JSON document following the schema and references the dataset from <code>{{ example.readTool }}</code>.</p>
            </template>
          </div>
        </article>
        <span class="discovery-arrow" aria-hidden="true">→</span>
        <article class="app-card discovery-card">
          <h2>{{ steps[index].response }}</h2>
          <div class="discovery-body">
            <template v-if="index === 1">
              <p>Component names and descriptions, plus the renderer’s document schema.</p>
              <p>The schema shows how to use <code>{{ example.document }}</code>.</p>
            </template>
            <template v-else-if="index === 2">
              <p>JSON Schemas derived from Zod for those components.</p>
              <p><code>Chart</code> requires a <code>title</code>, <code>kind</code>, <code>source</code>, <code>x</code> and <code>series</code>.</p>
              <p v-if="props.renderer === 'a2ui'">A2UI also requires the node’s <code>id</code> and <code>component</code>.</p>
            </template>
            <template v-else>
              <p>The backend checks the components, props, dataset references and actions.</p>
              <p>Angular renders the validated {{ example.result }}.</p>
            </template>
          </div>
        </article>
      </div>
    </div>

    <p class="discovery-source">
      <a :href="`${source}/model.ts`" target="_blank" rel="noopener">Model instructions</a>
      · <a :href="`${source}/catalog-tool.ts`" target="_blank" rel="noopener">Catalog tool</a>
    </p>
  </section>
</template>

<style scoped>
.discovery-header {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: start;
  gap: 12px;
}
.discovery-header h1 { font-size: 43px; margin-bottom: 14px; }
.discovery-header button { margin-top: 2px; }
.discovery-steps {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
  list-style: none;
  margin: 0 0 18px;
  padding: 0;
}
.discovery-steps li {
  padding: 8px 10px;
  border-radius: 8px;
  background: var(--wash);
  color: var(--deep);
  font-size: 16px;
  font-weight: 750;
}
.discovery-steps [aria-current='step'] { background: var(--deep); color: white; }
.discovery-stage { min-height: 295px; }
.schema-discovery .decision { margin-bottom: 14px; font-size: 20px; }
.decision-paths, .discovery-flow { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
.discovery-flow { grid-template-columns: minmax(0, 1fr) 28px minmax(0, 1fr); gap: 8px; }
.discovery-card h2 { padding: 11px 15px; background: var(--wash); font-size: 21px; }
.discovery-body { display: grid; gap: 11px; padding: 13px 15px; font-size: 19px; }
.discovery-body .tool-path { color: var(--deep); font-weight: 750; }
.discovery-body pre { margin: 0; color: var(--deep); font-size: 16px; line-height: 1.3; }
.schema-discovery code { font-size: .9em; }
.schema-discovery pre code { font-size: inherit; }
.discovery-arrow { align-self: center; text-align: center; color: var(--deep); font-size: 26px; }
.schema-discovery .discovery-source { color: var(--muted); font-size: 15px; }
:global(.print-slide-container) .handoff-player { display: none; }
</style>
