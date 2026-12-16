<script setup lang="ts">
import { useSlideContext } from '@slidev/client'
import angularKenyaLogo from '../assets/angular-kenya-logo.png'
import angularLogo from '../assets/angular-logo.svg'

const { $frontmatter } = useSlideContext()
const demo = 'https://github.com/skein-js/angular-a2ui-demo/blob/5662960164beced2ab4f4ff669c6b0c1125252a1/'
const source = $frontmatter.githubFile
const sourceUrl = typeof source === 'string'
  ? (source.startsWith('https://github.com/') ? source : demo + source)
  : undefined
</script>

<template>
  <div class="slide-marks">
    <img :src="angularKenyaLogo" alt="Angular Kenya" />
    <a v-if="sourceUrl" :href="sourceUrl" target="_blank" rel="noopener" class="slide-source">GitHub source ↗</a>
    <img :src="angularLogo" alt="Angular" class="angular-mark" />
  </div>
</template>

<style scoped>
.slide-marks {
  position: absolute;
  z-index: 2;
  inset-inline: 13px;
  bottom: 9px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  pointer-events: none;
}
.slide-marks img { width: 42px; height: 42px; object-fit: contain; }
.slide-source { pointer-events: auto; font-size: 13px; }
</style>
