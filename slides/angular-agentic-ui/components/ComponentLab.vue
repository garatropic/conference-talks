<script setup lang="ts">
import { ref } from 'vue'
import { flightSearchResponse } from '../fixtures/contract'
import { search } from '../fixtures/scenario'
import FlightCard from './FlightCard.vue'

const name = ref('FlightTimeline')
const result = ref<'card' | 'fallback' | null>(null)

function showReply() {
  const fixture = { ...search, instruction: { ...search.instruction, component: name.value.trim() } }
  result.value = flightSearchResponse.safeParse(fixture).success ? 'card' : 'fallback'
}
</script>

<template>
  <div class="scene-grid payload-grid">
    <div class="stack">
      <form class="lab app-card" @submit.prevent.stop="showReply" @keydown.space.stop @keydown.enter.stop>
        <label for="component-example">Component name in the reply</label>
        <div class="lab-field">
          <input id="component-example" v-model="name" @input="result = null" spellcheck="false" />
          <button class="flight-button" type="submit" @click.stop>Check</button>
        </div>
      </form>
      <p class="source-label">Try FlightTimeline and FlightComparisonCard.</p>
    </div>
    <div v-if="result === 'card'" aria-live="polite"><FlightCard /></div>
    <div v-else-if="result === 'fallback'" class="notice notice-error" role="status">
      <h2>We couldn’t display the flight comparison</h2>
      <p>Try again to reload your results.</p>
    </div>
    <div v-else v-click="1" class="notice notice-error">
      <h2>We couldn’t display the flight comparison</h2>
      <p>Try again to reload your results.</p>
    </div>
  </div>
</template>
