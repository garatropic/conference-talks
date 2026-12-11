<script setup lang="ts">
import { fare } from '../fixtures/scenario'
import { expenseGradient, expenseSlices, shopExpenses, totalExpenses } from '../fixtures/shop-expenses'

withDefaults(defineProps<{
  view?: 'chart' | 'stock' | 'approval' | 'receipt'
  quantity?: number
  selected?: boolean
  simulated?: boolean
}>(), { view: 'chart', quantity: 24 })

const total = totalExpenses(shopExpenses)
const slices = expenseSlices(shopExpenses)
const gradient = expenseGradient(shopExpenses)
const percent = new Intl.NumberFormat('en-KE', { style: 'percent', maximumFractionDigits: 1 })
const stock = [
  { label: 'Dry goods', amount: 42000 },
  { label: 'Beverages', amount: 18000 },
  { label: 'Household goods', amount: 6000 },
]
</script>

<template>
  <article class="shop-preview app-card">
    <header>
      <span>Asha’s Shop Companion</span>
      <h2 v-if="view === 'chart'">Where the money went</h2>
      <h2 v-else-if="view === 'stock'">What Asha bought under Stock</h2>
      <h2 v-else-if="view === 'approval'">Create purchase order</h2>
      <h2 v-else>{{ simulated ? 'Simulated receipt' : 'Purchase order created' }}</h2>
    </header>
    <div v-if="view === 'chart'" class="shop-chart">
      <div class="shop-ring" :style="{ background: gradient }" aria-hidden="true">
        <div><span>Total</span><strong>{{ fare(total) }}</strong></div>
      </div>
      <ul>
        <li v-for="item in slices" :key="item.category" :class="{ selected: selected && item.category === 'Stock' }">
          <span :style="{ background: item.color }" aria-hidden="true"></span>
          <strong>{{ item.category }}</strong>
          <span>{{ percent.format(item.share) }}</span>
        </li>
      </ul>
    </div>
    <ul v-else-if="view === 'stock'" class="shop-list">
      <li v-for="item in stock" :key="item.label">
        <strong>{{ item.label }}</strong><span>{{ fare(item.amount) }}</span>
      </li>
    </ul>
    <div v-else class="shop-order">
      <p>Rice 2 kg · {{ quantity }} bags</p>
      <p>East Market Wholesale</p>
      <strong>KSh 280 each · {{ fare(quantity * 280) }} total</strong>
      <p v-if="view === 'approval'" class="shop-decision">Waiting for Asha’s approval</p>
      <p v-else class="shop-decision">{{ simulated ? 'Approved in the simulation' : 'Saved in the shop database' }}</p>
    </div>
  </article>
</template>

<style scoped>
.shop-preview { min-width: 0; container-type: inline-size; }
.shop-preview header { padding: 13px 15px; background: var(--wash); }
.shop-preview header span { color: var(--deep); font-size: 14px; font-weight: 750; }
.shop-preview header h2 { margin: 4px 0 0; font-size: 23px; line-height: 1.15; }
.shop-chart { display: grid; grid-template-columns: minmax(100px, 1fr) minmax(0, 1.2fr); gap: 14px; padding: 15px; align-items: center; }
.shop-ring { border-radius: 50%; aspect-ratio: 1; max-width: 150px; display: grid; place-items: center; }
.shop-ring div { display: grid; place-content: center; text-align: center; border-radius: 50%; width: 72%; aspect-ratio: 1; background: white; }
.shop-ring div span { font-size: 12px; }
.shop-ring div strong { font-size: clamp(12px, 4cqi, 15px); white-space: nowrap; }
.shop-preview ul { margin: 0; padding: 0; list-style: none; }
.shop-preview li { display: flex; justify-content: space-between; gap: 6px; align-items: center; padding: 6px 0; font-size: 16px; }
.shop-preview li + li { border-top: 1px solid var(--line); }
.shop-preview li.selected { color: var(--deep); background: var(--wash); }
.shop-chart li span:first-child { width: 8px; height: 8px; border-radius: 2px; }
.shop-chart li strong { flex: 1; }
.shop-chart li span:last-child { color: var(--muted); }
.shop-preview .shop-list, .shop-order { padding: 10px 15px; }
.shop-order p { margin: 3px 0; }
.shop-order .shop-decision { font-size: 16px; color: var(--deep); font-weight: 750; margin: 10px 0 0; }
</style>
