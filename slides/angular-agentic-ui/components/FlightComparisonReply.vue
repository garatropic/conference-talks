<script setup lang="ts">
import { useSlideContext } from '@slidev/client'
import { computed, nextTick, ref, watch } from 'vue'
import { search, seatMapFor } from '../fixtures/scenario'
import FlightCard from './FlightCard.vue'
import SeatMap from './SeatMap.vue'

const { $clicks } = useSlideContext()
const selected = ref('')
const reply = computed(() => seatMapFor(selected.value))
const responseHeading = ref<HTMLElement | null>(null)
const comparison = ref<HTMLElement | null>(null)

async function viewSeats(flightId: string) {
  selected.value = flightId
  await nextTick()
  responseHeading.value?.focus()
}

async function backToFlights() {
  const previousFlight = selected.value
  selected.value = ''
  await nextTick()
  comparison.value?.querySelector<HTMLButtonElement>('[aria-label="View seats for ' + previousFlight + '"]')?.focus()
}

watch($clicks, (count) => {
  if (count === 0) selected.value = ''
})
</script>

<template>
  <section class="comparison-reply" aria-label="Assistant response with an interactive card">
    <div class="comparison-message">
      <span class="label">Assistant response with a card</span>
      <p v-if="reply" ref="responseHeading" tabindex="-1">{{ reply.instruction.message }}</p>
      <p v-else>{{ search.instruction.message }}</p>
    </div>
    <template v-if="reply">
      <SeatMap :flight-id="selected" />
      <button class="comparison-back" type="button" @click.stop="backToFlights" @keydown.enter.stop @keydown.space.stop>
        Back to flights
      </button>
    </template>
    <div v-else ref="comparison" @keydown.enter.stop @keydown.space.stop>
      <FlightCard :interactive="$clicks > 0" @select="viewSeats" />
    </div>
    <p v-click="2" v-show="!reply" class="source-label">Asha prefers the 10:40 departure. Try View seats to see the next reply.</p>
  </section>
</template>

<style scoped>
.comparison-reply { display: grid; gap: 8px; }
.comparison-message p { margin-top: 3px; font-size: 19px; }
.comparison-message p:focus-visible { outline: 2px solid var(--deep); outline-offset: 3px; border-radius: 3px; }
.comparison-back { justify-self: start; color: var(--deep); font-size: 16px; font-weight: 750; text-decoration: underline; text-underline-offset: 3px; }
</style>
