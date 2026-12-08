<script setup lang="ts">
import { dateLabel, fare, type FlightSearchData, search, timeLabel } from '../fixtures/scenario'

withDefaults(defineProps<{
  data?: FlightSearchData
  buttons?: boolean
  interactive?: boolean
  pending?: boolean
  highlighted?: string
  showPrice?: boolean
}>(), { data: () => search.instruction.inputs, buttons: true, showPrice: true })

const emit = defineEmits<{ select: [flightId: string] }>()
</script>

<template>
  <section class="app-card flight-card" :aria-label="'Sample flights from ' + data.origin + ' to ' + data.destination">
    <header class="app-header">
      <div>
        <h2>{{ data.origin }} → {{ data.destination }}</h2>
        <p>{{ dateLabel(data.date) }} <span aria-hidden="true">·</span> Before noon</p>
      </div>
      <span class="budget">Under {{ fare(data.highlightUnder) }}</span>
    </header>
    <div class="flight-row" v-for="flight in data.flights" :key="flight.id"
      :class="{ 'flight-highlighted': highlighted === flight.id }">
      <div class="flight-airline">
        <strong>{{ flight.airline }}</strong>
        <span>{{ flight.id }}</span>
      </div>
      <div class="flight-times">
        <strong>{{ timeLabel(flight.departureTime) }} → {{ timeLabel(flight.arrivalTime) }}</strong>
        <span>Local time</span>
      </div>
      <div class="flight-fare" :class="{ 'price-hidden': !showPrice }">
        <strong>{{ fare(flight.price) }}</strong>
        <span v-if="flight.recommended">Lowest fare</span>
      </div>
      <button v-if="buttons && interactive" class="flight-button" type="button" :disabled="pending"
        :aria-label="'View seats for ' + flight.id" @click.stop="emit('select', flight.id)">
        View seats
      </button>
      <span v-else-if="buttons" class="flight-button example-button">View seats</span>
    </div>
    <footer class="app-footer">Simulated flight data</footer>
  </section>
</template>
