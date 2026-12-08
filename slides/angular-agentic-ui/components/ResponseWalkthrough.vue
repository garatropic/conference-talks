<script setup lang="ts">
import { computed } from 'vue'
import { useSlidePlayback } from '../composables/useSlidePlayback'
import { flightReplyExcerpt, seatReplyExcerpt } from '../content/reply-excerpts'
import { dateAnswer, request, search, selectedFlight } from '../fixtures/scenario'
import seatMapReply from '../fixtures/seat-map.json'
import FlightCard from './FlightCard.vue'
import SeatMap from './SeatMap.vue'

const cardName = search.instruction.component
const seatReply = seatMapReply.instruction

const frames = [
  { title: 'Asha gives her travel date', detail: 'The app now has the route, date, and budget.' },
  { title: 'Send the search', detail: 'Angular sends the search details to the server.', packet: 'Search', direction: 'out' },
  { title: 'Receive a structured reply', detail: 'The reply names a card and includes both fares.', packet: 'JSON reply', direction: 'in',
    excerpt: flightReplyExcerpt, json: true },
  { title: 'Render the flight card', detail: 'The app checks the reply and passes the flight data to a known component.',
    excerpt: cardName + '\n↓\nAngular component + flight inputs' },
  { title: 'Send the selected flight ID', detail: 'Asha clicks View seats. The card emits flightSelected and the app sends an action.', packet: 'Action', direction: 'out',
    excerpt: JSON.stringify({ type: 'FLIGHT_SELECTED', flightId: selectedFlight.id }, null, 2), json: true },
  { title: 'Receive the next reply', detail: 'The server returns a seat-map reply for the same flight.', packet: 'Seat-map reply', direction: 'in',
    excerpt: seatReplyExcerpt(seatReply), json: true },
  { title: 'Update the screen', detail: 'Angular checks the flight ID and shows the seats for the flight Asha picked.' },
] as const

const last = frames.length - 1
const { index, playing, showControls, togglePlayback, stepForward, stepBack } = useSlidePlayback(last)
const frame = computed(() => frames[index.value])
</script>

<template>
  <section class="walkthrough" aria-label="Animated prompt-to-action walkthrough">
    <div class="walkthrough-rail" aria-hidden="true">
      <strong>Angular app</strong>
      <div class="walkthrough-track">
        <span v-if="'direction' in frame" :key="index" class="walkthrough-packet" :class="'walkthrough-' + frame.direction">
          {{ frame.packet }}
        </span>
      </div>
      <strong>Server and assistant</strong>
    </div>
    <div class="scene-grid reply-example walkthrough-body">
      <div aria-live="polite" class="walkthrough-copy">
        <Transition name="walkthrough-fade">
          <div :key="index" class="walkthrough-frame">
            <span class="label">Step {{ index + 1 }} of {{ frames.length }}</span>
            <h2>{{ frame.title }}</h2>
            <p>{{ frame.detail }}</p>
            <span v-if="'json' in frame" class="label">{{ index === 4 ? 'App action' : 'JSON reply · selected fields' }}</span>
            <pre v-if="'excerpt' in frame" class="code-box" :class="'json' in frame ? 'reply-json' : 'compact'"><code>{{ frame.excerpt }}</code></pre>
          </div>
        </Transition>
      </div>
      <div class="walkthrough-preview">
        <Transition name="walkthrough-fade">
          <div v-if="index === last" key="seats" class="walkthrough-screen">
            <p class="walkthrough-reply">{{ seatReply.message }}</p>
            <SeatMap :flight-id="selectedFlight.id" />
          </div>
          <div v-else-if="index >= 3" key="flights" class="walkthrough-screen">
            <p class="walkthrough-reply">{{ search.instruction.message }}</p>
            <FlightCard :highlighted="index >= 4 ? selectedFlight.id : undefined" />
          </div>
          <div v-else key="prompt" class="walkthrough-screen walkthrough-compose">
            <span class="label">Asha’s search</span>
            <p>{{ request }}</p>
            <p class="walkthrough-date">{{ dateAnswer }}</p>
            <span class="flight-button example-button">{{ index ? 'Sent' : 'Send' }}</span>
          </div>
        </Transition>
      </div>
    </div>
    <footer v-if="showControls" class="walkthrough-controls">
      <button class="flight-button" type="button" @click.stop="togglePlayback" @keydown.space.stop @keydown.enter.stop
        @keydown.right.stop.prevent="stepForward" @keydown.left.stop.prevent="stepBack">
        {{ playing ? 'Pause animation' : index === last ? 'Replay animation' : 'Play animation' }}
      </button>
      <span>Or advance with →</span>
    </footer>
  </section>
</template>

<style scoped>
.walkthrough-rail { display: flex; align-items: center; gap: 17px; color: var(--deep); font-size: 18px; }
.walkthrough-rail strong { flex: none; }
.walkthrough-track { position: relative; flex: 1; min-width: 0; height: 36px; }
.walkthrough-track::before { position: absolute; inset-inline: 0; top: 50%; border-top: 2px dashed #bb78db; content: ''; }
.walkthrough-packet {
  position: absolute;
  top: 4px;
  z-index: 1;
  padding: 4px 10px;
  white-space: nowrap;
  border-radius: 8px;
  background: var(--deep);
  color: white;
  font-size: 15px;
  font-weight: 750;
}
.walkthrough-out { left: 100%; transform: translateX(-100%); animation: walkthrough-outbound 650ms cubic-bezier(.23, .7, .33, 1) both; }
.walkthrough-in { left: 0; animation: walkthrough-inbound 650ms cubic-bezier(.23, .7, .33, 1) both; }
@keyframes walkthrough-outbound { from { left: 0; transform: none; } }
@keyframes walkthrough-inbound { from { left: 100%; transform: translateX(-100%); } }
.walkthrough-body { margin-top: 13px; }
.walkthrough-copy, .walkthrough-preview { display: grid; min-width: 0; align-items: start; }
.walkthrough-frame, .walkthrough-screen { grid-area: 1 / 1; }
.walkthrough-frame .label { margin-bottom: 5px; }
.walkthrough-frame p { margin: 7px 0 12px; color: var(--muted); font-size: 19px; line-height: 1.24; }
.walkthrough-compose { padding: 16px 18px; border-radius: 15px; border: 1px solid var(--line); background: white; }
.walkthrough-compose p { margin-top: 6px; font-size: 22px; }
.walkthrough-compose .walkthrough-date { margin: 8px 0 11px; font-size: 17px; color: var(--muted); }
.walkthrough-reply { margin: 0 0 7px !important; font-size: 17px; color: var(--ink); }
.walkthrough-controls { position: absolute; top: 47px; right: 56px; display: grid; justify-items: end; gap: 5px; font-size: 14px; color: var(--muted); }
.walkthrough-fade-enter-active, .walkthrough-fade-leave-active { transition: opacity 290ms ease, transform 290ms ease; }
.walkthrough-fade-enter-from, .walkthrough-fade-leave-to { opacity: 0; transform: translateY(7px); }
.walkthrough-fade-leave-active { pointer-events: none; }
:global(.print-slide-container) .walkthrough-controls { display: none; }
:global(.print-slide-container) .walkthrough-packet { animation: none; }
</style>
