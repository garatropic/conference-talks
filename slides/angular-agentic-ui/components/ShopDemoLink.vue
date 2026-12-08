<script setup lang="ts">
defineProps<{ renderer?: string; port?: number }>()
</script>

<template>
  <p class="source-label">
    <a href="https://github.com/skein-js/angular-a2ui-demo#run-it-locally">Shop Companion source and setup</a>
    <template v-if="renderer && port"> · <a :href="'http://127.0.0.1:' + port">{{ renderer }} on localhost</a></template>
  </p>
</template>
