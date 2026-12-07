<script setup lang="ts">
import { computed } from 'vue'
import { useSlidePlayback } from '../composables/useSlidePlayback'
import { outros } from '../content/outros'
import { selectedFlight } from '../fixtures/scenario'
import FlightCard from './FlightCard.vue'
import SeatMap from './SeatMap.vue'

const props = defineProps<{ part: keyof typeof outros; title: string }>()
const { endpoints, frames } = outros[props.part]
const last = frames.length - 1
const { index, playing, showControls, togglePlayback, stepForward, stepBack } = useSlidePlayback(last, 1700, 2900)
const frame = computed(() => frames[index.value])
</script>

<template>
  <section class="session-outro" :aria-label="title">
    <header class="outro-header">
      <p class="label">{{ part < 4 ? 'Next · Session ' + (part + 1) + ' of 4' : 'Series wrap-up' }}</p>
      <h1>{{ title }}</h1>
    </header>

    <div class="outro-rail" aria-hidden="true">
      <strong>{{ endpoints[0] }}</strong>
      <div class="outro-track">
        <span v-if="frame.packet" :key="index" class="outro-packet" :class="frame.packet.direction">
          {{ frame.packet.text }}
        </span>
      </div>
      <strong>{{ endpoints[1] }}</strong>
    </div>

    <div class="outro-stage">
      <div class="outro-layer" aria-live="polite">
        <Transition name="outro-reveal">
          <div :key="index" class="outro-caption">
            <p class="label">Step {{ index + 1 }} of {{ frames.length }}</p>
            <h2>{{ frame.heading }}</h2>
            <p>{{ frame.detail }}</p>
          </div>
        </Transition>
      </div>
      <div class="outro-layer">
        <Transition name="outro-reveal">
          <div :key="index" class="outro-visual">
            <FlightCard
              v-if="frame.view.kind === 'flights'"
              :class="{ 'outro-click': frame.view.press }"
              :highlighted="frame.view.press ? selectedFlight.id : undefined"
            />
            <SeatMap v-else-if="frame.view.kind === 'seats'" :flight-id="selectedFlight.id" />
            <div v-else class="outro-figures app-card">
              <h2>{{ frame.view.label }}</h2>
              <dl>
                <div v-for="field of frame.view.fields" :key="field.label">
                  <span :class="{
                    'i-ph-code': field.icon === 'code',
                    'i-ph-list-bullets': field.icon === 'list',
                    'i-ph-cards': field.icon === 'cards',
                    'i-ph-link': field.icon === 'link',
                    'i-ph-cursor-click': field.icon === 'click',
                    'i-ph-airplane-tilt': field.icon === 'flight',
                    'i-ph-calendar': field.icon === 'calendar',
                  }" aria-hidden="true"></span>
                  <dt>{{ field.label }}</dt>
                  <dd>{{ field.value }}</dd>
                </div>
              </dl>
            </div>
          </div>
        </Transition>
      </div>
    </div>

    <footer v-if="showControls" class="outro-controls">
      <button type="button" class="flight-button" @click.stop="togglePlayback" @keydown.enter.stop @keydown.space.stop
        @keydown.right.stop.prevent="stepForward" @keydown.left.stop.prevent="stepBack">
        {{ playing ? 'Pause animation' : index === last ? 'Replay animation' : 'Play animation' }}
      </button>
      <span>Or advance with →</span>
    </footer>
  </section>
</template>

<style scoped>
.session-outro { border-top: 6px solid transparent; border-image: var(--brand) 1; }
.outro-header { padding-top: 8px; }
.outro-header h1 { max-width: 850px; margin: 4px 0 10px; font-size: 44px; }
.outro-rail { display: flex; align-items: center; gap: 12px; color: var(--deep); font-size: 17px; }
.outro-track { position: relative; flex: 1; height: 36px; min-width: 0; }
.outro-track::before { position: absolute; inset-inline: 0; top: 50%; border-top: 2px dashed #b891ce; content: ''; }
.outro-packet {
  position: absolute;
  top: 3px;
  z-index: 1;
  padding: 5px 11px;
  border-radius: 7px;
  background: var(--deep);
  color: white;
  font-size: 15px;
  font-weight: 750;
  white-space: nowrap;
}
.outro-packet.forward { left: 100%; transform: translateX(-100%); animation: outro-forward 740ms cubic-bezier(.2,.72,.27,1) both; }
.outro-packet.back { left: 0; animation: outro-back 740ms cubic-bezier(.2,.72,.27,1) both; }
@keyframes outro-forward { from { left: 0; transform: none; } }
@keyframes outro-back { from { left: 100%; transform: translateX(-100%); } }
.outro-stage { display: grid; grid-template-columns: minmax(0, .66fr) minmax(0, 1.34fr); gap: 19px; margin-top: 9px; }
.outro-layer { display: grid; align-items: start; min-width: 0; }
.outro-layer > * { grid-area: 1 / 1; }
.outro-caption { border-left: 4px solid var(--pink); padding: 5px 0 7px 13px; }
.outro-caption .label { font-size: 15px; margin-bottom: 7px; }
.outro-caption .label + h2 { margin-top: 0; font-size: 27px; }
.outro-caption p:last-child { color: var(--muted); margin-top: 7px; font-size: 19px; line-height: 1.25; }
.outro-figures h2 { padding: 15px 17px; background: var(--wash); font-size: 22px; }
.outro-figures dl { display: grid; gap: 1px; margin: 0; padding: 7px 16px; }
.outro-figures dl div { display: grid; grid-template-columns: 36px 1fr; align-items: center; column-gap: 11px; padding: 9px 0; }
.outro-figures dl div + div { border-top: 1px solid var(--line); }
.outro-figures dl span { display: block; grid-row: span 2; width: 32px; height: 32px; color: var(--deep); }
.outro-figures dt { color: var(--muted); font-size: 15px; }
.outro-figures dd { margin: 0; font-size: 21px; font-weight: 750; }
.outro-controls { position: absolute; left: 56px; bottom: 48px; display: flex; align-items: center; gap: 9px; color: var(--muted); font-size: 14px; }
.outro-click :deep(.flight-highlighted .example-button) {
  background: var(--deep);
  color: white;
  animation: outro-press 840ms ease-out both;
}
@keyframes outro-press {
  0% { transform: scale(1); box-shadow: 0 0 0 0 #7702ff80; }
  26% { transform: scale(.92); box-shadow: 0 0 0 6px #7702ff50; }
  100% { transform: scale(1); box-shadow: 0 0 0 11px #7702ff00; }
}
.outro-reveal-enter-active, .outro-reveal-leave-active { transition: opacity 280ms ease, transform 280ms ease; }
.outro-reveal-enter-from, .outro-reveal-leave-to { opacity: 0; transform: translateY(6px); }
.outro-reveal-leave-active { pointer-events: none; }
:global(.print-slide-container) .outro-controls { display: none; }
:global(.print-slide-container) .outro-packet { animation: none; }
</style>
