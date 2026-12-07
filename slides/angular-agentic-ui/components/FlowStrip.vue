<script setup lang="ts">
defineProps<{ steps: string[]; details?: string[]; active?: number; animate?: boolean }>()
</script>

<template>
  <ol class="flow-strip" :style="{ '--steps': steps.length }">
    <li v-for="(step, index) in steps" :key="step" v-click="animate && index > 0 ? index : false"
      :class="{ 'flow-current': active === index }">
      <span v-if="index > 0" class="flow-arrow" aria-hidden="true">→</span>
      <span class="flow-number" aria-hidden="true">{{ index + 1 }}</span>
      <strong>{{ step }}</strong>
      <span v-if="details?.[index]" class="flow-detail">{{ details[index] }}</span>
    </li>
  </ol>
</template>
