<script setup lang="ts">
import DeckMarks from '../components/DeckMarks.vue'
</script>

<template>
  <div class="slidev-layout default relative">
    <slot />
    <DeckMarks />
  </div>
</template>
