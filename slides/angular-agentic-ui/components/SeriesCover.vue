<script setup lang="ts">
import routeImage from '../assets/flight-route.jpg'
import SpeakerLinks from './SpeakerLinks.vue'

defineProps<{ part: number; title: string }>()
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
    <figure class="route" aria-label="Illustrated route from Nairobi to Mombasa">
      <img :src="routeImage" class="route-art" alt="" />
      <div class="route-end route-start">
        <div class="route-code">NBO</div>
        <div>Nairobi</div>
      </div>
      <div class="route-end route-destination">
        <div class="route-code">MBA</div>
        <div>Mombasa</div>
      </div>
      <figcaption>Agentic UI with Angular</figcaption>
    </figure>
  </div>
</template>
