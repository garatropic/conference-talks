---
theme: default
layout: default
colorSchema: light
title: Exploring JSON Render, A2UI, safety guardrails, and production readiness
author: Maina Wycliffe
info: Agentic UI with Angular · Session 4 of 4
aspectRatio: 16/9
canvasWidth: 980
transition: none
seoMeta:
  ogImage: cover-04.jpg
fonts:
  provider: none
  sans: Arial
  mono: Menlo
---

<SeriesCover :part="4" title="Exploring JSON Render, A2UI, safety guardrails, and production readiness" />

<!--
00–02. Start with a practical question for the team: could another client understand the same messages? Keep Asha’s search, flights, and choice constant throughout.
-->

---

# Recap

<div class="scene-grid reversed">
  <SeatMap />
  <dl class="session-recap">
    <dt>Session 1 · The reply</dt>
    <dd>JSON carried the checked flight data.</dd>
    <dt>Session 2 · The card</dt>
    <dd>Angular rendered the comparison.</dd>
    <dt>Session 3 · The action</dt>
    <dd>Asha chose KQ-312 and received its seat map.</dd>
  </dl>
</div>

<!--
02–05. Recap one step from each session. Use the same seat map from the end of Session 3. Today we replay the same choice with A2UI, then look at how json-render describes the action.
-->

---

# Two replies can describe the same view

<div class="scene-grid balanced">
  <div class="stack">
    <span class="label">Custom Angular reply</span>
    <pre class="code-box"><code>"component": "FlightComparisonCard",
"props": { "flights": [ … ] }</code></pre>
    <p>The app looks up a known card and binds its inputs.</p>
  </div>
  <div v-click="1" class="stack">
    <span class="label">A2UI v1.0</span>
    <pre class="code-box"><code>"createSurface": {
  "surfaceId": "flights",
  "catalogId": "…"
}</code></pre>
    <p>The renderer opens a view using a supported catalog.</p>
  </div>
</div>

<p class="source-label">Payloads shortened for the slide.</p>

<!--
05–13. Keep both formats visible. [Click 1] Show createSurface and name the view. The Basic Catalog supplies components like Card, Text and Button. The sample uses those primitives to describe a flight comparison and a summary of the seat map. A spatial seat-map component would need a catalog that declares it and a renderer that supports it.

Source: https://a2ui.org/concepts/catalogs/
-->

---

# How the comparison appears

<div class="scene-grid payload-grid">
  <div class="stack">
    <div class="code-step"><code>createSurface</code><p>Open the view.</p></div>
    <div v-click="1" class="code-step"><code>updateComponents</code><p>Describe the card, rows, labels and buttons.</p></div>
    <div v-click="2" class="code-step"><code>updateDataModel</code><p>Fill in flight data and IDs.</p></div>
  </div>
  <div v-click="2"><FlightCard /></div>
</div>

<!--
13–22. Start with the empty surface. [Click 1] Explain that relationships and allowed components come from the catalog. [Click 2] Add prices, times, and flight IDs. Open the saved messages from fixtures/a2ui-v1.jsonl if people ask about the unabridged message sequence. The on-slide card is an illustration of the same data.

Source: https://a2ui.org/concepts/messages/
-->

---

# A click sends an A2UI action

<div class="scene-grid payload-grid">
  <div class="stack">
    <span class="label">Renderer to agent · excerpt</span>
    <pre v-click="1" class="code-box compact"><code>"name": "view_seats",
"context": {
  "flightId": <mark>"KQ-312"</mark>
}</code></pre>
    <p v-click="2" class="source-label">The server still checks the traveller’s current results.</p>
  </div>
  <FlightCard highlighted="KQ-312" />
</div>

<!--
22–29. [Click 1] The renderer resolves the button context and sends an action. The flight ID is the same ID Asha saw on the comparison. [Click 2] Route it through the same selection check. The message fixture includes the surface ID, component ID, and timestamp omitted here.

Source: https://a2ui.org/guides/client-integration/
-->

---

# Replay the same choice

<FlightReplay protocol />

<!--
29–37. Use the saved-message illustration in this deck. Click View seats on KQ-312 and follow the same ID and outcome. Compare the trace with Session 3. Then open the separate Angular rehearsal at localhost:3050 and demonstrate the same click with the pinned A2UI renderer. Its Basic Catalog representation lists available seats by row. Both examples use the same saved flight data.
-->

---

# The same action in json-render

<div class="scene-grid balanced">
  <div class="stack">
    <span class="label">A2UI v1.0 · outbound action excerpt</span>
    <pre class="code-box"><code>"action": {
  "name": "view_seats",
  "context": {
    "flightId": "KQ-312"
  }
}</code></pre>
  </div>
  <div v-click="1" class="stack">
    <span class="label">json-render · React example excerpt</span>
    <pre class="code-box"><code>"on": {
  "press": {
    "action": "view_seats",
    "params": {
      "flightId": "KQ-312"
    }
  }
}</code></pre>
  </div>
</div>

<p v-click="1" class="source-label">Each example defines its own catalog and action handling.</p>

<!--
37–45. Start with the A2UI action. [Click 1] Reveal the React json-render illustration. Both name an action and pass the same data. Each renderer expects its own format. Ask in chat when a single Angular app would benefit from a shared protocol and what work an additional client brings.

Sources: https://a2ui.org/guides/client-integration/
https://json-render.dev/docs/registry
https://json-render.dev/docs/catalog
-->

---

# What to check before shipping

<div class="scene-grid balanced">
  <div class="stack">
    <div class="notice"><h2>Validate what you render</h2><p>Check the data and use components the app supports.</p></div>
    <div class="notice"><h2>Check who can act</h2><p>Check permissions and that the flight is still in the current results.</p></div>
  </div>
  <div v-click="1" class="stack">
    <div class="notice notice-error"><h2>We couldn’t display the seat map</h2><p>KQ-312 · 10:40 departure</p></div>
    <div class="notice"><h2>Keep the choice visible</h2><p>Offer retry for a failed request and move focus to the message.</p></div>
  </div>
</div>

<!--
45–51. Review unknown components, invalid prices, stale selections, duplicate clicks, and a failed response. Check permissions on the server and keep private inputs out of logs. [Click 1] Show the fallback for an unsupported view. For a failed request, use Tab in the replay to reach View seats and Try again, and point to the message announced on failure. The replay uses simulated data.
-->

---

# The same flight, from request to seats

<FlowStrip :steps="['Reply', 'Render', 'Select', 'Update']"
  :details="['Check the data', 'Show the two fares', 'Send the chosen ID', 'Show seats for that flight']"
  :active="3" animate />

<p v-click="3" class="source-label">Asha chose the 10:40 departure and reached the seat map for KQ-312.</p>

<!--
51–53. Close the story. [Clicks 1–3] Return to the four steps and ask attendees which boundary they would inspect first if the viewed seats didn’t match the selected flight. The same flight ID lets them trace it.
53–60. Q&A. Share the local deck links or exports and saved examples.
-->
