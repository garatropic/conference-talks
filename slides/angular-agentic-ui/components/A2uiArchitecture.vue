<template>
  <section class="a2ui-architecture">
    <h1>What is A2UI?</h1>
    <p class="subtitle">A2UI v1.0 is a JSON protocol for interactive UI from an agent.</p>

    <div class="a2ui-system">
      <article class="app-card system-part">
        <h2>Backend</h2>
        <dl>
          <dt>LangGraph and Gemini</dt><dd>Choose a layout and read data with tools. The backend validates the layout and builds the messages.</dd>
          <dt>Catalog</dt><dd>The contract for allowed components and props, such as <code>Chart</code> and its <code>series</code>.</dd>
        </dl>
      </article>

      <div class="a2ui-wire">
        <p><a href="https://skein.js.org/recipes/a2ui">Skein JS</a><span>Streams replies</span></p>
        <p><strong>Messages →</strong><code>createSurface</code><code>updateComponents</code><code>updateDataModel</code></p>
        <p><strong>← Action event</strong><span>Submit a filter</span></p>
      </div>

      <article class="app-card system-part">
        <h2>Frontend · Angular</h2>
        <dl>
          <dt>Renderer</dt><dd>Uses the registry to mount <code>ChartElement</code> for <code>Chart</code>.</dd>
          <dt>Surface</dt><dd>One UI instance with its own ID, components, and data.</dd>
          <dt>Data model</dt><dd>Values for that surface, such as the selected month.</dd>
        </dl>
      </article>
    </div>
    <p class="source-label"><a href="https://a2ui.org/concepts/glossary/">A2UI glossary</a></p>
  </section>
</template>

<style scoped>
.a2ui-system { display: grid; grid-template-columns: minmax(0, 1fr) 158px minmax(0, 1fr); gap: 13px; margin-top: 19px; align-items: center; }
.system-part { align-self: stretch; }
.system-part h2 { background: var(--wash); padding: 12px 15px; font-size: 22px; }
.system-part dl { margin: 0; padding: 11px 15px 13px; font-size: 17px; line-height: 1.22; }
.system-part dt { color: var(--deep); font-weight: 700; }
.system-part dd { margin: 2px 0 11px; }
.system-part dd:last-child { margin-bottom: 0; }
.a2ui-wire { display: grid; gap: 13px; text-align: center; color: var(--deep); font-size: 15px; }
.a2ui-wire p { display: grid; gap: 3px; }
.a2ui-wire code { font-size: 12px; }
</style>
