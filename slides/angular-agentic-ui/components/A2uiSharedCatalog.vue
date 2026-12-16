<script setup lang="ts">
import { computed } from 'vue'
import { useSlidePlayback } from '../composables/useSlidePlayback'
import { a2uiExcerpts, demoSource } from '../content/a2ui-excerpts.mjs'
import BranchDiagram from './BranchDiagram.vue'
import StepDiagram from './StepDiagram.vue'

const branches = [
  { input: 'Backend', output: 'Describe Chart to Gemini' },
  { input: 'Frontend', output: 'Mount ChartElement' },
] as const
const frames = [
  {
    title: 'Catalog · Define Chart',
    code: 'Chart\n  kind     bar, line, pie, …\n  source   dataset ID\n  x        category column\n  series   columns to plot',
    detail: 'The shared Zod schema describes Chart’s props and checks them at runtime.',
  },
  {
    title: 'Backend · Expose the schema',
    code: 'get_ui_catalog({ components: ["Chart"] })\n  → JSON Schema for Chart',
    detail: 'Gemini asks for the Chart schema when it needs to compose a chart.',
  },
  {
    title: 'Registry · Map the name to a class',
    code: a2uiExcerpts.chartRegistration.code,
    detail: 'AngularCatalog uses this entry to mount ChartElement when a surface references Chart.',
  },
] as const

const { index, playing, showControls, togglePlayback, stepForward, stepBack } = useSlidePlayback(frames.length - 1, 4200, 4200)
const frame = computed(() => frames[index.value])
</script>

<template>
  <section class="shared-catalog">
    <header>
      <h1>One shared catalog</h1>
      <button v-if="showControls" type="button" class="flight-button handoff-player"
        @click.stop="togglePlayback" @keydown.enter.stop @keydown.space.stop
        @keydown.right.stop.prevent="stepForward" @keydown.left.stop.prevent="stepBack">
        {{ playing ? 'Pause animation' : 'Play animation' }}
      </button>
    </header>
    <StepDiagram :steps="['Define the catalog', 'Expose it to the agent', 'Render the messages', 'Handle actions']" :active="0" />
    <div class="scene-grid balanced">
      <BranchDiagram source="primitiveSchemas" :branches="branches" :active="index > 0 ? index - 1 : null"
        caption="One catalog ID identifies the shared contract." />
      <div class="stack" aria-live="polite">
        <h2>{{ frame.title }}</h2>
        <pre class="code-box compact"><code>{{ frame.code }}</code></pre>
        <p>{{ frame.detail }}</p>
        <p v-if="index === 2" class="source-label">
          <a :href="demoSource + a2uiExcerpts.chartRegistration.file">Angular registration</a>
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.shared-catalog header { display: flex; align-items: start; justify-content: space-between; }
.shared-catalog header button { margin-top: 5px; }
.shared-catalog .stack p { font-size: 19px; }
.shared-catalog .stack .source-label { font-size: 16px; }
</style>
