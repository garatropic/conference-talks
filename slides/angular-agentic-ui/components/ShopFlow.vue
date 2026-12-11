<script setup lang="ts">
defineProps<{
  scene: 'native-events' | 'calculate' | 'validate' | 'queue' | 'json-spec' | 'surface' | 'report' | 'restart'
  active?: number
}>()

const scenes = {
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
  'json-spec': {
    title: 'A JSON spec describes the reply',
    rows: [
      ['Layout', 'Card with a chart and table'],
      ['Data', 'Rows from the sales trend tool'],
      ['Form', 'Send edited values for a saved action'],
    ],
  },
  surface: {
    title: 'The chart appears in chat',
    rows: [
      ['createSurface', 'Open a surface for this reply'],
      ['updateComponents', 'Add the chart, table and form nodes'],
      ['updateDataModel', 'Set datasets and initial form values'],
    ],
  },
  report: {
    title: 'November expense entries',
    rows: [['Stock', '3'], ['Rent', '1'], ['Utilities', '1'], ['Wages', '1']],
  },
  restart: {
    title: 'Same chat thread',
    rows: [
      ['Checkpoint', 'Proposal and interrupt saved'],
      ['Reopen thread', 'Pending approval restored'],
      ['Resume interrupt', 'Write order and receipt'],
    ],
  },
} as const
</script>

<template>
  <figure class="shop-flow app-card">
    <figcaption>{{ scenes[scene].title }}</figcaption>
    <dl>
      <div v-for="([label, value], index) in scenes[scene].rows" :key="label" :aria-current="index === active ? 'step' : undefined">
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
.shop-flow dl [aria-current='step'] { background: var(--wash); }
.shop-flow dl [aria-current='step'] dt { text-decoration: underline; text-underline-offset: 3px; }
.shop-flow dt { color: var(--deep); font-size: 16px; font-weight: 730; }
.shop-flow dd { margin: 0; color: var(--muted); font-size: 16px; }
</style>
