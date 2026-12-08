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
00–01. I’m Maina Wycliffe from Garatropic, and I’m an Angular GDE. Across four sessions we’ll follow one flight search. Today we’ll see what the assistant sends, what Angular needs to show the results, and how a click leads to a seat map. The demo uses saved replies and sample fares.
-->

---

# What, when, and how

<div class="response-examples session-agenda">
  <section class="notice">
    <span class="label"><span class="i-ph-chat-circle-text" aria-hidden="true"></span> What</span>
    <h2>What is generative UI?</h2>
    <p>The app can use a model’s reply to choose and fill a component.</p>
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
01–02. Use Asha’s search to show when a text reply is enough, when a card helps, and what Angular needs to render it.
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
10–12. Ask what Asha needed at each moment. [Click 1] Draw the curve. A line of text can ask for a date. A card can help her compare fares and pick a flight. [Click 2] Point to the few controls that help her decide. The curve is a teaching sketch. Chen et al. compared generative interfaces with chat across several tasks.

Source: https://aclanthology.org/2026.findings-acl.74/
Visual reference: the two-click curve from the DevFest Kisumu deck.
-->

---

# Why Asha picks 10:40

<div class="scene-grid reversed">
  <SeatMap />
  <div class="stack">
    <h2>Asha’s choice</h2>
    <p class="subtitle">KQ-312 · 10:40 departure</p>
    <p>It’s under budget and gives her more time to get to the airport.</p>
  </div>
</div>

<!--
12–13. Asha chooses the later flight even though it costs more. The map lets her see what’s available before she makes another choice.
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

<p class="subtitle">The reply has fields the app expects, like a flight ID and a numeric fare.</p>

<FlowStrip class="overview-flow" :steps="['Request', 'Assistant', 'Structured reply', 'Angular card', 'User action']"
  :details="['Route, date, budget', 'Prepares a reply', 'Component name and inputs', 'Shows the flight data', 'Sends the flight ID']"
  :active="2" animate />

<p v-click="4" class="flow-return"><span aria-hidden="true">←</span> View seats sends the selected flight ID back for the next reply.</p>

<p v-click="3" class="question">JSON gives the app named values it can validate, compare, and pass to a component.</p>

<!--
13–16. Start with the search. [Click 1] The assistant prepares a reply. [Click 2] JSON keeps each flight’s ID and fare in fields the app can check. [Click 3] Angular passes those fields to a component it knows. [Click 4] The app sends the action and flight ID back for the next reply.
-->

---
clicks: 6
---

# From a prompt to a seat map

<ResponseWalkthrough />

<!--
16–20. Start the animation after Asha gives her travel date. Follow the component name and fares into the card. When Asha clicks View seats, follow KQ-312 through the action and the seat-map reply. The app checks that the reply is for the flight she chose. Advance one step at a time with the right arrow, or use Pause during playback. The walkthrough replays saved replies.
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
    <h2>Send a message</h2>
    <div class="notice"><p>“Show seats for flight KQ-312.”</p></div>
  </li>
</ol>

<p v-click="2" class="source-label">The server checks the flight ID. It can look up seats directly or send the verified choice to the model for a follow-up.</p>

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
    <p>A chart makes spending easier to compare.</p>
  </section>
  <section v-click="1" class="response-example">
    <h2>Change the search</h2>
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

<p v-click="2" class="source-label">The app can use a component to show data, collect a choice, or both.</p>

<!--
22–24. A chart helps someone spot a pattern. [Click 1] A time filter changes the next search. [Click 2] A review card lets someone decide whether to approve a draft. The server still checks who can approve it. Now let’s look at how the app knows which component to use.
-->

---
clicks: 1
---

# The component catalog in action

<p class="subtitle">The reply names a component. Try View seats to see what comes back.</p>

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

<p class="source-label">The component reply shows selected fields. The saved reply also includes the route, date, and flight details.</p>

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
  <p v-click.hide="1">The app checks <code>inputs.flights</code> before passing the array to the card.</p>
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

<p class="label">Example 2 · November shop expenses</p>

<p class="subtitle">The same pattern works with an array of expenses.</p>

<ExpenseBreakdown />

<!--
30–32. The flight card took an array of flights. This chart takes an array of expenses. Compare the same amounts in Markdown and in the chart. [Click 1] Show the component name and amounts in JSON. [Click 2] Match expenses to the Angular input, then choose a category. Highlighting a slice stays local. Both examples work because the amounts are numbers.
-->

---

# Keep prices as numbers

<div class="scene-grid payload-grid">
  <div class="stack">
    <span class="label">One flight in the saved reply</span>
    <pre class="code-box reply-json"><code>{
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
32–33. The chart could calculate shares because the amounts were numbers. Back in Asha’s search, point to 6800. [Click 1] Show how the card formats it as KSh 6,800. [Click 2] Explain that the app can compare the original number to her budget before it formats the price.
-->

---

# The flight schema in Zod

<div class="scene-grid balanced">
  <div class="stack">
    <span class="label">The schema for one flight</span>
    <pre class="code-box compact flight-schema"><code>const flight = z.object({
  id: z.string(),
  airline: z.string(),
  <mark>price: z.number().nonnegative(),</mark>
  departureTime: z.string(),
  arrivalTime: z.string(),
  durationMinutes: z.number(),
  recommended: z.boolean().optional(),
})</code></pre>
  </div>
  <div class="stack">
    <div v-click="1" class="stack">
      <span class="label">Check the parsed reply</span>
      <pre class="code-box reply-json"><code>flightSearchResponse.safeParse(reply)</code></pre>
      <p>Zod checks the fields and types for each flight.</p>
    </div>
    <div v-click="2" class="notice">
      <h2>KSh 8,400 passes the schema</h2>
      <p>It’s a valid price. It’s over Asha’s KSh 8,000 budget.</p>
    </div>
  </div>
</div>

<p class="source-label">Workshop schema · The full response also checks the reply type and component name.</p>

<!--
33–39. Point to price in the flight schema. Ask what happens if the reply contains the string KSh 6,800. [Click 1] Parse the JSON and check the result with Zod. [Click 2] A fare of 8400 is valid data. It’s KSh 400 over Asha’s limit, so the separate budget check fails.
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
39–48. Ask for predictions. Enter each example and select Check the reply. The lab changes one fare in a copy of the saved reply. The budget check uses Asha’s original request. [Click 1] Reveal the answers. If there’s time, try 8000. It passes the schema and fails the budget check because Asha asked for a fare under KSh 8,000.
-->

---

# Save the checked reply for Session 2

<div class="scene-grid payload-grid">
  <div class="stack">
    <span class="label">Saved response</span>
    <pre class="code-box"><code>flight-search.json</code></pre>
    <span class="status status-pass">Schema and budget pass</span>
  </div>
  <FlightCard />
</div>

<!--
48–53. Return to the two fares from Asha’s search. They pass both checks. We’ll start Session 2 with this same file and use it to build the card in Angular.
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
