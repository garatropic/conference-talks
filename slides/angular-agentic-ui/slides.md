---
theme: default
layout: default
colorSchema: light
title: Generative UI fundamentals & generating structured AI responses
author: Maina Wycliffe
info: Agentic UI with Angular · Session 1 of 4
aspectRatio: 16/9
canvasWidth: 980
transition: none
seoMeta:
  ogImage: cover-01.jpg
fonts:
  provider: none
  sans: Arial
  mono: Menlo
---

<SeriesCover :part="1" title="Generative UI fundamentals & generating structured AI responses" />

<!--
00–02. I’m Maina Wycliffe from Garatropic, and I’m an Angular GDE. This is one story in four sessions. We’ll use the same fictional search and the same two saved fares so everyone sees the same result. We’ll finish the story at a seat map.
-->

---

# What, when, and how

<div class="response-examples session-agenda">
  <section class="notice">
    <span class="label"><span class="i-ph-chat-circle-text" aria-hidden="true"></span> What</span>
    <h2>What is generative UI?</h2>
    <p>An AI reply can include data the app uses to show a component.</p>
  </section>
  <section class="notice">
    <span class="label"><span class="i-ph-cards" aria-hidden="true"></span> When</span>
    <h2>When does a component help?</h2>
    <p>When someone needs to compare options or make a choice.</p>
  </section>
  <section class="notice">
    <span class="label"><span class="i-ph-brackets-curly" aria-hidden="true"></span> How</span>
    <h2>How does Angular know what to show?</h2>
    <p>The app checks the JSON reply and matches it to a component it knows.</p>
  </section>
</div>

<!--
00–02, after the introduction. Give the audience the three questions. We’ll use Asha’s search to see where a short reply is enough, where a card helps, and what Angular needs to turn the reply into that card.
-->

---

# Asha needs a flight

<div class="scene-grid balanced">
  <ChatScene opening />
  <div class="stack">
    <p class="question">What does the assistant still need to ask?</p>
    <div v-click="2" class="input-example"><span>Travel date</span><strong>Fri, 18 Dec 2026</strong></div>
  </div>
</div>

<!--
02–06. Give attendees about 20 seconds to answer in chat. [Click 1] Ask for the missing date. A short text reply does the job here. [Click 2] Asha supplies a date. Treat her words as user input. The illustrated field on the right names what the input provides. Session 3 will follow how a value gets submitted.
-->

---

# Two flights, one choice

<div class="scene-grid">
  <ChatScene comparison />
  <div v-click="1">
    <FlightComparisonReply />
  </div>
</div>

<!--
06–10. Ask people to find the departure times and fares in the text reply. [Click 1] Reveal the assistant’s other reply: a short message and a card that lets her act. [Click 2] Asha prefers the later flight because it gives her more time to get to the airport. Click View seats on KQ-312, then read the next assistant message above its seat map. Use Back to flights to compare the other option. This slide replays saved replies.

Visual reference: the chat-to-card reveal from the DevFest Kisumu deck.
-->

---

# How much UI is enough?

<UiTradeoffCurve />

<!--
10–12. Ask what Asha needed at each moment. [Click 1] Draw the curve. A question about a missing date can be a line of text. Comparing two fares and choosing one might benefit from a card. [Click 2] Reveal the illustrated sweet spot. Ask which fields and actions the flight card earns. This curve is a teaching sketch. Chen et al. compare generative interfaces and chat across tasks, and the sketch has no measured values.

Source: https://aclanthology.org/2026.findings-acl.74/
Visual reference: the two-click curve from the DevFest Kisumu deck.
-->

---

# A preview of the seat map

<div class="scene-grid reversed">
  <SeatMap />
  <div class="stack">
    <h2>Asha’s choice</h2>
    <p class="subtitle">KQ-312 · 10:40 departure</p>
    <p>We’ll build up to this view over the next three sessions.</p>
  </div>
</div>

<!--
12–13. Preview where Asha ends up. She can inspect sample seat availability. Today we’ll save the earlier comparison reply and use it to start Session 2.
-->

---
layout: center
---

<h1 class="interlude-title">But, How?</h1>

<!--
12–13, after the preview. Pause and ask how the app got from Asha’s message to that seat map. Advance to introduce structured replies.
-->

---

# What is structured data from an LLM?

<p class="subtitle">It’s a reply with fields the app expects, such as a flight ID as text and a fare as a number.</p>

<FlowStrip class="overview-flow" :steps="['Request', 'Assistant', 'Structured reply', 'Angular screen', 'Actions']"
  :details="['Route, date, budget', 'Generates a reply', 'Component name and data', 'Maps and renders', 'Sends a selection']"
  :active="2" animate />

<p v-click="4" class="flow-return"><span aria-hidden="true">←</span> View seats sends the selected flight ID back for the next reply.</p>

<p v-click="3" class="question">JSON gives the app named values it can validate, compare, and pass to a component.</p>

<!--
13–16. Start with the request. [Click 1] The language model generates the reply. [Click 2] Ask for fields such as an ID and a price using an agreed schema. [Click 3] Angular uses those fields to render an approved component. [Click 4] A real choice in the UI sends a named action and the flight ID back to the assistant. The next reply continues the conversation.
-->

---
clicks: 6
---

# From a prompt to a seat map

<ResponseWalkthrough />

<!--
16–20. Press Play animation for a continuous run, or use the right arrow to narrate the six moves. Start once Asha has supplied the travel date. The prompt goes to the server. The first reply returns a component name and data. Angular checks and maps it to the flight card. Asha clicks View seats for KQ-312. The server checks the selection and sends back a seat-map reply. The app uses the verified flight ID to update the same view. Pause or replay when an attendee asks about a step. The illustration replays saved responses locally.
-->

---

# What can an interactive reply do?

<div class="response-examples">
  <section class="response-example">
    <h2>Explore a result</h2>
    <div class="example-preview example-spend" aria-hidden="true">
      <div class="example-bars"><i></i><i></i><i></i></div>
      <span>Mar · Apr · May</span>
    </div>
    <p>A chart shows when expenses went over budget.</p>
  </section>
  <section v-click="1" class="response-example">
    <h2>Change an input</h2>
    <div class="example-preview example-control" aria-hidden="true">
      <span>Departure time</span><strong>Before noon</strong><b>Update results</b>
    </div>
    <p>A time filter lets the traveller run the search again.</p>
  </section>
  <section v-click="2" class="response-example">
    <h2>Review a draft</h2>
    <div class="example-preview example-control" aria-hidden="true">
      <span>Expense report</span><strong>Two receipts to review</strong><b>Approve report</b>
    </div>
    <p>A review card lets someone check the details before approving.</p>
  </section>
</div>

<p v-click="2" class="source-label">A2UI can describe these views and send user actions back for the next reply.</p>

<!--
20–22. Start with a spending chart. It helps someone spot a pattern. [Click 1] Show a filter that changes the next request. [Click 2] Show a review card that keeps a person in charge of the decision. These are example interfaces. The app owns its catalog and the server checks permissions for an approval. A2UI provides messages for describing and updating a view and for sending a user action back. Sessions 2–4 build those pieces out.

Source: https://a2ui.org/guides/client-integration/
-->

---
clicks: 1
---

# The component catalog in action

<p class="subtitle">The JSON names a component from the catalog and supplies its data.</p>

<ComponentCatalogTeaser />

<!--
22–25. Point to the two entries in the component catalog. Read the name and numeric price in the JSON excerpt, then point to the matching card. Click View seats. The saved reply names SeatMapCard and carries the selected flight ID. The lookup switches to the other component while the app stays on the same slide. The right arrow shows the KQ-312 example for the click-step PDF. The deck uses its own classroom format here. Session 2 shows the Angular implementation, and Session 4 compares it with an A2UI catalog.
-->

---

# Text and component replies

<div class="scene-grid balanced">
  <div class="stack">
    <span class="label">The assistant asks for the date</span>
    <pre class="code-box"><code>{
  "kind": "text",
  "text": "What date are you travelling?"
}</code></pre>
  </div>
  <div v-click="1" class="stack">
    <span class="label">The assistant describes a comparison card</span>
    <pre class="code-box compact"><code>{
  "kind": "component",
  "instruction": {
    "component":
      "FlightComparisonCard",
    "message":
      "Both flights fit your budget.",
    "props": { … }
  }
}</code></pre>
  </div>
</div>

<p class="source-label">Excerpts from the demo’s response format. Payloads shortened for the slide.</p>

<!--
25–28. The response envelope can carry a text reply or a component instruction. [Click 1] A card reply contains a message alongside the data and component name. Use fixtures/ask-date.json and fixtures/flight-search.json for the exact machine-readable versions.

Source: https://github.com/mainawycliffe/ng-a2ui/blob/bdb1b09253e6f9906b22bbaf78d8a07d6d6b4593/server/schema.ts
-->

---

# From one price to one label

<div class="scene-grid payload-grid">
  <div class="stack">
    <span class="label">One flight in the saved reply</span>
    <pre class="code-box"><code>{
  "id": "JM-204",
  "departureTime": "08:10 AM",
  <mark>"price": 6800</mark>
}</code></pre>
  </div>
  <div v-click="1">
    <FlightCard highlighted="JM-204" />
  </div>
</div>

<p v-click="2" class="source-label">The schema expects a number. The card adds the currency label.</p>

<!--
28–30. Point to flight ID, time, and price in order. [Click 1] Show the row they become. The saved reply includes airline, arrival time, and duration. [Click 2] A number lets the app compare or format the price without parsing the display label.
-->

---

# A server-driven flight card

<p class="subtitle">Asha searches for morning flights and gets two matches.</p>

<div class="scene-grid payload-grid">
  <div class="stack">
    <span class="label">A rule on the server</span>
    <div class="notice"><p>When there are matches, return a flight comparison card.</p></div>
    <div v-click="1" class="stack">
      <span class="label">The app’s custom JSON · excerpt</span>
      <pre class="code-box compact"><code>"component":
  "FlightComparisonCard",
"props": {
  "flights": [ … ]
}</code></pre>
    </div>
  </div>
  <div v-click="1">
    <FlightCard />
    <p class="story-caption">Angular looks up the card and renders it with the flight data.</p>
  </div>
</div>

<!--
30–32. Reuse Asha’s search to show a server-driven UI. This illustration uses a fixed server rule and the workshop’s custom response shape. [Click 1] The rule chooses a card, and the client already understands how to render that component. The server can choose a different supported card for a different state.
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
32–34. Use the same flight search to connect A2UI to server-driven UI. The app starts with a catalog it supports, and A2UI messages create the flights view and add its contents. [Click 1] Asha’s button press sends the flight ID in an action. [Click 2] The next message changes the same view to show seat availability after the server checks the choice. A2UI can carry a view authored in advance or generated at request time. The card on screen is an illustration. Session 4 opens the saved v1.0 messages and the pinned Angular renderer.

Sources: https://a2ui.org/concepts/overview/
https://a2ui.org/concepts/actions-and-functions/
Workshop example: fixtures/a2ui-v1.jsonl
-->

---

# The flight schema in Zod

<div class="scene-grid balanced">
  <div class="stack">
    <span class="label">The schema for one flight</span>
    <pre class="code-box compact flight-schema"><code>const flight = z.object({
  id: z.string(),
  airline: z.string(),
  <mark>price: z.number(),</mark>
  departureTime: z.string(),
  arrivalTime: z.string(),
  durationMinutes: z.number(),
  recommended: z.boolean().optional(),
})</code></pre>
  </div>
  <div class="stack">
    <div v-click="1" class="stack">
      <span class="label">Check the JSON reply</span>
      <pre class="code-box compact"><code>flightSearchResponse.safeParse(json)</code></pre>
      <p>The reply is checked against this schema for every flight.</p>
    </div>
    <div v-click="2" class="notice">
      <h2>KSh 8,400 passes the schema</h2>
      <p>It’s a number. Asha’s separate KSh 8,000 budget check still fails.</p>
    </div>
  </div>
</div>

<p class="source-label">Workshop schema · The full response also checks the reply type and component name.</p>

<!--
34–40. Show the flight item schema from fixtures/contract.ts. Point to price and ask what happens if the reply contains the string KSh 6,800. [Click 1] Use the response schema to parse the incoming data. It checks the reply type, component name, and each flight. [Click 2] A numeric 8400 passes the schema, but is KSh 400 over Asha’s limit. The next slide tries both checks directly.
-->

---

# Which check passes?

<div class="scene-grid balanced">
  <div class="stack">
    <p class="question">Try 6800, KSh 6,800, or 8400.</p>
    <p class="subtitle">Predict the schema result and the budget result in chat.</p>
  </div>
  <PayloadLab />
</div>

<div v-click="1" class="status-list vspace">
  <div><strong>6800</strong> · Schema and budget pass</div>
  <div><strong>“KSh 6,800”</strong> · Schema fails</div>
  <div><strong>8400</strong> · Schema passes and budget fails</div>
</div>

<!--
40–46. Pause for predictions before clicking. For the live version, type each example into the field and press Check the reply. The lab changes one price in a copy of the saved response and runs Zod; the budget check uses the original request. [Click 1] Reveal the three answers for the recording and PDF. Attendees can also download the fixture and inspect it during the practice block.
-->

---

# The reply Angular will receive

<div class="scene-grid payload-grid">
  <div class="stack">
    <span class="label">Saved response</span>
    <pre class="code-box"><code>flight-search.json</code></pre>
    <span class="status status-pass">Schema and budget pass</span>
  </div>
  <FlightCard />
</div>

<!--
46–53. Run an optional practice: use the local lab or copy the saved fixture and ask what changes if one price is a string. If people work only in chat, take their predictions and answer on screen. Return to the original fixture before ending.
Session 2 opens with the same fixture and comparison card in its recap.
-->

---
layout: center
---

<h1 class="interlude-title">Thank you</h1>

<!--
53–58. Thank everyone for joining and take questions. Then advance to the Session 2 preview.
-->

---
clicks: 2
---

<SessionOutro :part="1" title="Dynamically rendering structured payloads as Angular components" />

<!--
58–60. Play the animation or advance with the right arrow. Start from the checked reply, read the registry match, and show the rendered comparison. Introduce Session 2 and leave the card visible as you close.
-->
