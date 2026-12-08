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
02–04. Recap one step from each session. Use the same seat map from the end of Session 3. Today we replay the same choice with A2UI, then look at how json-render describes the action.
-->

---

# A server rule chooses the card

<p class="subtitle">Asha searches for morning flights and gets two matches.</p>

<div class="scene-grid reply-example">
  <div class="stack">
    <span class="label">A rule on the server</span>
    <div class="notice"><p>When there are matches, return a flight comparison card.</p></div>
    <div v-click="1" class="stack">
      <span class="label">The app’s custom JSON · excerpt</span>
      <pre class="code-box reply-json"><code>{
  "component": "FlightComparisonCard",
  "inputs": {
    "flights": [{ "id": "KQ-312" }]
  }
}</code></pre>
    </div>
  </div>
  <div v-click="1">
    <FlightCard />
    <p class="story-caption">Angular looks up the card and renders it with the flight data.</p>
  </div>
</div>

<!--
04–06. Reuse Asha’s search to show a server-driven UI. This illustration uses a fixed server rule and the workshop’s custom response shape. [Click 1] The rule chooses a card, and the client already understands how to render that component. The server can choose a different supported card for a different state.
-->

---

# An A2UI view updates after a click

<p class="subtitle">Asha opens the comparison and selects View seats on the 10:40 flight.</p>

<div class="scene-grid payload-grid">
  <div class="stack">
    <div>
      <span class="label">The assistant opens the flights view</span>
      <pre class="code-box compact"><code>"createSurface": {
  "surfaceId": "flights"
}</code></pre>
    </div>
    <div v-click="1">
      <span class="label">The button sends an action</span>
      <pre class="code-box compact"><code>"name": "view_seats",
"context": {
  "flightId": "KQ-312"
}</code></pre>
    </div>
  </div>
  <div class="story-illustration">
    <div v-click.hide="2"><FlightCard highlighted="KQ-312" /></div>
    <div v-click="2"><SeatMap /></div>
  </div>
</div>

<p v-click="2" class="source-label">A2UI describes the view, carries the action back, and lets the assistant update the same view.</p>

<!--
06–08. Use the same flight search to connect A2UI to server-driven UI. The app starts with a catalog it supports, and A2UI messages create the flights view and add its contents. [Click 1] Asha’s button press sends the flight ID in an action. [Click 2] The next message changes the same view to show seat availability after the server checks the choice. A2UI can carry a view authored in advance or generated at request time. The card on screen is an illustration. We use those saved v1.0 messages in the live renderer next.

Sources: https://a2ui.org/concepts/overview/
https://a2ui.org/concepts/actions-and-functions/
Workshop example: fixtures/a2ui-v1.jsonl
-->

---

# Run the same action in both renderers

<div class="scene-grid balanced workshop-task">
  <div class="notice">
    <h2>json-render</h2>
    <p>Open <a href="http://localhost:3050/#json-render">json-render</a> and press <strong>View seats</strong> for Kenya Airways.</p>
  </div>
  <div class="notice">
    <h2>A2UI</h2>
    <p>Open <a href="http://localhost:3050/#a2ui">A2UI</a> and press <strong>View seats</strong> for the same flight.</p>
  </div>
</div>

<p class="source-label">Find KQ-312 in each action and seat reply.</p>
<p class="source-label"><a href="https://github.com/garatropic/conference-talks/tree/main/slides/angular-agentic-ui#angular-demo">Workshop source and setup</a></p>

<!--
08–12. Open both tabs of the Angular demo. Keep the message trace on screen. Follow KQ-312 on both sides and point out that the Basic Catalog shows seats as rows. Reset both views with Back to results before the code walkthrough.
-->

---
class: workshop-code
---

# Register the Angular components

<p class="label">renderer/json-render-demo.ts</p>

<<< @/renderer/json-render-demo.ts#json-render-registry ts
<<< @/renderer/json-render-demo.ts#json-render-host html

<p class="source-label">Open <code>fixtures/json-render-example.json</code> and match its element types to the registry.</p>

<!--
12–17. Follow the root FlightComparison and its early and late FlightRow children in the received spec. Match them to the registered Angular classes. The library is Garatropic’s Angular adapter for json-render. The spec calls its data props. The adapter maps that data to Angular inputs. Use the visible app as the result once the spec and registry are connected.

Source: https://github.com/garatropic/ng-json-render
-->

---
class: workshop-code
---

# Turn a row click into an action

<p class="label">renderer/views/json-flight-row.ts · The component emits press</p>

<<< @/renderer/views/json-flight-row.ts#json-render-row html

<p class="label">renderer/json-render-demo.ts · The handler checks the ID</p>

<<< @/renderer/json-render-demo.ts#json-render-selection ts

<!--
17–23. Click View seats in json-render and follow selected, the press binding, and the view_seats handler. In the saved spec, on.press maps the event name to the action name. In this Angular adapter, the emitted component payload supplies flightId. Point to the new SeatMap spec in the trace.

Source: https://github.com/garatropic/ng-json-render#actions
-->

---
class: workshop-code
---

# Set up the A2UI renderer

<p class="label">renderer/main.ts · Application providers</p>

<<< @/renderer/main.ts#a2ui-provider ts

<p class="source-label">The Basic Catalog supplies the Angular components for the flights surface.</p>

<!--
23–30. Open renderer/main.ts and renderer/a2ui-demo.ts. Show the same flights surface in the Angular template and the injected renderer in rehearsal.ts. The package versions are pinned in renderer/package.json. The saved messages use the A2UI v1.0 format.
-->

---

# Send messages to the flights surface

<div class="scene-grid payload-grid">
  <div class="stack">
    <div class="code-step"><code>createSurface</code><p>Start the surface with the Basic Catalog.</p></div>
    <div v-click="1" class="code-step"><code>updateComponents</code><p>Describe the card, labels, rows, and buttons.</p></div>
    <div v-click="2" class="code-step"><code>updateDataModel</code><p>Set the fares and the IDs used by the buttons.</p></div>
  </div>
  <div v-click="2"><FlightCard /></div>
</div>

<!--
30–36. Open fixtures/a2ui-v1.jsonl and use the running A2UI tab’s initial trace to show the first three messages. [Click 1] Find late_btn in updateComponents. [Click 2] Trace its context path to late.flightId in the data model. The slide illustrates the resulting card.

Source: https://a2ui.org/concepts/messages/
-->

---
class: workshop-code
---

# Check the A2UI action

<p class="label">renderer/rehearsal.ts</p>

<<< @/renderer/rehearsal.ts#a2ui-selection ts

<p class="source-label">Click <strong>View seats</strong> and match the action’s surface and flight ID to the next <code>updateComponents</code> message.</p>

<!--
36–43. Click in the live A2UI view. Follow action.name, action.surfaceId, and action.context.flightId. The saved map of seat updates stands in for a server query. In production, authorize the action and check the traveller’s current search on the server before handing it to a renderer.

Sources: https://a2ui.org/concepts/actions-and-functions/
https://a2ui.org/specification/v1.0/schemas/
-->

---

# Your turn · Break each action

<div class="scene-grid balanced workshop-task">
  <div class="stack">
    <h2>json-render</h2>
    <ol>
      <li>Open <code>fixtures/json-render-example.json</code>.</li>
      <li>Set the <code>late</code> row’s <code>on.press.action</code> to <code>show_seats</code>.</li>
      <li>Reload and click the later flight. Read the unsupported-action message.</li>
    </ol>
  </div>
  <div class="stack">
    <h2>A2UI</h2>
    <ol>
      <li>Open <code>fixtures/a2ui-v1.jsonl</code>.</li>
      <li>In <code>updateDataModel</code>, set <code>late.flightId</code> to <code>KQ-999</code>.</li>
      <li>Reload and click the later flight. The comparison stays open.</li>
    </ol>
  </div>
</div>

<!--
43–52. Have attendees make one change at a time. The json-render handler rejects the unknown action name. The A2UI handler receives a supported action but rejects its flight ID. Ask them to restore view_seats and KQ-312, then verify the happy path in both views.
-->

---

# Replay the A2UI choice

<FlightReplay protocol />

<!--
Optional in-deck fallback. View seats on KQ-312 and follow the same ID to the seat map. The local Angular A2UI view shows the actual outbound message alongside the renderer update.
-->

---

# Check before shipping

<div class="scene-grid balanced">
  <div class="notice"><h2>Check the incoming reply</h2><p>Use a supported catalog and validate the data the components need.</p></div>
  <div class="notice"><h2>Check the outgoing action</h2><p>Authorize it on the server and verify the ID against the current search.</p></div>
</div>

<div class="notice vspace"><h2>Keep recovery usable</h2><p>Keep the choice visible, explain what failed, and offer the next step.</p></div>

<!--
52–54. Ask the group which check caught each exercise failure. Mention duplicate actions, stale selections, missing component inputs, data minimization in logs, and reaching the recovery action with a keyboard. The exercise uses simulated data.
-->

---
clicks: 3
---

<SessionOutro :part="4" title="From the first prompt to the seat map" />

<!--
54–56. Play the complete story. Ask attendees to try the early flight and trace its ID from the click to the seat map.
-->

---
layout: center
---

<ThankYou :part="4" />

<!--
56–60. Thank everyone for joining the series. Take questions and share the workshop app and sample fixtures.
-->
