<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref } from 'vue'
import recordedActions from '../fixtures/a2ui-actions.json'
import { selectedFlight, seatMapFor } from '../fixtures/scenario'
import FlightCard from './FlightCard.vue'
import SeatMap from './SeatMap.vue'

const props = defineProps<{ protocol?: boolean }>()
const mode = ref<'ready' | 'loading' | 'seat' | 'stale' | 'failed'>('ready')
const flightId = ref('')
const failNext = ref(false)
const feedback = ref<HTMLElement | null>(null)
const protocolAction = computed(() => recordedActions.find(({ action }) => action.context.flightId === flightId.value)?.action)
let request: ReturnType<typeof setTimeout> | undefined

async function showFeedback() {
  await nextTick()
  feedback.value?.focus()
}

function select(id: string) {
  if (mode.value === 'loading') return
  flightId.value = id
  mode.value = 'loading'
  request = setTimeout(() => {
    if (failNext.value) {
      failNext.value = false
      mode.value = 'failed'
    } else {
      mode.value = seatMapFor(id) ? 'seat' : 'stale'
    }
    void showFeedback()
  }, 650)
}

function failRequest() {
  failNext.value = true
  select(selectedFlight.id)
}

async function reset() {
  mode.value = 'ready'
  flightId.value = ''
  await nextTick()
  feedback.value?.parentElement?.querySelector('button')?.focus()
}

onBeforeUnmount(() => clearTimeout(request))
</script>

<template>
  <section class="flight-replay" aria-label="Interactive replay using saved flight data" @keydown.enter.stop @keydown.space.stop>
    <div class="replay-screen">
      <div tabindex="-1" ref="feedback" class="replay-feedback">
        <SeatMap v-if="mode === 'seat'" :flight-id="flightId" />
        <FlightCard v-else interactive :pending="mode === 'loading'" :highlighted="flightId" @select="select" />
        <div v-if="mode === 'loading'" class="replay-message" role="status">Loading seats for {{ flightId }}…</div>
        <div v-if="mode === 'failed'" class="replay-message replay-error">
          <p role="alert">We couldn’t load seats for {{ flightId }}.</p>
          <button type="button" class="flight-button" @click.stop="select(flightId)">Try again</button>
        </div>
        <div v-if="mode === 'stale'" class="replay-message replay-error" role="alert">That flight is no longer in your results.</div>
      </div>
      <div class="replay-controls">
        <button v-if="mode === 'seat' || mode === 'stale'" type="button" @click.stop="reset">Back to results</button>
        <template v-else>
          <button type="button" :disabled="mode === 'loading'" @click.stop="select('KQ-999')">Try a stale flight</button>
          <button type="button" :disabled="mode === 'loading'" @click.stop="failRequest">Simulate a network error</button>
        </template>
      </div>
    </div>
    <aside class="event-trace" aria-label="Event trace">
      <p class="label">{{ protocol ? 'A2UI message replay' : 'Saved-response replay' }}</p>
      <p v-if="!flightId">Choose a flight to follow its ID.</p>
      <template v-else>
        <code>{{ props.protocol ? 'action.name: ' + (protocolAction?.name ?? 'view_seats') : 'FLIGHT_SELECTED' }}</code>
        <code v-if="props.protocol && protocolAction">surfaceId: {{ protocolAction.surfaceId }}</code>
        <code>flightId: {{ flightId }}</code>
        <p v-if="mode === 'seat'">Current result · seat map returned</p>
        <p v-if="mode === 'stale'">Unknown flight · selection rejected</p>
        <p v-if="mode === 'failed'">Request failed · selection kept</p>
      </template>
    </aside>
  </section>
</template>
