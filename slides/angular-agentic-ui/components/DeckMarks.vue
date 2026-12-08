<script setup lang="ts">
import angularKenyaLogo from '../assets/angular-kenya-logo.png'
import angularLogo from '../assets/angular-logo.svg'
</script>

<template>
  <div class="slide-marks">
    <img :src="angularKenyaLogo" alt="Angular Kenya" />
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
