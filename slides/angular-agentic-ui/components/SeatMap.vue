<script setup lang="ts">
import { computed } from 'vue'
import { fare, flights, sampleSeatRows, type SeatMapData, seatMapFor, selectedFlight, timeLabel } from '../fixtures/scenario'

const props = withDefaults(defineProps<{ data?: SeatMapData; flightId?: string }>(), { flightId: selectedFlight.id })
const data = computed(() => props.data ?? seatMapFor(props.flightId)?.instruction.inputs)
const flight = computed(() => flights.find(({ id }) => id === data.value?.flightId) ?? selectedFlight)
const rows = computed(() => data.value ? sampleSeatRows(data.value) : [])
const rowLabel = computed(() => {
  const first = rows.value[0]?.number
  const last = rows.value.at(-1)?.number
  if (first === undefined) return 'Sample availability'
  return (first === last ? `Row ${first}` : `Rows ${first}–${last}`) + ' · Sample availability'
})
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
      <div class="seat-row" v-for="row in rows" :key="row.number">
        <span class="seat-row-number">{{ row.number }}</span>
        <span class="seat" v-for="seat in row.seats" :key="seat.id" role="img"
          :class="{ 'seat-occupied': seat.occupied, 'across-aisle': seat.letter === 'D' }"
          :aria-label="seat.id + (seat.occupied ? ' occupied' : ' available')">
          {{ seat.id }}<span v-if="seat.occupied" aria-hidden="true"> ×</span>
        </span>
      </div>
    </div>
    <footer class="app-footer seat-legend">
      <span>{{ rowLabel }}</span>
      <span><b aria-hidden="true">▢</b> Available <b aria-hidden="true">×</b> Occupied</span>
    </footer>
  </section>
</template>
