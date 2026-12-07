<script setup lang="ts">
import { useSlideContext } from '@slidev/client'
import { type Component, computed, nextTick, ref, watch } from 'vue'
import { search, seatMapFor, selectedFlight } from '../fixtures/scenario'
import FlightCard from './FlightCard.vue'
import SeatMap from './SeatMap.vue'

const { $clicks } = useSlideContext()
const catalog = new Map<string, Component>([
  ['FlightComparisonCard', FlightCard],
  ['SeatMapCard', SeatMap],
])
const selection = ref<string>()
const responseNote = ref<HTMLElement | null>(null)
const selectedId = computed(() => selection.value ?? ($clicks.value > 0 ? selectedFlight.id : ''))
const seatReply = computed(() => seatMapFor(selectedId.value))
const instruction = computed(() => (seatReply.value ?? search).instruction)
const view = computed(() => catalog.get(instruction.value.component))
const inputs = computed(() => seatReply.value
  ? { data: seatReply.value.instruction.props }
  : { data: search.instruction.props, interactive: true })
const handlers = computed(() => seatReply.value ? {} : { select: showSeats })
const excerpt = computed(() => {
  if (seatReply.value) {
    return '"component": "SeatMapCard",\n"props": {\n  "flightId": "' + selectedId.value + '"\n}'
  }

  const { id, price } = selectedFlight
  return '"component":\n  "FlightComparisonCard",\n"props": { "flights": [{\n  "id": "' + id + '",\n  "price": ' + price + '\n}, …] }'
})

watch($clicks, (count) => {
  if (count === 0) selection.value = undefined
})

async function showSeats(flightId: string) {
  if (!seatMapFor(flightId)) return
  selection.value = flightId
  await nextTick()
  responseNote.value?.focus()
}

async function showFlights() {
  selection.value = ''
  await nextTick()
  responseNote.value?.focus()
}
</script>

<template>
  <section class="scene-grid payload-grid catalog-teaser" aria-label="Component catalog demonstration">
    <div class="stack">
      <div>
        <span class="label">Components the app supports</span>
        <ul class="catalog-list">
          <li v-for="[name] in catalog" :key="name">
            <code :class="{ 'catalog-match': instruction.component === name }">{{ name }}</code>
            <span v-if="instruction.component === name">Selected</span>
          </li>
        </ul>
      </div>
      <div>
        <span class="label">Saved JSON reply · excerpt</span>
        <pre class="code-box compact catalog-json"><code>{{ excerpt }}</code></pre>
      </div>
    </div>
    <div class="catalog-screen stack" @keydown.enter.stop @keydown.space.stop>
      <p ref="responseNote" class="catalog-message" tabindex="-1">{{ instruction.message }}</p>
      <component :is="view" v-if="view" v-bind="inputs" v-on="handlers" />
      <p v-else>We couldn’t display this reply.</p>
      <button v-if="seatReply" class="catalog-back" type="button" @click.stop="showFlights">Back to flights</button>
    </div>
  </section>
</template>

<style scoped>
.catalog-list { display: grid; gap: 5px; margin: 5px 0 0; padding: 0; list-style: none; }
.catalog-list li { display: flex; align-items: center; gap: 8px; line-height: 1.2; }
.catalog-list li code { padding: 3px 5px; color: var(--ink); font-size: 14px; }
.catalog-list li span { color: var(--deep); font-size: 13px; font-weight: 750; }
.catalog-list li .catalog-match { border-radius: 5px; background: #f0dafc; color: var(--deep); font-weight: 750; }
.catalog-teaser .catalog-json { margin-top: 5px; font-size: 15px; }
.catalog-screen { gap: 7px; }
.catalog-screen .catalog-message { font-size: 18px; }
.catalog-message:focus-visible { outline: 2px solid var(--deep); outline-offset: 3px; border-radius: 3px; }
.catalog-back { justify-self: start; color: var(--deep); font-size: 16px; font-weight: 750; text-decoration: underline; text-underline-offset: 3px; }
</style>
