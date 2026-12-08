<script setup lang="ts">
import session1 from '../assets/session-01-qr.svg'
import session2 from '../assets/session-02-qr.svg'
import session3 from '../assets/session-03-qr.svg'
import session4 from '../assets/session-04-qr.svg'
import SpeakerLinks from './SpeakerLinks.vue'

const { part } = defineProps<{ part: 1 | 2 | 3 | 4 }>()
const qrCodes = { 1: session1, 2: session2, 3: session3, 4: session4 }
const deckUrl = 'https://decks.mainawycliffe.dev/angular-agentic-ui-0' + part + '/'
</script>

<template>
  <div class="thank-you">
    <h1 class="interlude-title">Thank you</h1>
    <SpeakerLinks class="thank-you-links" />
    <a :href="deckUrl" class="deck-qr">
      <img :src="qrCodes[part]" alt="" width="136" height="136" />
      <span>Session {{ part }} slides</span>
    </a>
  </div>
</template>

<style scoped>
.thank-you .thank-you-links { justify-content: center; margin-top: 22px; font-size: 20px; gap: 10px 24px; }
.thank-you-links :deep(.speaker-icon) { font-size: 21px; }
.deck-qr { display: grid; justify-items: center; gap: 4px; width: fit-content; margin: 16px auto 0; font-size: 17px; }
.deck-qr img { display: block; width: 136px; height: 136px; border-radius: 7px; }
</style>
