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
    <figure class="shop-cover" aria-label="Asha’s Shop Companion">
      <ShopReport v-if="part === 3" kind="sales" />
      <ShopPreview v-else :view="part === 2 ? 'chart' : 'approval'" />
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
</style>
