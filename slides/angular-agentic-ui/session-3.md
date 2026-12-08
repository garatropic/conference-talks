---
theme: default
layout: default
colorSchema: light
title: Capturing user interactions and feeding state back into the AI loop
author: Maina Wycliffe
info: Agentic UI with Angular · Session 3 of 4
aspectRatio: 16/9
canvasWidth: 980
transition: none
seoMeta:
  ogImage: cover-03.jpg
fonts:
  provider: none
  sans: Arial
  mono: Menlo
---

<SeriesCover :part="3" title="Capturing user interactions and feeding state back into the AI loop" />

<!--
00–02. Bring anyone who missed the previous session up to speed: the same two morning options are on a known Angular component. Asha wants the later flight, still under budget.
-->

---

# Recap

<div class="scene-grid reversed">
  <FlightCard highlighted="KQ-312" />
  <dl class="session-recap">
    <dt>Session 1 · The reply</dt>
    <dd>The assistant sent structured flight data.</dd>
    <dt>Session 2 · The card</dt>
    <dd>Angular checked the data and passed it to a known component.</dd>
  </dl>
</div>

<p class="source-label">Asha picks the 10:40 flight and presses View seats.</p>

<!--
02–05. Recap the saved JSON and the Angular registry from Sessions 1 and 2. Ask which details let people recognize the flight they would choose. Asha chooses KQ-312 so she has more time to get to the airport. Today we follow her action.
-->

---

# What the traveller types

<div class="scene-grid balanced">
  <div class="stack">
    <h2>Chat composer</h2>
    <div class="chat-bubble assistant-bubble"><span>Assistant</span><p>What date are you travelling?</p></div>
    <div v-click="1" class="input-example"><span>Asha types</span><strong>Friday, 18 December.</strong></div>
    <p v-click="2" class="source-label">Send submits her message.</p>
  </div>
  <div v-click="1" class="stack">
    <h2>Date field</h2>
    <div class="input-example"><span>Date of travel</span><strong>18 December 2026</strong></div>
    <p v-click="2" class="source-label">Search submits the field value.</p>
  </div>
</div>

<!--
05–12. Return to the missing date. [Click 1] Show one way to type it in chat and one way to edit a date field. The date field is an illustration. The existing flight demo uses chat for this input. [Click 2] Sending and searching are deliberate actions. Typing or editing only changes the local draft until submission.
-->

---

# What the app sends on View seats

<div class="scene-grid payload-grid">
  <div class="stack">
    <span class="label">A named UI event</span>
    <pre v-click="1" class="code-box"><code>FLIGHT_SELECTED
flightId: <mark>KQ-312</mark></code></pre>
    <p v-click="2" class="source-label">Use the ID from the clicked row.</p>
  </div>
  <FlightCard highlighted="KQ-312" />
</div>

<!--
12–19. Asha clicks View seats on the later flight. [Click 1] Reveal the title of the event and the flight ID. [Click 2] Explain how the component gets the ID from the row. Contrast out loud with a user typing “I’ll take the later one,” which is text that needs interpretation. The UI event names the exact selection. The pinned prototype serializes the event into the next conversation turn; show the two paths before that translation.

Source: https://github.com/mainawycliffe/ng-a2ui/blob/bdb1b09253e6f9906b22bbaf78d8a07d6d6b4593/src/app/components/ai-ui-host.ts
-->

---

# The flight ID makes the round trip

<div class="packet-route">
  <strong>Angular</strong>
  <div class="packet-track"><span v-click="1" class="packet">KQ-312</span></div>
  <strong>Server</strong>
</div>

<div v-click="2" class="scene-grid balanced vspace">
  <div class="notice"><h2>Loading seats…</h2><p>Keep Asha’s choice visible while the request runs.</p></div>
  <div class="notice"><h2>Check the current results</h2><p>Is KQ-312 part of this traveller’s latest search?</p></div>
</div>

<p v-click="3" class="source-label">After the check, the next reply contains the seat map for the same flight.</p>

<!--
19–28. [Click 1] Follow KQ-312 over the boundary. [Click 2] The UI disables duplicate submissions while pending. The server checks the current search. These are different responsibilities. [Click 3] Follow KQ-312 back in a validated response. The upcoming replay illustrates both checks on saved data.
-->

---

# How the next reply updates the screen

<div class="scene-grid balanced">
  <div class="stack">
    <span class="label">Reply after View seats</span>
    <pre class="code-box compact"><code>"kind": "component",
"instruction": {
  "component": "SeatMapCard",
  "props": {
    "flightId": <mark>"KQ-312"</mark>,
    …
  }
}</code></pre>
    <p class="source-label">Excerpt from the saved seat-map reply.</p>
  </div>
  <div class="stack">
    <div v-click="1" class="notice"><h2>Check the reply</h2><p>Validate the fields and match the flight ID to the current selection.</p></div>
    <div v-click="2" class="notice"><h2>Update the view</h2><p>Resolve SeatMapCard through the registry. A text reply goes to chat.</p></div>
  </div>
</div>

<!--
28–32. Asha’s View seats action supplies the flight ID to the next turn. The server reads it after checking the current set of results. [Click 1] When the next reply arrives, the app validates it and checks that it still belongs to the current choice. Keep the selection in app state so a reply from an older choice can be ignored. [Click 2] For a component reply use the same registry and input binding as Session 2, then replace the comparison with the seat map. Text can go to the chat without replacing the current card. Keep the selected flight visible on a failed request.
-->

---

# Asha opens the seat map

<FlightReplay />

<!--
32–37. Click View seats on KQ-312. Point out Loading seats while the buttons are disabled, then the visible selected fare and the seat map. Use Back to results, then Try a stale flight, and ask where the selection should stop. Both fare rows have valid sample seat maps in this replay. The interaction uses local saved responses.
-->

---

# A stale result and a failed request

<div class="scene-grid balanced">
  <div class="notice notice-error">
    <span class="label">Stale flight ID</span>
    <h2>That flight is no longer in your results</h2>
    <p>Search again to see the current flights.</p>
  </div>
  <div v-click="1" class="notice notice-error">
    <span class="label">Network failure</span>
    <h2>We couldn’t load seats for KQ-312</h2>
    <p>Your flight is still selected. Try again.</p>
  </div>
</div>

<!--
37–45. Ask in chat which error can be retried with the same flight. [Click 1] Preserve the selected flight after a failed request. A stale ID needs fresh results. Back up to the interactive slide and run Simulate a network error, then Try again. The replay fails once and then returns the fixture. Let participants find the difference between conversation history and the app’s selected flight.
-->

---
layout: center
---

<ThankYou />

<!--
45–53. Ask where the app should check that the flight still belongs to the current results.
53–58. Thank everyone for joining and take questions. Then preview the next session.
-->

---
clicks: 2
---

<SessionOutro :part="3" title="Exploring JSON Render, A2UI, safety guardrails, and production readiness" />

<!--
58–60. Play the two representations of the same choice. Start with the workshop event, then replay View seats through A2UI. Follow the ID in the outbound message and show the update to the flights surface. Invite people to predict which checks stay the same.
Leave the seat map visible for the recap in Session 4.
-->
