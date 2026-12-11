<script setup lang="ts">
defineProps<{
  title: string
  stops: { file: string; anchor: string; detail: string }[]
  resume: string
}>()

const source = 'https://github.com/skein-js/angular-a2ui-demo/blob/5662960164beced2ab4f4ff669c6b0c1125252a1/'
</script>

<template>
  <section class="editor-walkthrough">
    <p class="label">Switch to the editor</p>
    <h1>{{ title }}</h1>
    <ol>
      <li v-for="stop in stops" :key="stop.file">
        <div class="source-stop">
          <a :href="source + stop.file" target="_blank" rel="noopener">{{ stop.file }}</a>
          <div class="source-anchor"><span>Find</span><code>{{ stop.anchor }}</code></div>
        </div>
        <p>{{ stop.detail }}</p>
      </li>
    </ol>
    <p class="return-cue"><strong>Back in the deck</strong> {{ resume }}</p>
  </section>
</template>

<style scoped>
.editor-walkthrough h1 { margin: 3px 0 16px; font-size: 43px; }
.editor-walkthrough ol { margin: 0; padding: 0; list-style: none; border-top: 1px solid var(--line); }
.editor-walkthrough li {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  align-items: center;
  gap: 16px;
  margin: 0;
  padding: 10px 4px 10px 0;
  border-bottom: 1px solid var(--line);
}
.source-stop { display: grid; gap: 4px; min-width: 0; justify-items: start; }
.source-stop a { overflow-wrap: anywhere; font-size: 15px; font-weight: 700; line-height: 1.3; }
.source-anchor { display: flex; align-items: center; gap: 7px; color: var(--muted); font-size: 14px; line-height: 1.25; }
.source-anchor code { padding: 2px 6px; font-size: 15px; line-height: 1.25; }
.editor-walkthrough li p { margin: 0; font-size: 18px; line-height: 1.25; }
.editor-walkthrough .return-cue { margin: 14px 0 0; font-size: 17px; }
.return-cue strong { color: var(--deep); margin-right: 5px; }
</style>
