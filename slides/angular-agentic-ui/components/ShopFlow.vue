<script setup lang="ts">
defineProps<{ scene: 'runtime' | 'native-events' | 'calculate' | 'validate' | 'queue' | 'surface' | 'report' }>()

const scenes = {
  runtime: {
    title: 'From question to reply',
    rows: [
      ['Angular', 'Sends Asha’s question'],
      ['Skein JS', 'Queues the turn and keeps the thread'],
      ['Gemini + tools', 'Read the shop database'],
      ['Angular', 'Shows the reply in chat'],
    ],
  },
  'native-events': {
    title: 'From Stock to chat',
    rows: [
      ['ExpenseChart', 'Emits categorySelected'],
      ['NativeUi', 'Validates and publishes the event'],
      ['Chat', 'Submits the next turn'],
    ],
  },
  calculate: {
    title: 'November’s expense breakdown',
    rows: [
      ['Gemini', 'Calls the monthly expenses tool'],
      ['PostgreSQL', 'KSh 120,000 across four categories'],
      ['Agent reply', 'ExpenseChart with numeric inputs'],
    ],
  },
  validate: {
    title: 'Stock amount received',
    rows: [
      ['66000', 'Accepted as a number'],
      ['"KSh 66,000"', 'Rejected as a formatted string'],
    ],
  },
  queue: {
    title: 'Asha reopens the chat',
    rows: [
      ['Asha clicks Stock', 'Skein queues the request'],
      ['Browser disconnects', 'The worker can still finish the run'],
      ['Chat reopens', 'The Stock table is restored'],
    ],
  },
  surface: {
    title: 'The chart appears in chat',
    rows: [
      ['createSurface', 'Open a surface for this reply'],
      ['updateComponents', 'Add ShopResult to that surface'],
      ['updateDataModel', 'Supply November’s expense data'],
    ],
  },
  report: {
    title: 'November expense entries',
    rows: [['Stock', '3'], ['Rent', '1'], ['Utilities', '1'], ['Wages', '1']],
  },
} as const
</script>

<template>
  <figure class="shop-flow app-card">
    <figcaption>{{ scenes[scene].title }}</figcaption>
    <dl>
      <div v-for="[label, value] in scenes[scene].rows" :key="value">
        <dt>{{ label }}</dt>
        <dd>{{ value }}</dd>
      </div>
    </dl>
  </figure>
</template>

<style scoped>
.shop-flow { margin: 0; }
.shop-flow figcaption { padding: 13px 15px; background: var(--wash); color: var(--ink); font-size: 20px; font-weight: 730; }
.shop-flow dl { margin: 0; padding: 4px 15px; }
.shop-flow dl div { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 12px; padding: 10px 0; align-items: baseline; }
.shop-flow dl div + div { border-top: 1px solid var(--line); }
.shop-flow dt { color: var(--deep); font-size: 16px; font-weight: 730; }
.shop-flow dd { margin: 0; color: var(--muted); font-size: 16px; }
</style>
