<template>
  <div class="conversation-pair">
    <section class="conversation-lane" aria-label="Text-only chat">
      <h2>Text only</h2>
      <slot name="text" />
    </section>
    <section class="conversation-lane" aria-label="Chat with text and UI">
      <h2>Text + UI</h2>
      <slot name="ui" />
    </section>
  </div>
</template>

<style scoped>
.conversation-pair { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); align-items: start; gap: 22px; }
.conversation-lane { display: grid; align-content: start; gap: 8px; min-width: 0; }
.conversation-lane > h2 {
  padding: 7px 12px;
  border-radius: 9px;
  background: var(--wash);
  color: var(--deep);
  font-size: 19px;
  font-weight: 750;
}
.conversation-lane :deep(.chat-bubble) { padding: 8px 12px; font-size: 18px; line-height: 1.21; }
.conversation-lane :deep(.chat-bubble > span) { margin-bottom: 3px; font-size: 13px; }
.conversation-lane :deep(.chat-scene) { gap: 8px; }
</style>
