<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  kind: 'sales' | 'budget' | 'rice'
  month?: 'November' | 'October'
  quantity?: number
  chartOnly?: boolean
}>(), { month: 'November', quantity: 24 })

const sales = [
  { day: '4 Nov', revenue: 16380, profit: 4620 },
  { day: '11 Nov', revenue: 7410, profit: 2090 },
  { day: '18 Nov', revenue: 5640, profit: 1368 },
  { day: '26 Nov', revenue: 2720, profit: 935 },
]
const budgets = {
  November: [['Stock', 66000, 60000], ['Wages', 30000, 30000], ['Rent', 18000, 18000], ['Utilities', 6000, 5500]],
  October: [['Stock', 55000, 60000], ['Wages', 28500, 30000], ['Rent', 18000, 18000], ['Utilities', 5500, 5500]],
} as const
const format = new Intl.NumberFormat('en-KE')
const salesSummary = sales.map(({ day, revenue, profit }) =>
  `${day}: revenue KSh ${format.format(revenue)}, gross profit KSh ${format.format(profit)}`,
).join('. ')
const title = computed(() => props.kind === 'sales'
  ? 'November daily sales'
  : props.kind === 'budget' ? props.month + ' expenses vs budget' : 'Draft a rice order')
</script>

<template>
  <figure class="report app-card">
    <figcaption>{{ title }}</figcaption>
    <div v-if="kind === 'sales'" class="report-body">
      <p class="legend"><span class="key actual">Revenue</span><span class="key plan">Gross profit</span><span>KSh</span></p>
      <div class="trend" :aria-hidden="!chartOnly" :role="chartOnly ? 'img' : undefined"
        :aria-label="chartOnly ? `November daily sales. ${salesSummary}` : undefined">
        <div v-for="(row, index) in sales" :key="row.day" class="plot-day">
          <span v-for="metric in ['revenue', 'profit'] as const" :key="metric"
            class="point" :class="metric === 'revenue' ? 'actual' : 'plan'"
            :style="{ bottom: (row[metric] / 180) + '%' }">
            <i v-if="index + 1 < sales.length" :style="{ '--fall': ((row[metric] - sales[index + 1][metric]) / 180) + '%' }" />
          </span>
        </div>
      </div>
      <table v-if="!chartOnly" aria-label="Sales per day">
        <thead><tr><th scope="col">Day</th><th scope="col">Revenue</th><th scope="col">Gross profit</th></tr></thead>
        <tbody>
          <tr v-for="row in sales" :key="row.day">
            <th scope="row">{{ row.day }}</th><td>{{ format.format(row.revenue) }}</td><td>{{ format.format(row.profit) }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <div v-else-if="kind === 'budget'" class="report-body">
      <p v-if="!chartOnly" class="field month"><strong>Month</strong><span>{{ month }} ▾</span></p>
      <p class="legend"><span class="key actual">Actual</span><span class="key plan">Budget</span><span>KSh</span></p>
      <ul class="bars">
        <li v-for="[label, actual, budget] in budgets[month]" :key="label">
          <strong>{{ label }}</strong>
          <div aria-hidden="true">
            <span class="actual" :style="{ width: (actual / 660) + '%' }"></span>
            <span class="plan" :style="{ width: (budget / 660) + '%' }"></span>
          </div>
          <span :aria-label="`Actual ${format.format(actual)}, budget ${format.format(budget)} Kenyan shillings`">{{ format.format(actual) }} / {{ format.format(budget) }}</span>
        </li>
      </ul>
    </div>
    <dl v-else class="report-body form">
      <div><dt>Product</dt><dd>Rice 2 kg</dd></div>
      <div><dt>Supplier</dt><dd>East Market Wholesale</dd></div>
      <div><dt>Quantity</dt><dd class="field">{{ quantity }} bags</dd></div>
      <div><dt>Next step</dt><dd>Review the draft</dd></div>
    </dl>
  </figure>
</template>

<style scoped>
.report { margin: 0; }
.report figcaption { background: var(--wash); padding: 12px 15px; font-size: 21px; font-weight: 730; line-height: 1.15; }
.report-body { padding: 10px 14px; }
.legend { display: flex; flex-wrap: wrap; gap: 5px 14px; margin: 0 0 8px; font-size: 13px; color: var(--muted); }
.legend > :last-child { margin-left: auto; }
.key { display: inline-flex; align-items: center; gap: 5px; background: transparent !important; }
.key::before { content: ''; width: 8px; height: 8px; border-radius: 2px; background: var(--series); }
.actual { --series: #7621ab; background: var(--series); }
.plan { --series: #28746f; background: var(--series); }
.trend { display: grid; grid-template-columns: repeat(4, 1fr); height: 85px; margin: 0 14px 6px; border-bottom: 1px solid var(--line); }
.plot-day { height: 100%; position: relative; }
.point { position: absolute; left: 50%; width: 6px; height: 6px; border-radius: 50%; transform: translate(-50%, 50%); z-index: 1; }
.point i { position: absolute; height: 85px; width: 100cqw; left: 3px; top: 3px; background: var(--series); clip-path: polygon(0 0, 100% var(--fall), 100% calc(var(--fall) + 2px), 0 2px); }
.plot-day { container-type: inline-size; }
.report table { margin: 0; font-size: 13px; line-height: 1.2; }
.report tbody th { font-weight: 500; }
.report :is(th, td) { padding: 4px 5px; }
.report :is(th, td):not(:first-child) { text-align: right; }
.field { padding: 5px 9px; border: 1px solid var(--line); border-radius: 6px; background: white; }
.month { display: flex; justify-content: space-between; margin: 0 0 8px; font-size: 14px; }
.bars { margin: 0; padding: 0; list-style: none; }
.bars li { display: grid; grid-template-columns: 49px minmax(0, 1fr) max-content; align-items: center; gap: 8px; padding: 6px 0; font-size: 13px; }
.bars li + li { border-top: 1px solid var(--line); }
.bars li div { display: grid; gap: 2px; }
.bars li div span { display: block; height: 7px; border-radius: 3px; }
.form { margin: 0; }
.form div { display: grid; grid-template-columns: 80px 1fr; align-items: center; gap: 7px; padding: 8px 0; font-size: 16px; }
.form div + div { border-top: 1px solid var(--line); }
.form dt { font-weight: 700; }
.form dd { margin: 0; }
</style>
