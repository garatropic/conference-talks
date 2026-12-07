<script setup lang="ts">
const budget = 500
const expenses = [
  { month: 'Jan', value: 460 },
  { month: 'Feb', value: 475 },
  { month: 'Mar', value: 490 },
  { month: 'Apr', value: 540 },
  { month: 'May', value: 575 },
  { month: 'Jun', value: 485 },
]
const y = (value: number) => 203 - (value - 400) * 0.82
const points = expenses.map((expense, index) => ({
  ...expense,
  x: 77 + index * 78,
  y: y(expense.value),
}))
const overages = points.filter(point => point.value > budget)
const line = points.map(point => point.x + ',' + point.y).join(' ')
</script>

<template>
  <div class="scene-grid payload-grid expenses">
    <section class="expense-markdown" aria-label="Rendered Markdown reply">
      <h2>Markdown reply</h2>
      <p>Monthly budget is KSh 500,000.</p>
      <table>
        <thead><tr><th scope="col">Month</th><th scope="col">Spend (KSh thousands)</th></tr></thead>
        <tbody>
          <tr v-for="expense in expenses" :key="expense.month">
            <th scope="row">{{ expense.month }}</th><td>{{ expense.value }}</td>
          </tr>
        </tbody>
      </table>
    </section>
    <figure v-click="1" class="expense-chart">
      <figcaption>Chart component <span>Spend in KSh thousands</span></figcaption>
      <svg viewBox="0 0 520 243" role="img" aria-label="Sample operating spend exceeded the 500,000 shilling budget in April and May">
        <g v-for="tick in [400, 500, 600]" :key="tick">
          <path class="expense-grid" :d="'M58 ' + y(tick) + ' H484'" />
          <text x="47" :y="y(tick) + 5" text-anchor="end">{{ tick }}</text>
        </g>
        <path class="expense-budget" :d="'M58 ' + y(budget) + ' H484'" />
        <text x="67" :y="y(budget) - 10" class="expense-budget-label">Budget</text>
        <polyline :points="line" pathLength="1" class="expense-line" />
        <g v-for="point in points" :key="point.month">
          <circle :cx="point.x" :cy="point.y" r="4.5" class="expense-point" />
          <text :x="point.x" y="230" text-anchor="middle">{{ point.month }}</text>
        </g>
        <g v-click="2" class="expense-over">
          <g v-for="point in overages" :key="point.month">
            <circle :cx="point.x" :cy="point.y" r="6" />
            <text :x="point.x" :y="point.y - 12" text-anchor="middle">{{ point.value }}</text>
          </g>
        </g>
      </svg>
      <p v-click="2" class="expense-result">
        <span v-for="point in overages" :key="point.month">{{ point.month }} · KSh {{ point.value - budget }},000 over</span>
      </p>
    </figure>
  </div>
</template>

<style scoped>
.expense-markdown, .expense-chart { margin: 0; background: white; border: 1px solid var(--line); border-radius: 14px; padding: 14px 17px; }
.expense-markdown h2, .expense-chart figcaption { font-size: 22px; font-weight: 750; }
.expense-markdown p { font-size: 16px; color: var(--muted); margin-top: 5px; }
.expense-markdown table { width: 100%; border-collapse: collapse; margin-top: 8px; font-size: 17px; }
.expense-markdown :is(th, td) { text-align: left; padding: 3px 0; border-bottom: 1px solid var(--line); }
.expense-markdown tbody th { font-weight: 400; }
.expense-markdown :is(th, td):last-child { text-align: right; }
.expense-chart figcaption span { display: block; color: var(--muted); font-size: 15px; font-weight: 500; }
.expense-chart svg { display: block; width: 100%; margin-top: 3px; }
.expense-chart svg text { fill: var(--ink); font-size: 16px; }
.expense-grid { stroke: var(--line); stroke-width: 1.2; }
.expense-budget { stroke: #735580; stroke-width: 1.75; stroke-dasharray: 5 4; }
.expense-budget-label { font-weight: 750; }
.expense-line { fill: none; stroke: var(--deep); stroke-width: 3.5; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 1; stroke-dashoffset: 0; transition: stroke-dashoffset 650ms ease-out; }
.expense-chart.slidev-vclick-hidden .expense-line { stroke-dashoffset: 1; }
.expense-point { fill: var(--deep); stroke: white; stroke-width: 1.5; }
.expense-over circle { fill: var(--error); stroke: white; stroke-width: 1.75; }
.expense-chart svg .expense-over text { fill: var(--error); font-weight: 750; }
.expense-chart .expense-result { display: flex; flex-wrap: wrap; gap: 6px 15px; margin-top: 5px; color: var(--error); font-size: 17px; font-weight: 750; }
</style>
