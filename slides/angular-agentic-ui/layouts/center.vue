<script setup lang="ts">
import DeckMarks from '../components/DeckMarks.vue'
</script>

<template>
  <div class="slidev-layout center relative h-full grid place-content-center">
    <div class="my-auto">
      <slot />
    </div>
    <DeckMarks />
  </div>
</template>
