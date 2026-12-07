<script setup lang="ts">
import { askDate, dateAnswer, request } from '../fixtures/scenario'

withDefaults(defineProps<{ opening?: boolean; comparison?: boolean }>(), { opening: false })
</script>

<template>
  <section class="chat-scene" aria-label="Illustrated flight search conversation">
    <div class="chat-bubble user-bubble">
      <span>Asha</span>
      <p>{{ request }}</p>
    </div>
    <div v-if="!comparison" v-click="opening ? 1 : false" class="chat-bubble assistant-bubble">
      <span>Assistant</span>
      <p>{{ askDate.text }}</p>
    </div>
    <div v-if="!comparison" v-click="opening ? 2 : false" class="chat-bubble user-bubble short-bubble">
      <span>Asha</span>
      <p>{{ dateAnswer }}</p>
    </div>
    <div v-if="comparison" class="chat-bubble assistant-bubble">
      <span>Assistant</span>
      <p>Jambojet leaves at 08:10 for KSh 6,800. Kenya Airways leaves at 10:40 for KSh 7,850.</p>
    </div>
  </section>
</template>
