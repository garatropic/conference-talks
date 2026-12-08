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

<ConversationPair>
  <template #text><ChatScene /></template>
  <template #ui><ChatScene /></template>
</ConversationPair>

<p v-click="2" class="source-label">A short question gets the missing date in both chats.</p>

<!--
02–06. Both assistants receive Asha’s same request. Give attendees about 20 seconds to guess what’s missing. [Click 1] Reveal both assistants asking for the date in text. [Click 2] Reveal Asha’s date in both chats. A short question gives her a clear next step here.
-->

---
clicks: 3
---

# Two flights, one choice

<FlightComparisonReply />

<!--
06–10. Keep the two chats in sync. [Click 1] Compare the same flights as a text list and as a card. [Click 2] Follow Asha’s 10:40 choice on both sides. She types the request on the left and clicks View seats on the right. [Click 3] Bring both chats to the latest turn and compare the same seat availability as text and as a map. You can also click either View seats button at step 1 or 2, then use Back to flights to try the other option. The replay uses saved data.

Visual reference: the chat-to-card reveal from the DevFest Kisumu deck.
-->

---

# How much UI is enough?

<UiTradeoffCurve />

<!--
10–12. Ask what Asha needed at each moment. [Click 1] Draw the curve. A question about a missing date can be a line of text. Comparing two fares and choosing one might benefit from a card. [Click 2] Reveal the sweet spot and the three benefits from her search. This curve is a teaching sketch. Chen et al. compare generative interfaces and chat across tasks, and the sketch has no measured values.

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

# From a click to model input

<p class="subtitle">Each model API accepts specific input types. Some models accept images or audio alongside text.</p>

<ol class="flow-strip model-input-flow" style="--steps: 3">
  <li>
    <span class="label">Angular</span>
    <h2>Asha clicks</h2>
    <div class="notice"><strong>KQ-312</strong><p>Kenya Airways<br>10:40 departure</p><span class="flight-button example-button">View seats</span></div>
  </li>
  <li v-click="1">
    <span class="flow-arrow" aria-hidden="true">→</span>
    <span class="label">App event</span>
    <h2>Capture the choice</h2>
    <pre class="code-box reply-json"><code>{
  "type": "FLIGHT_SELECTED",
  "flightId": "KQ-312"
}</code></pre>
  </li>
  <li v-click="2" class="flow-current">
    <span class="flow-arrow" aria-hidden="true">→</span>
    <span class="label">Model input · text</span>
    <h2>Send the intent</h2>
    <div class="notice"><p>“Show seats for flight KQ-312.”</p></div>
  </li>
</ol>

<p v-click="2" class="source-label">The server validates the flight ID. If the model needs to continue the conversation, send the verified choice as text.</p>

<!--
20–22. Ask what the model needs to know about the click. [Click 1] Angular’s flightSelected output gives the app KQ-312, and the app sends a small event. The server checks that the flight belongs to Asha’s search. [Click 2] When the assistant needs another model turn, the server can turn that event into a user message. A simple seat lookup can go straight to the flight service. The workshop app plays saved replies locally.

Source: https://ai.google.dev/gemini-api/docs/get-started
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
22–24. Start with a spending chart. It helps someone spot a pattern. [Click 1] Show a filter that changes the next request. [Click 2] Show a review card that keeps a person in charge of the decision. These are example interfaces. The app owns its catalog and the server checks permissions for an approval. A2UI provides messages for describing and updating a view and for sending a user action back. Sessions 2–4 build those pieces out.

Source: https://a2ui.org/guides/client-integration/
-->

---
clicks: 1
---

# The component catalog in action

<p class="subtitle">The JSON names a component and supplies its inputs. The card emits an output when Asha selects a flight.</p>

<ComponentCatalogTeaser />

<!--
24–25. Point to the two entries in the component catalog. Read the name and numeric price in the JSON excerpt, then point to the matching card. Click View seats. The card’s output carries the flight ID. The saved reply names SeatMapCard and supplies its inputs. The right arrow shows the KQ-312 example for the click-step PDF. Session 2 shows the Angular implementation, and Session 4 compares it with an A2UI catalog.
-->

---

# Text and component replies

<div class="scene-grid balanced">
  <div class="stack">
    <span class="label">The assistant asks for the date</span>
    <pre class="code-box reply-json"><code>{
  "kind": "text",
  "text": "What date are you travelling?"
}</code></pre>
  </div>
  <div v-click="1" class="stack">
    <span class="label">The assistant describes a comparison card</span>
    <pre class="code-box reply-json"><code>{
  "kind": "component",
  "instruction": {
    "component": "FlightComparisonCard",
    "message": "Both flights fit your budget.",
    "inputs": {
      "flights": [
        { "id": "JM-204", "price": 6800 },
        { "id": "KQ-312", "price": 7850 }
      ]
    }
  }
}</code></pre>
  </div>
</div>

<p class="source-label">Excerpts from the demo’s response format. Payloads shortened for the slide.</p>

<!--
25–28. The response envelope can carry a text reply or a component instruction. [Click 1] A card reply contains a message alongside the data and component name. Use fixtures/ask-date.json and fixtures/flight-search.json for the exact machine-readable versions.

Workshop schema: fixtures/contract.ts
-->

---
class: workshop-code component-walkthrough
clicks: 2
---

# What an Angular component would look like

<p class="label"><a href="https://github.com/garatropic/conference-talks/blob/main/slides/angular-agentic-ui/renderer/examples/flight-comparison-card.ts">Example 1 · Flight comparison</a></p>

<<< @/renderer/examples/flight-comparison-card.ts#component-example ts {11|3-6|4,12}{at:1}

<div class="notice component-steps" aria-live="polite">
  <p v-click.hide="1">The app validates <code>inputs.flights</code> before binding it as <code>Flight[]</code>.</p>
  <p v-click="[1, 2]">Each button is tied to a flight ID from the validated reply.</p>
  <p v-click="2">The app turns the selected flight ID into a <code>FLIGHT_SELECTED</code> action.</p>
</div>

<!--
28–30. Use this small component to trace the same interaction as the full demo. Match inputs.flights in the previous slide’s JSON to input.required<Flight[]>(). The reply fixture supplies two flight objects and Zod validates them before the app binds that input. [Click 1] Follow KQ-312 into the button created for that flight. [Click 2] Follow its ID through flightSelected. The demo app converts that ID into FLIGHT_SELECTED. Session 2 shows the runtime binding. Session 3 checks the action against the current search before showing the next reply.
-->

---
clicks: 2
---

# Where did the money go?

<p class="label">Example 2 · Shop expenses</p>

<p class="subtitle">A shop owner asks where KSh 120,000 went in November.</p>

<ExpenseBreakdown />

<!--
30–32. Compare the Markdown reply with the chart. Both use the same sample expenses. [Click 1] Show the structured reply. The app checks each amount and maps the component name through its catalog. [Click 2] Trace the expenses array into the Angular input and show how it is used to calculate the slices. Choose another category and read out its amount. That selection stays local until the user asks for a follow-up.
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
32–33. Point to flight ID, time, and price in order. [Click 1] Show the row they become. The saved reply includes airline, arrival time, and duration. [Click 2] A number lets the app compare or format the price without parsing the display label.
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
33–39. Show the flight item schema from fixtures/contract.ts. Point to price and ask what happens if the reply contains the string KSh 6,800. [Click 1] Use the response schema to parse the incoming data. It checks the reply type, component name, and each flight. [Click 2] A numeric 8400 passes the schema, but is KSh 400 over Asha’s limit. The next slide tries both checks directly.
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
39–48. Pause for predictions before clicking. For the live version, type each example into the field and press Check the reply. The lab changes one price in a copy of the saved response and runs Zod; the budget check uses the original request. [Click 1] Reveal the three answers for the recording and PDF. Attendees can also download the fixture and inspect it during the practice block.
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
48–53. Run an optional practice: use the local lab or copy the saved fixture and ask what changes if one price is a string. If people work only in chat, take their predictions and answer on screen. Return to the original fixture before ending.
Session 2 opens with the same fixture and comparison card in its recap.
-->

---
layout: center
---

<ThankYou :part="1" />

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
