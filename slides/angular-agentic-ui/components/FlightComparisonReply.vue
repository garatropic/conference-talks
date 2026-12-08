<script setup lang="ts">
import { useSlideContext } from '@slidev/client'
import { computed, nextTick, ref, watch } from 'vue'
import { dateAnswer, fare, flights, search, seatMapFor, selectedFlight, timeLabel } from '../fixtures/scenario'
import ConversationPair from './ConversationPair.vue'
import FlightCard from './FlightCard.vue'
import SeatMap from './SeatMap.vue'

const { $clicks, $nav, $page } = useSlideContext()
const showingDate = computed(() => $clicks.value < 2)
const showingSeats = computed(() => $clicks.value >= 3)
const selected = ref(selectedFlight.id)
const chosen = computed(() => flights.find(flight => flight.id === selected.value) ?? selectedFlight)
const reply = computed(() => seatMapFor(chosen.value.id)?.instruction)
const availableRows = computed(() => {
  const { occupied = [], seatsPerRow = 6 } = reply.value?.inputs ?? {}
  return [10, 11, 12].map(row => ({
    row,
    seats: [...'ABCDEF'].slice(0, seatsPerRow).map(letter => row + letter).filter(seat => !occupied.includes(seat)).join(', '),
  }))
})
const responseHeading = ref<HTMLElement | null>(null)
const comparison = ref<HTMLElement | null>(null)

async function viewSeats(flightId: string) {
  selected.value = flightId
  await $nav.value.go($page.value, 3)
  await nextTick()
  responseHeading.value?.focus()
}

async function backToFlights() {
  const previousFlight = selected.value
  await $nav.value.go($page.value, 1)
  await nextTick()
  comparison.value?.querySelector<HTMLButtonElement>('[aria-label="View seats for ' + previousFlight + '"]')?.focus()
}

watch($clicks, (count) => {
  if (count < 2) selected.value = selectedFlight.id
})
</script>

<template>
  <ConversationPair>
    <template #text>
      <div v-if="showingDate" class="chat-bubble user-bubble">
        <span>Asha</span>
        <p>{{ dateAnswer }}</p>
      </div>
      <div v-if="!showingSeats" v-click="1" class="chat-bubble assistant-bubble">
        <span>Assistant</span>
        <p>{{ search.instruction.message }}</p>
        <ul class="conversation-list">
          <li v-for="flight in flights" :key="flight.id">
            {{ flight.airline }} · {{ timeLabel(flight.departureTime) }}–{{ timeLabel(flight.arrivalTime) }} · {{ fare(flight.price) }}
          </li>
        </ul>
      </div>
      <div v-click="2" class="chat-bubble user-bubble">
        <span>Asha types</span>
        <p>Show me the seats for the {{ timeLabel(chosen.departureTime) }} {{ chosen.airline }} flight.</p>
      </div>
      <div v-if="showingSeats" class="chat-bubble assistant-bubble">
        <span>Assistant · Available seats for {{ chosen.id }}</span>
        <ul class="conversation-list">
          <li v-for="{ row, seats } in availableRows" :key="row">Row {{ row }} · {{ seats }}</li>
        </ul>
      </div>
      <p v-if="showingSeats" class="source-label">Both replies show the same availability. The map shows where each seat is.</p>
    </template>

    <template #ui>
      <div v-if="showingDate" class="chat-bubble user-bubble">
        <span>Asha</span>
        <p>{{ dateAnswer }}</p>
      </div>
      <div v-if="!showingSeats" v-click="1" ref="comparison" class="comparison-card"
        @keydown.enter.stop @keydown.space.stop>
        <div class="chat-bubble assistant-bubble"><span>Assistant</span><p>{{ search.instruction.message }}</p></div>
        <FlightCard :interactive="$clicks > 0" :highlighted="$clicks >= 2 ? chosen.id : undefined" @select="viewSeats" />
      </div>
      <div v-click="2" class="chat-bubble user-bubble">
        <span>Asha clicks</span>
        <p><strong>View seats</strong> on the {{ timeLabel(chosen.departureTime) }} flight.</p>
      </div>
      <div v-if="showingSeats" class="comparison-card">
        <div class="chat-bubble assistant-bubble seat-reply">
          <span>Assistant</span>
          <p ref="responseHeading" tabindex="-1">{{ reply?.message }}</p>
        </div>
        <SeatMap :flight-id="chosen.id" />
        <button class="comparison-back" type="button" @click.stop="backToFlights" @keydown.enter.stop @keydown.space.stop>
          Back to flights
        </button>
      </div>
    </template>
  </ConversationPair>
</template>

<style scoped>
.conversation-list { margin: 5px 0 0; padding-left: 19px; font-size: 16px; }
.conversation-list li { margin: 0; line-height: 1.25; }
.conversation-list li + li { margin-top: 3px; }
.comparison-card { display: grid; gap: 7px; }
.comparison-card :deep(.app-header) { padding: 9px 11px; gap: 6px; }
.comparison-card :deep(.app-header h2) { font-size: 19px; }
.comparison-card :deep(.app-header p) { margin: 3px 0 0; line-height: 1.18; font-size: 12px; }
.comparison-card :deep(.budget) { font-size: 12px; }
.comparison-card :deep(.flight-row) {
  grid-template-columns: minmax(0, 1fr) auto auto auto;
  min-height: 52px;
  gap: 6px;
  margin-inline: 9px;
  padding: 8px 4px;
}
.comparison-card :deep(.flight-row strong) { font-size: 13px; }
.comparison-card :deep(.flight-row div > span) { margin-top: 2px; font-size: 11px; }
.comparison-card :deep(.flight-button) { padding: 6px; font-size: 12px; }
.comparison-card :deep(.app-footer) { padding: 6px 11px; font-size: 11px; }
.comparison-card :deep(.cabin) { gap: 4px; padding: 7px; }
.comparison-card :deep(.seat) { padding: 4px 0; }
.comparison-card .seat-reply { padding-block: 6px; font-size: 16px; }
.comparison-back {
  justify-self: start;
  color: var(--deep);
  font-size: 14px;
  font-weight: 750;
  text-decoration: underline;
  text-underline-offset: 3px;
}
.comparison-card p:focus-visible { outline: 2px solid var(--deep); outline-offset: 3px; border-radius: 3px; }
</style>
