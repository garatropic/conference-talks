<script setup lang="ts">
import routeImage from '../assets/flight-route.jpg'

defineProps<{ part: number; title: string }>()
</script>

<template>
  <div class="series-cover">
    <div class="cover-content">
      <p class="series-name">Session {{ part }} of 4</p>
      <h1>{{ title }}</h1>
      <div class="speaker">
        <p class="speaker-name">Maina Wycliffe</p>
        <p class="speaker-roles">Garatropic <span aria-hidden="true">·</span> Angular GDE</p>
        <nav class="speaker-links" aria-label="Maina Wycliffe’s public profiles">
          <a href="https://x.com/_mainawycliffe">X @_mainawycliffe</a>
          <a href="https://github.com/mainawycliffe" aria-label="GitHub, mainawycliffe">
            <span class="speaker-icon i-ph-github-logo-fill" aria-hidden="true"></span>@mainawycliffe
          </a>
          <a href="https://www.linkedin.com/in/mainawycliffe/" aria-label="LinkedIn, mainawycliffe">
            <span class="speaker-icon i-ph-linkedin-logo-fill" aria-hidden="true"></span>mainawycliffe
          </a>
        </nav>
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
