<script setup lang="ts">
import { onSlideLeave, useSlideContext } from '@slidev/client'
import { computed, nextTick, ref, watch } from 'vue'
import { a2uiExcerpts, demoSource } from '../content/a2ui-excerpts.mjs'
import BranchDiagram from './BranchDiagram.vue'
import ShopPreview from './ShopPreview.vue'
import ShopReport from './ShopReport.vue'
import StepDiagram from './StepDiagram.vue'

type Phase = 'read' | 'form' | 'approval' | 'reopened' | 'receipt'
const props = defineProps<{ renderer: 'json' | 'a2ui'; step: number }>()
const { $renderContext } = useSlideContext()
const showControls = computed(() => ['slide', 'presenter'].includes($renderContext.value))
const simulation = ref<Phase | null>(null)
const controlGroup = ref<HTMLElement | null>(null)
const flow = computed<Phase[]>(() => props.renderer === 'a2ui'
  ? ['read', 'approval', 'reopened', 'receipt']
  : ['form', 'approval', 'receipt'])
const phase = computed(() => simulation.value ?? flow.value[props.step] ?? flow.value[0])
const stage = computed(() => Math.max(0, flow.value.indexOf(phase.value)))
const pending = computed(() => phase.value === 'approval' || phase.value === 'reopened')
const actionCode = [
  {
    ...a2uiExcerpts.sendAction,
    label: 'chat.ts · Send the event',
    detail: '',
  },
  {
    ...a2uiExcerpts.interrupt,
    label: 'workflow/approval.ts · Wait for a decision',
    detail: 'LangGraph pauses before writing. The database checkpoint keeps the proposal on the thread.',
  },
  {
    ...a2uiExcerpts.restoreThread,
    label: 'chat-session.ts · Reopen from the URL',
    detail: 'Skein loads the saved thread state, including the pending proposal.',
  },
  {
    ...a2uiExcerpts.approvalReceipt,
    label: 'approval.ts · Return the saved receipt on retry',
    detail: 'The first approval saves the verified change and its receipt in one transaction.',
  },
] as const
const excerpt = computed(() => actionCode[stage.value])

function resetSimulation() {
  simulation.value = null
}

async function runSimulation(next: Phase | 'reset') {
  if (next === 'reset') resetSimulation()
  else simulation.value = next
  await nextTick()
  controlGroup.value?.querySelector('button')?.focus()
}

watch(() => props.step, resetSimulation)
onSlideLeave(resetSimulation)
</script>

<template>
  <section class="renderer-actions" :class="{ 'a2ui-actions': renderer === 'a2ui' }">
    <p v-if="renderer === 'json'" class="label">Step 4 · Actions and interrupts</p>
    <h1>{{ renderer === 'a2ui' ? 'What happens after Submit?' : 'From a form to an approved order' }}</h1>
    <StepDiagram :steps="renderer === 'a2ui'
      ? ['Send the action', 'Pause for approval', 'Reopen the thread', 'Resume and save']
      : ['Submit a saved action', 'Pause for review', 'Approve, resume and save']" :active="stage" />
    <div class="scene-grid balanced">
      <div>
        <div v-if="showControls && (phase !== 'receipt' || simulation)" ref="controlGroup" class="simulation handoff-player" role="group" aria-label="Action simulation"
          @keydown.enter.stop @keydown.space.stop>
          <p v-if="renderer === 'json'" class="label">Try the simulation</p>
          <div class="simulation-buttons">
            <template v-if="stage === 0">
              <button type="button" class="flight-button example-button" @click.stop="runSimulation('read')">{{ renderer === 'a2ui' ? 'Apply October filter' : 'Run a read' }}</button>
              <button type="button" class="flight-button" @click.stop="runSimulation('approval')">Submit rice order</button>
            </template>
            <template v-else-if="pending">
              <button v-if="renderer === 'a2ui' && phase === 'approval'" type="button" class="flight-button example-button"
                @click.stop="runSimulation('reopened')">Restart and reopen</button>
              <button type="button" class="flight-button" @click.stop="runSimulation('receipt')">Approve order</button>
            </template>
            <button v-if="simulation" type="button" class="flight-button example-button" @click.stop="runSimulation('reset')">Reset</button>
          </div>
        </div>
        <BranchDiagram
          v-if="renderer === 'json' || stage === 0"
          source="shop_action"
          :branches="[
            { input: renderer === 'a2ui' ? 'October filter' : 'Query action', output: renderer === 'a2ui' ? 'Read and return a chart' : 'Read shop data' },
            { input: 'Rice order', output: 'Draft and interrupt' },
          ]"
          :active="renderer === 'a2ui' && !simulation ? null : phase === 'read' ? 0 : 1"
          :caption="renderer === 'a2ui'
            ? 'The server validates the action and form values.'
            : 'The server checks the saved action and submitted values.'"
        />
        <div v-if="renderer === 'a2ui'" class="action-code">
          <p class="label"><a :href="demoSource + excerpt.file">{{ excerpt.label }}</a></p>
          <pre class="code-box compact"><code>{{ excerpt.code }}</code></pre>
          <p v-if="excerpt.detail" class="action-detail">{{ excerpt.detail }}</p>
        </div>
      </div>
      <div aria-live="polite">
        <ShopReport v-if="phase === 'read'" :kind="renderer === 'a2ui' ? 'budget' : 'sales'" :month="renderer === 'a2ui' && !simulation ? 'November' : 'October'" />
        <ShopReport v-else-if="phase === 'form'" kind="rice" :quantity="25" />
        <ShopPreview v-else :view="pending ? 'approval' : 'receipt'" :quantity="renderer === 'json' ? 25 : 24" simulated />
        <div v-if="renderer === 'a2ui' && phase === 'receipt'" class="action-code">
          <p class="label"><a :href="demoSource + a2uiExcerpts.resume.file">chat-connection.ts · Resume the interrupt</a></p>
          <pre class="code-box compact"><code>{{ a2uiExcerpts.resume.code }}</code></pre>
        </div>
        <p v-if="simulation === 'read'" class="simulation-status">{{ renderer === 'a2ui' ? 'Same thread, new chart surface.' : 'Simulated read complete.' }}</p>
        <p v-else-if="phase === 'reopened'" class="simulation-status">Same thread reopened. Approval is still pending.</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.renderer-actions h1 { margin-top: 4px; }
.simulation { margin-bottom: 12px; }
.simulation-buttons { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 5px; }
.action-code { margin-top: 10px; }
.action-code .label { font-size: 15px; margin-bottom: 5px; }
.renderer-actions .action-code .code-box { font-size: 14px; padding: 8px 11px; }
.action-code .action-detail { font-size: 17px; margin-top: 8px; }
.a2ui-actions :deep(.branch-diagram) { padding: 10px; font-size: 14px; }
.a2ui-actions :deep(.branch-diagram .response) { padding: 6px; }
.a2ui-actions :deep(.branch-diagram figcaption) { margin-top: 7px; padding-top: 6px; }
.a2ui-actions :deep(.bars li) { padding-block: 4px; }
.a2ui-actions :deep(.shop-preview header) { padding-block: 9px; }
.a2ui-actions :deep(.shop-order) { padding-block: 8px; }
.renderer-actions .simulation-status { margin-top: 9px; color: var(--deep); font-size: 16px; font-weight: 700; }
:global(.print-slide-container) .simulation { display: none; }
</style>
