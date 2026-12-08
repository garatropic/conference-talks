<script setup lang="ts">
import SpeakerLinks from './SpeakerLinks.vue'
</script>

<template>
  <div class="thank-you">
    <h1 class="interlude-title">Thank you</h1>
    <SpeakerLinks class="thank-you-links" />
  </div>
</template>

<style scoped>
.thank-you .thank-you-links { justify-content: center; margin-top: 24px; font-size: 20px; gap: 10px 24px; }
.thank-you-links :deep(.speaker-icon) { font-size: 21px; }
</style>
