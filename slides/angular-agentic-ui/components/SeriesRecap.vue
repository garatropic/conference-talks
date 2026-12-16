<script setup lang="ts">
const lessons = [
  { title: 'Structured replies', detail: 'Validate the model’s reply against a schema.' },
  { title: 'Native Angular', detail: 'Use a component map when the reply selects one view.' },
  { title: 'JSON Render', detail: 'Use a JSON spec to compose a view from registered components.' },
  { title: 'A2UI', detail: 'Use messages to build and update a surface over time.' },
]

const actions = ['Send the action', 'Validate on the server', 'Pause for approval when required']
</script>

<template>
  <section class="series-recap">
    <h1>What did we learn?</h1>
    <ol class="recap-lessons" aria-label="Lessons from the four sessions">
      <li v-for="lesson in lessons" :key="lesson.title" class="app-card">
        <h2>{{ lesson.title }}</h2>
        <p>{{ lesson.detail }}</p>
      </li>
    </ol>
    <h2>When a user acts</h2>
    <ol class="recap-actions">
      <li v-for="action in actions" :key="action">{{ action }}</li>
    </ol>
  </section>
</template>

<style scoped>
.series-recap { padding-top: 12px; border-top: 6px solid transparent; border-image: var(--brand) 1; }
.recap-lessons,
.recap-actions { display: grid; gap: 23px; padding: 0; list-style: none; }
.recap-lessons { grid-template-columns: repeat(4, minmax(0, 1fr)); margin: 0 0 32px; }
.recap-lessons li,
.recap-actions li { position: relative; margin: 0; overflow: visible; }
.recap-lessons li + li::before,
.recap-actions li + li::before {
  position: absolute;
  top: 50%;
  left: -22px;
  color: var(--deep);
  content: '→';
  font-size: 18px;
  transform: translateY(-50%);
}
.recap-lessons li { padding: 16px; }
.recap-lessons h2 { color: var(--deep); font-size: 20px; }
.recap-lessons p { margin-top: 8px; font-size: 17px; }
.series-recap > h2 { font-size: 22px; }
.recap-actions { grid-template-columns: 1fr 1fr 1.45fr; margin: 10px 0 0; }
.recap-actions li { padding: 11px 12px; border-radius: 8px; background: var(--wash); color: var(--deep); font-size: 17px; font-weight: 700; text-align: center; }
</style>
