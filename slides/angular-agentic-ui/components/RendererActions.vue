<script setup lang="ts">
import { onSlideLeave, useSlideContext } from '@slidev/client'
import { computed, nextTick, ref, watch } from 'vue'
import BranchDiagram from './BranchDiagram.vue'
import ShopPreview from './ShopPreview.vue'
import ShopReport from './ShopReport.vue'
import StepDiagram from './StepDiagram.vue'

type Phase = 'read' | 'form' | 'approval' | 'receipt'
const props = defineProps<{ renderer: 'json' | 'a2ui'; step: number }>()
const { $renderContext } = useSlideContext()
const showControls = computed(() => ['slide', 'presenter'].includes($renderContext.value))
const simulation = ref<Phase | null>(null)
const reopened = ref(false)
const controlGroup = ref<HTMLElement | null>(null)
const phase = computed<Phase>(() => simulation.value ?? (
  props.step === 2 ? 'receipt' : props.step === 1 ? 'approval' : props.renderer === 'a2ui' ? 'read' : 'form'
))
const stage = computed(() => phase.value === 'receipt' ? 2 : phase.value === 'approval' ? 1 : 0)

function resetSimulation() {
  simulation.value = null
  reopened.value = false
}

async function runSimulation(next: Phase | 'reopen' | 'reset') {
  if (next === 'reset') resetSimulation()
  else if (next === 'reopen') reopened.value = true
  else simulation.value = next
  await nextTick()
  controlGroup.value?.querySelector('button')?.focus()
}

watch(() => props.step, resetSimulation)
onSlideLeave(resetSimulation)
</script>

<template>
  <section class="renderer-actions">
    <p class="label">Step 4 · Actions and interrupts</p>
    <h1>From a form to an approved order</h1>
    <StepDiagram :steps="['Submit a saved action', 'Pause for review', 'Approve, resume and save']" :active="stage" />
    <div class="scene-grid balanced">
      <div>
        <div v-if="showControls && (stage !== 2 || simulation)" ref="controlGroup" class="simulation handoff-player" role="group" aria-label="Action simulation"
          @keydown.enter.stop @keydown.space.stop>
          <p class="label">Try the simulation</p>
          <div class="simulation-buttons">
            <template v-if="stage === 0">
              <button type="button" class="flight-button example-button" @click.stop="runSimulation('read')">Run a read</button>
              <button type="button" class="flight-button" @click.stop="runSimulation('approval')">Submit rice order</button>
            </template>
            <template v-else-if="stage === 1">
              <button v-if="renderer === 'a2ui' && !reopened" type="button" class="flight-button example-button"
                @click.stop="runSimulation('reopen')">Restart and reopen</button>
              <button type="button" class="flight-button" @click.stop="runSimulation('receipt')">Approve order</button>
            </template>
            <button v-if="simulation || reopened" type="button" class="flight-button example-button" @click.stop="runSimulation('reset')">Reset</button>
          </div>
        </div>
        <BranchDiagram
          source="shop_action"
          :branches="[
            { input: renderer === 'a2ui' ? 'October filter' : 'Query action', output: 'Read shop data' },
            { input: 'Rice order', output: 'Draft and interrupt' },
          ]"
          :active="phase === 'read' ? 0 : 1"
          caption="The server checks the saved action and submitted values."
        />
      </div>
      <div aria-live="polite">
        <ShopReport v-if="phase === 'read'" :kind="renderer === 'a2ui' ? 'budget' : 'sales'" month="October" />
        <ShopReport v-else-if="phase === 'form'" kind="rice" :quantity="25" />
        <ShopPreview v-else :view="phase === 'approval' ? 'approval' : 'receipt'" :quantity="renderer === 'json' ? 25 : 24" simulated />
        <p v-if="simulation === 'read'" class="simulation-status">Simulated read complete.</p>
        <p v-else-if="reopened && phase === 'approval'" class="simulation-status">Same thread reopened. Approval is still pending.</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.renderer-actions h1 { margin-top: 4px; }
.simulation { margin-bottom: 12px; }
.simulation-buttons { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 5px; }
.renderer-actions .simulation-status { margin-top: 9px; color: var(--deep); font-size: 16px; font-weight: 700; }
:global(.print-slide-container) .simulation { display: none; }
</style>
