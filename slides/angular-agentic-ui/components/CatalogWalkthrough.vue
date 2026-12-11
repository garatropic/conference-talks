<script setup lang="ts">
import ShopReport from './ShopReport.vue'
import StepDiagram from './StepDiagram.vue'

defineProps<{ renderer: 'json' | 'a2ui' }>()

const pin = 'https://github.com/skein-js/angular-a2ui-demo/blob/5662960164beced2ab4f4ff669c6b0c1125252a1/apps/'
const examples = {
  json: { app: 'angular-json-render', implementation: 'Angular registry', report: 'sales' },
  a2ui: { app: 'angular-a2ui', implementation: 'AngularCatalog', report: 'budget' },
} as const
</script>

<template>
  <section class="catalog-walkthrough">
    <h1>What goes in the catalog?</h1>
    <StepDiagram :steps="['Define the catalog', 'Discover schemas', 'Render the reply', 'Actions and interrupts']" :active="0" />
    <div class="scene-grid balanced">
      <div class="catalog-map app-card">
        <div class="catalog-row catalog-head">
          <strong>Allowed names and props</strong><span></span><strong>{{ examples[renderer].implementation }}</strong>
        </div>
        <div class="catalog-row">
          <div><code>Chart</code><small>title, source, kind, x, series</small></div>
          <span class="catalog-arrow" aria-hidden="true">→</span>
          <code>ChartElement</code>
        </div>
        <div class="catalog-row">
          <div><code>Form</code><small>actionId</small></div>
          <span class="catalog-arrow" aria-hidden="true">→</span>
          <code>FormElement</code>
        </div>
        <div class="catalog-row catalog-action">
          <strong>Form submit</strong>
          <span class="catalog-arrow" aria-hidden="true">→</span>
          <div><code>shop_action</code><small>Reply ID, action ID, values</small></div>
        </div>
      </div>
      <ShopReport :kind="examples[renderer].report" chart-only />
    </div>
    <p class="source-label">
      <a :href="pin + examples[renderer].app + '/src/app/catalog.ts'" target="_blank" rel="noopener">Catalog source</a>
      · <a :href="pin + examples[renderer].app + '/src/app/primitives/chart-element.ts'" target="_blank" rel="noopener">ChartElement source</a>
    </p>
  </section>
</template>

<style scoped>
.catalog-map { font-size: 17px; line-height: 1.2; }
.catalog-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 24px minmax(0, 1fr);
  gap: 8px;
  align-items: center;
  padding: 9px 14px;
}
.catalog-row + .catalog-row { border-top: 1px solid var(--line); }
.catalog-head, .catalog-action { background: var(--wash); }
.catalog-row code { justify-self: start; }
.catalog-row small { display: block; margin-top: 4px; color: var(--muted); font-size: 15px; }
.catalog-arrow { color: var(--deep); text-align: center; }
</style>
