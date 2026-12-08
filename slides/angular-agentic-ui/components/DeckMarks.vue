<script setup lang="ts">
import angularLogo from '../assets/angular-logo.svg'
import garatropicLogo from '../assets/garatropic-logo.svg'
</script>

<template>
  <div class="slide-marks">
    <img :src="garatropicLogo" alt="Garatropic" />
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
</style>
