<script setup lang="ts">
import { onSlideLeave } from '@slidev/client'
import { ref } from 'vue'

const assets = import.meta.env.BASE_URL
const player = ref<HTMLVideoElement | null>(null)
onSlideLeave(() => player.value?.pause())
</script>

<template>
  <section class="a2ui-recording">
    <h1>Recorded demo</h1>
    <div class="scene-grid">
      <div class="stack">
        <ol>
          <li>Render the November budget report.</li>
          <li>Apply the October filter.</li>
          <li>Review and approve a rice order.</li>
        </ol>
        <p class="source-label"><a :href="assets + 'asha-a2ui-walkthrough.webm'">Open the recording</a></p>
      </div>
      <video ref="player" controls playsinline preload="metadata" aria-label="Asha’s Shop Companion demonstration"
        :poster="assets + 'asha-a2ui-poster.jpg'"
        :src="assets + 'asha-a2ui-walkthrough.webm'"
        @click.stop @keydown.space.stop @keydown.enter.stop @keydown.left.stop @keydown.right.stop />
    </div>
  </section>
</template>

<style scoped>
.a2ui-recording .scene-grid { grid-template-columns: minmax(0, .63fr) minmax(0, 1.37fr); gap: 22px; }
.a2ui-recording ol { margin: 0 0 0 22px; padding: 0; font-size: 23px; }
.a2ui-recording li { margin-bottom: 14px; }
.a2ui-recording video { display: block; width: 100%; border: 1px solid var(--line); border-radius: 12px; }
</style>
