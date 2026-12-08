<script setup lang="ts">
import { useSlideContext } from '@slidev/client'
import { computed, ref, watch } from 'vue'
import { fare } from '../fixtures/scenario'
import { expenseSlices, shopExpenses, totalExpenses } from '../fixtures/shop-expenses'
import chartSource from '../renderer/examples/expense-breakdown-card.ts?raw'

const { $clicks } = useSlideContext()
const total = totalExpenses(shopExpenses)
const percent = new Intl.NumberFormat('en-KE', { style: 'percent', maximumFractionDigits: 1 })
const segments = expenseSlices(shopExpenses).map(slice => ({
  ...slice,
  mask: `conic-gradient(transparent 0 ${slice.start}%, black ${slice.start}% ${slice.end}%, transparent ${slice.end}% 100%)`,
}))
const expenseRows = segments.map(({ category, amount }) =>
  `{"category":${JSON.stringify(category)}, "amount":${amount}}`)
const reply = `{
  "component": "ExpenseBreakdownCard",
  "inputs": {
    "expenses": [
      ${expenseRows.join(',\n      ')}
    ]
  }
}`
const angular = chartSource.split('// #region chart-example')[1].split('// #endregion chart-example')[0].trim()

const selection = ref<number | null>(null)
const focused = computed(() => selection.value === null ? undefined : segments[selection.value])

watch($clicks, count => { selection.value = count >= 2 ? 0 : null }, { immediate: true })
</script>

<template>
  <section class="expense-flow" aria-label="Sample November shop expenses" @keydown.enter.stop @keydown.space.stop>
    <div class="expense-panels">
      <div v-click.hide="1" class="expense-panel">
        <h2>Markdown reply</h2>
        <p>The shop spent <strong>{{ fare(total) }}</strong> in November.</p>
        <ul>
          <li v-for="segment in segments" :key="segment.category">{{ segment.category }} · {{ fare(segment.amount) }}</li>
        </ul>
      </div>
      <div v-click="[1, 2]" class="expense-panel">
        <h2>Structured reply</h2>
        <pre class="code-box reply-json"><code>{{ reply }}</code></pre>
        <p>The app checks the amounts and looks up <code>ExpenseBreakdownCard</code> in its catalog.</p>
      </div>
      <div v-click="2" class="expense-panel">
        <h2><a href="https://github.com/garatropic/conference-talks/blob/main/slides/angular-agentic-ui/renderer/examples/expense-breakdown-card.ts">Angular component</a></h2>
        <pre class="code-box reply-json"><code>{{ angular }}</code></pre>
        <p>Angular binds the array and computes the slice sizes.</p>
      </div>
    </div>
    <div class="expense-panel visual-panel">
      <h2>Chart component</h2>
      <div class="expense-visual">
        <div class="donut">
          <div v-for="(segment, index) in segments" :key="segment.category" class="donut-slice"
            :class="{ muted: selection !== null && selection !== index }"
            :style="{ backgroundColor: segment.color, maskImage: segment.mask }" aria-hidden="true" />
          <div class="donut-total"><span>Total expenses</span><strong>{{ fare(total) }}</strong></div>
        </div>
        <div class="expense-category-list" role="group" aria-label="Expense categories">
          <button v-for="(segment, index) in segments" :key="segment.category" type="button"
            :aria-pressed="selection === index" :aria-label="segment.category + ' · ' + fare(segment.amount)"
            @click.stop="selection = index">
            <span class="category-key" :style="{ backgroundColor: segment.color }" aria-hidden="true" />
            <strong>{{ segment.category }}</strong><span>{{ percent.format(segment.share) }}</span>
          </button>
        </div>
      </div>
      <p class="expense-summary" aria-live="polite">
        {{ focused ? `${focused.category} · ${fare(focused.amount)} · ${percent.format(focused.share)} of total` : 'Choose a category to see its amount.' }}
      </p>
    </div>
  </section>
</template>

<style scoped>
.expense-flow { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 22px; margin-top: 16px; }
.expense-panels { display: grid; min-width: 0; }
.expense-panels > * { grid-area: 1 / 1; }
.expense-panel { min-width: 0; padding: 13px 15px; border: 1px solid var(--line); border-radius: 14px; background: var(--white); }
.expense-panel h2 { font-size: 22px; color: var(--ink); }
.expense-panel p, .expense-panel li { margin-top: 6px; font-size: 17px; line-height: 1.25; }
.expense-panel ul { padding-left: 22px; margin: 10px 0 0; }
.expense-panel .reply-json { margin-top: 9px; padding: 7px 9px; font-size: 13.25px; line-height: 1.2; }
.expense-visual { display: grid; grid-template-columns: 157px minmax(0, 1fr); align-items: center; gap: 14px; margin: 14px 0; }
.donut { width: 157px; aspect-ratio: 1; position: relative; display: grid; place-items: center; }
.donut-slice { position: absolute; inset: 0; border-radius: 50%; transition: opacity var(--motion); }
.donut-slice.muted { opacity: .22; }
.donut-total { position: relative; width: 68%; aspect-ratio: 1; display: grid; place-content: center; text-align: center; border-radius: 50%; background: var(--white); }
.donut-total span { color: var(--muted); font-size: 12px; }
.donut-total strong { font-size: 16px; color: var(--ink); }
.expense-category-list { display: grid; gap: 6px; }
.expense-category-list button { display: grid; grid-template-columns: 10px minmax(0, 1fr) 42px; align-items: center; gap: 8px; padding: 7px 8px; border: 1px solid var(--line); border-radius: 8px; background: var(--white); color: var(--ink); text-align: left; font-size: 16px; }
.expense-category-list button:hover, .expense-category-list button[aria-pressed='true'] { background: var(--wash); border-color: var(--deep); }
.expense-category-list button span:last-child { text-align: right; }
.category-key { width: 10px; height: 10px; border-radius: 3px; }
.expense-panel .expense-summary { min-height: 1.4em; color: var(--deep); font-weight: 680; }
</style>
