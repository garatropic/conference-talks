<script setup lang="ts">
import { askDate, dateAnswer, request } from '../fixtures/scenario'
</script>

<template>
  <div class="chat-scene">
    <div class="chat-bubble user-bubble">
      <span>Asha</span>
      <p>{{ request }}</p>
    </div>
    <div v-click="1" class="chat-bubble assistant-bubble">
      <span>Assistant</span>
      <p>{{ askDate.text }}</p>
    </div>
    <div v-click="2" class="chat-bubble user-bubble short-bubble">
      <span>Asha</span>
      <p>{{ dateAnswer }}</p>
    </div>
  </div>
</template>
