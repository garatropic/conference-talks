<script setup lang="ts">
import { computed, ref } from 'vue'
import { flightSearchResponse } from '../fixtures/contract'
import { search } from '../fixtures/scenario'

const original = search.instruction.inputs.flights[0]
const budget = search.instruction.inputs.highlightUnder
const input = ref(String(original.price))
const result = ref<{ schema: boolean; budget: boolean | null } | null>(null)
const value = computed<unknown>(() => {
  try {
    return JSON.parse(input.value)
  } catch {
    return input.value
  }
})

function check() {
  const { instruction } = search
  const [, ...otherFlights] = instruction.inputs.flights
  const fixture = {
    ...search,
    instruction: {
      ...instruction,
      inputs: { ...instruction.inputs, flights: [{ ...original, price: value.value }, ...otherFlights] },
    },
  }
  const parsed = flightSearchResponse.safeParse(fixture)
  if (!parsed.success || parsed.data.kind !== 'component') {
    result.value = { schema: false, budget: null }
    return
  }

  const withinBudget = parsed.data.instruction.inputs.flights.every(flight => flight.price < budget)
  result.value = { schema: true, budget: withinBudget }
}
</script>

<template>
  <section class="lab app-card">
    <form @submit.prevent.stop="check" @keydown.space.stop @keydown.enter.stop>
      <label for="example-price">Price for {{ original.id }}</label>
      <div class="lab-field">
        <input id="example-price" v-model="input" type="text" @input="result = null" />
        <button class="flight-button" type="submit" @click.stop>Check the reply</button>
      </div>
    </form>
    <pre class="lab-code"><code>{ "price": {{ JSON.stringify(value) }} }</code></pre>
    <p v-if="result" aria-live="polite" class="lab-result">
      <span class="status" :class="result.schema ? 'status-pass' : 'status-fail'">
        {{ result.schema ? 'Schema passes' : 'Schema fails' }}
      </span>
      <span v-if="result.budget !== null" class="status" :class="result.budget ? 'status-pass' : 'status-fail'">
        {{ result.budget ? 'Budget passes' : 'Budget fails' }}
      </span>
    </p>
  </section>
</template>
