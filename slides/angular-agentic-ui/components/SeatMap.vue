<script setup lang="ts">
import { computed } from 'vue'
import { fare, flights, type SeatMapData, seatMapFor, selectedFlight, timeLabel } from '../fixtures/scenario'

const props = withDefaults(defineProps<{ data?: SeatMapData; flightId?: string }>(), { flightId: selectedFlight.id })
const data = computed(() => props.data ?? seatMapFor(props.flightId)?.instruction.inputs)
const flight = computed(() => flights.find(({ id }) => id === data.value?.flightId) ?? selectedFlight)
const occupied = computed(() => new Set(data.value?.occupied))
const rows = [10, 11, 12]
const letters = ['A', 'B', 'C', 'D', 'E', 'F']
</script>

<template>
  <section class="app-card seat-card" :aria-label="'Sample seat map for ' + flight.id">
    <header class="app-header">
      <div>
        <h2>Seat map for {{ flight.id }}</h2>
        <p>{{ timeLabel(flight.departureTime) }} departure · {{ flight.airline }}</p>
      </div>
      <span class="budget">{{ fare(flight.price) }}</span>
    </header>
    <div class="cabin">
      <div class="seat-row" v-for="row in rows" :key="row">
        <span class="seat-row-number">{{ row }}</span>
        <span class="seat" v-for="letter in letters" :key="letter"
          :class="{ 'seat-occupied': occupied.has(row + letter), 'across-aisle': letter === 'D' }"
          :aria-label="row + letter + (occupied.has(row + letter) ? ' occupied' : ' available')">
          {{ row + letter }}<span v-if="occupied.has(row + letter)" aria-hidden="true"> ×</span>
        </span>
      </div>
    </div>
    <footer class="app-footer seat-legend">
      <span>Rows 10–12 · Sample availability</span>
      <span><b aria-hidden="true">▢</b> Available <b aria-hidden="true">×</b> Occupied</span>
    </footer>
  </section>
</template>
