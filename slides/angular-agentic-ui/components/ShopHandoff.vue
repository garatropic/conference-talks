<script setup lang="ts">
import { computed } from 'vue'
import { useSlidePlayback } from '../composables/useSlidePlayback'
import ShopPreview from './ShopPreview.vue'

const props = defineProps<{ part: 2 | 3 | 4; title: string }>()
const frames = {
  2: [
    ['Asha chooses Stock', 'The component emits the category ID.', 'chart'],
    ['The app sends the selection', 'The follow-up includes the category, month, and originating reply ID.', 'chart'],
    ['The next reply shows the detail', 'Session 3 follows the action through json-render and the queued agent run.', 'stock'],
  ],
  3: [
    ['The agent drafts the rice order', 'The thread pauses with an exact quantity and cost.', 'approval'],
    ['Asha reopens the same chat', 'PostgreSQL restores the pending decision after a restart.', 'approval'],
    ['The reply becomes surface messages', 'Session 4 shows the same workflow through A2UI.', 'approval'],
  ],
  4: [
    ['Asha investigates spending', 'Gemini chooses the tools. PostgreSQL supplies the figures.', 'chart'],
    ['Asha reviews the exact change', 'The agent pauses before writing to the shop database.', 'approval'],
    ['Asha approves the order', 'The app shows the saved receipt.', 'receipt'],
  ],
} as const
const { index, playing, showControls, togglePlayback, stepForward, stepBack } = useSlidePlayback(2, 1700, 2900)
const frame = computed(() => frames[props.part][index.value])
</script>

<template>
  <section class="shop-handoff">
    <header class="handoff-header">
      <p class="label">{{ part === 4 ? 'Series wrap-up' : 'Next · Session ' + (part + 1) + ' of 4' }}</p>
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
      <ShopPreview :key="frame[0]" :view="frame[2]" class="handoff-frame" />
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
