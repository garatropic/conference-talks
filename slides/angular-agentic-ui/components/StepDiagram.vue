<script setup lang="ts">
defineProps<{ steps: readonly string[]; active: number }>()
</script>

<template>
  <ol class="step-diagram" :style="{ '--steps': steps.length }">
    <li v-for="(step, index) in steps" :key="step" :aria-current="index === active ? 'step' : undefined">
      <span v-if="index > 0" class="step-arrow" aria-hidden="true">→</span>
      {{ step }}
    </li>
  </ol>
</template>

<style scoped>
.step-diagram {
  display: grid;
  grid-template-columns: repeat(var(--steps), minmax(0, 1fr));
  gap: 26px;
  margin: 0 0 18px;
  padding: 0;
  list-style: none;
}
.step-diagram li {
  position: relative;
  display: grid;
  place-items: center;
  margin: 0;
  padding: 8px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--wash);
  color: var(--deep);
  font-size: 17px;
  font-weight: 700;
  line-height: 1.2;
  text-align: center;
}
.step-diagram [aria-current='step'] { border-color: var(--deep); background: var(--deep); color: white; }
.step-arrow {
  position: absolute;
  top: 50%;
  left: -23px;
  color: var(--deep);
  transform: translateY(-50%);
}
</style>
