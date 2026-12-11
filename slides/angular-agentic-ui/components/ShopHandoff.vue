<script setup lang="ts">
import { computed } from 'vue'
import { useSlidePlayback } from '../composables/useSlidePlayback'
import ShopFlow from './ShopFlow.vue'
import ShopPreview from './ShopPreview.vue'
import ShopReport from './ShopReport.vue'

const props = defineProps<{ part: 2 | 3 | 4; title: string }>()
const frames = {
  2: [
    ['Native Angular', 'A validated reply selects the chart. Its Angular output sends Stock back to chat.', 'chart'],
    ['JSON Render', 'In Session 3, a JSON spec arranges a sales chart and table. A generated form lets Asha edit the order.', 'chart'],
    ['A2UI', 'In Session 4, A2UI messages build a budget report and bind its month filter on one surface.', 'chart'],
  ],
  3: [
    ['Asha approved 25 bags', 'The JSON Render form sent the adjusted quantity for review. Asha approved the proposal.', 'receipt'],
    ['Filter the budget report', 'In a fresh A2UI chat, Asha switches the report to October using the month filter.', 'approval'],
    ['Restart while it waits', 'Asha drafts the original 24-bag order and reopens the saved approval after a restart.', 'approval'],
  ],
  4: [
    ['Asha investigates spending', 'Gemini chooses the tools. PostgreSQL supplies the figures.', 'chart'],
    ['Asha reviews the exact change', 'The agent pauses before writing to the shop database.', 'approval'],
    ['Asha approves the order', 'The app shows the saved receipt.', 'receipt'],
  ],
} as const
const { index, playing, showControls, togglePlayback, stepForward, stepBack } = useSlidePlayback(2, 1700, 2900)
const frame = computed(() => frames[props.part][index.value])
const heading = { 2: 'Coming up · Sessions 3 and 4', 3: 'Next · Session 4 of 4', 4: 'Series wrap-up' }
</script>

<template>
  <section class="shop-handoff">
    <header class="handoff-header">
      <p class="label">{{ heading[part] }}</p>
      <button v-if="showControls" type="button" class="flight-button handoff-player"
        @click.stop="togglePlayback" @keydown.enter.stop @keydown.space.stop
        @keydown.right.stop.prevent="stepForward" @keydown.left.stop.prevent="stepBack">
        {{ playing ? 'Pause animation' : index === 2 ? 'Replay animation' : 'Play animation' }}
      </button>
    </header>
    <h1>{{ title }}</h1>
    <div class="shop-steps" aria-hidden="true">
      <span v-for="(step, index) in frames[part]" :key="step[0]" :class="{ active: step === frame }">
        {{ index + 1 }}. {{ step[0] }}
      </span>
    </div>
    <div class="scene-grid balanced handoff-content">
      <div :key="frame[0]" class="notice handoff-frame" aria-live="polite">
        <h2>{{ frame[0] }}</h2>
        <p>{{ frame[1] }}</p>
      </div>
      <ShopFlow v-if="part === 2 && index === 1" scene="json-spec" class="handoff-frame" />
      <ShopFlow v-else-if="part === 2 && index === 2" scene="surface" class="handoff-frame" />
      <ShopReport v-else-if="part === 3 && index === 1" kind="budget" month="October" class="handoff-frame" />
      <ShopPreview v-else :key="frame[0]" :view="frame[2]" :quantity="part === 3 && index === 0 ? 25 : 24" class="handoff-frame" />
    </div>
  </section>
</template>

<style scoped>
.shop-handoff { border-top: 6px solid transparent; border-image: var(--brand) 1; padding-top: 11px; }
.handoff-header { display: flex; justify-content: space-between; gap: 12px; align-items: center; }
.shop-handoff h1 { font-size: 40px; margin: 3px 0 16px; max-width: 850px; }
.shop-steps { display: flex; gap: 7px; align-items: stretch; margin-bottom: 16px; }
.shop-steps span { flex: 1; padding: 6px 9px; border-radius: 8px; background: var(--wash); color: var(--muted); font-size: 14px; font-weight: 700; }
.shop-steps .active { color: white; background: var(--deep); }
.handoff-content { align-items: start; }
.handoff-frame { animation: handoff-reveal 260ms ease both; }
@keyframes handoff-reveal { from { opacity: .25; transform: translateY(5px); } }
@media (prefers-reduced-motion: reduce) { .handoff-frame { animation: none; } }
:global(.print-slide-container) .handoff-player { display: none; }
</style>
