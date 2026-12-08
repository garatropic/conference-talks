<script setup lang="ts">
import { useSlideContext } from '@slidev/client'
import { computed } from 'vue'
import ShopPreview from './ShopPreview.vue'

const { $clicks } = useSlideContext()
const examples = [
  { action: 'Asha asks about November’s expenses', view: 'chart' },
  { action: 'Asha opens Stock', view: 'stock' },
  { action: 'Asha asks for a rice order', view: 'approval' },
] as const
const example = computed(() => examples[Math.min($clicks.value, examples.length - 1)])
</script>

<template>
  <figure class="catalogue-preview">
    <figcaption aria-live="polite">{{ example.action }}</figcaption>
    <ShopPreview :view="example.view" />
  </figure>
</template>

<style scoped>
.catalogue-preview { margin: 0; }
.catalogue-preview figcaption {
  color: var(--deep);
  font-size: 17px;
  font-weight: 730;
  margin-bottom: 8px;
}
</style>
