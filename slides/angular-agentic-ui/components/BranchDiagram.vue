<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  source: string
  branches: readonly [
    { input: string; output: string },
    { input: string; output: string },
  ]
  active: number | null
  caption?: string
}>()

const description = computed(() => [
  props.source,
  ...props.branches.map(({ input, output }, index) =>
    `${input} → ${output}${props.active === index ? ' (highlighted)' : ''}`),
  props.caption,
].filter(Boolean).join('. '))
</script>

<template>
  <figure class="app-card branch-diagram" role="img" :aria-label="description">
    <div class="source-node"><code>{{ source }}</code></div>
    <div class="branches">
      <div v-for="(branch, index) in branches" :key="index" class="branch" :class="{ active: active === index }">
        <div class="connector" aria-hidden="true"></div>
        <div class="response">
          <span>{{ branch.input }}</span>
          <strong>{{ branch.output }}</strong>
        </div>
      </div>
    </div>
    <figcaption v-if="caption">{{ caption }}</figcaption>
  </figure>
</template>

<style scoped>
.branch-diagram {
  display: grid;
  justify-items: center;
  margin: 0;
  padding: 16px;
  font-size: 16px;
}
.source-node {
  padding: 7px 12px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--wash);
  color: var(--deep);
  font-weight: 700;
}
.branches {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  width: 100%;
}
.branch { display: grid; grid-template-rows: 32px 1fr; color: var(--muted); }
.branch.active { color: var(--deep); }
.connector {
  position: relative;
  border: 2px solid currentColor;
  border-bottom: 0;
  color: inherit;
  margin-top: 12px;
}
.branch:first-child .connector { margin-left: 50%; margin-right: -5px; border-right: 0; }
.branch:last-child .connector { margin-right: 50%; margin-left: -5px; border-left: 0; }
.connector::before {
  position: absolute;
  top: -14px;
  width: 1px;
  height: 12px;
  background: currentColor;
  content: '';
}
.branch:first-child .connector::before { right: 0; }
.branch:last-child .connector::before { left: 0; }
.connector::after {
  position: absolute;
  bottom: 1px;
  width: 6px;
  height: 6px;
  border: solid currentColor;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
  content: '';
}
.branch:first-child .connector::after { left: -4px; }
.branch:last-child .connector::after { right: -4px; }
.response {
  display: grid;
  gap: 3px;
  justify-items: center;
  align-content: center;
  padding: 9px;
  border: 1px solid var(--line);
  border-radius: 9px;
  text-align: center;
}
.active .response { border-color: var(--deep); background: var(--wash); }
.active .response strong { text-decoration: underline; text-underline-offset: 3px; }
.branch-diagram code { background: transparent; padding: 0; }
.branch-diagram figcaption {
  width: 100%;
  margin-top: 12px;
  padding-top: 8px;
  border-top: 1px solid var(--line);
  color: var(--muted);
  text-align: center;
}
</style>
