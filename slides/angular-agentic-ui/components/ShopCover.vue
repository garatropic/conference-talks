<script setup lang="ts">
import SpeakerLinks from './SpeakerLinks.vue'
import ShopPreview from './ShopPreview.vue'
import ShopReport from './ShopReport.vue'

defineProps<{ part: 2 | 3 | 4; title: string }>()
</script>

<template>
  <div class="series-cover">
    <div class="cover-content">
      <p class="series-name">Session {{ part }} of 4</p>
      <h1>{{ title }}</h1>
      <div class="speaker">
        <p class="speaker-name">Maina Wycliffe</p>
        <p class="speaker-roles">Founding, Garatropic <span aria-hidden="true">·</span> Angular GDE</p>
        <SpeakerLinks />
      </div>
    </div>
    <figure class="shop-cover" :aria-label="part === 4 ? 'A2UI message flow' : 'Asha’s Shop Companion'">
      <ShopReport v-if="part === 3" kind="sales" />
      <div v-else-if="part === 4" class="a2ui-cover-flow">
        <strong>Agent</strong><span>↓ A2UI messages</span><strong>Angular renderer</strong><span>↓</span><strong>Interactive UI</strong>
      </div>
      <ShopPreview v-else view="chart" />
      <figcaption>Agentic UI with Angular</figcaption>
    </figure>
  </div>
</template>

<style scoped>
.shop-cover {
  display: grid;
  align-content: center;
  gap: 17px;
  margin: 0;
  padding: 26px 27px 44px;
  background: linear-gradient(145deg, #2f2a52, #742399 61%, #a72972);
}
.shop-cover figcaption {
  color: #fff;
  font-size: 17px;
  font-weight: 720;
}
.a2ui-cover-flow { display: grid; gap: 11px; text-align: center; color: white; font-size: 17px; }
.a2ui-cover-flow strong { border: 1px solid #fff9; padding: 11px; border-radius: 8px; font-size: 24px; }
</style>
