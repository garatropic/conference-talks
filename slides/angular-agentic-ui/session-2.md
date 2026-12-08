---
theme: default
layout: default
colorSchema: light
title: Dynamically rendering structured payloads as Angular components
author: Maina Wycliffe
info: Agentic UI with Angular · Session 2 of 4
aspectRatio: 16/9
canvasWidth: 980
transition: none
seoMeta:
  ogImage: cover-02.jpg
fonts:
  provider: none
  sans: Arial
  mono: Menlo
---

<SeriesCover :part="2" title="Dynamically rendering structured payloads as Angular components" />

<!--
00–02. Asha asked for morning flights under KSh 8,000 and supplied a date. The previous session ended with a saved structured reply. Today we start with the same file and work toward a visible card.
-->

---

# Recap

<div class="scene-grid payload-grid">
  <div class="stack">
    <dl class="session-recap">
      <dt>Asha’s request</dt>
      <dd>A morning flight to Mombasa for under KSh 8,000.</dd>
      <dt>The reply</dt>
      <dd>The assistant returned two fares as named JSON fields.</dd>
      <dt>Where we stopped</dt>
      <dd>We checked the schema and the budget, then saved the reply.</dd>
    </dl>
  </div>
  <FlightCard />
</div>

<p class="source-label">Today’s starting point · flight-search.json</p>

<!--
02–05. Recap the missing travel date, the two fares, and the type and budget checks. The card is the same view from Session 1. Explain that anyone can start today from the saved JSON.
-->

---

# From text or Markdown to a card

<div class="scene-grid payload-grid">
  <div class="stack">
    <span class="label">Markdown reply</span>
    <div class="notice">
      <p>Both flights fit your budget.</p>
      <ul>
        <li>Jambojet · 08:10 · KSh 6,800</li>
        <li>Kenya Airways · 10:40 · KSh 7,850</li>
      </ul>
    </div>
  </div>
  <div v-click="1"><FlightCard /></div>
</div>

<p v-click="2" class="question vspace">For a card, ask for the component name and its data. Angular checks the reply and passes the data to the component.</p>

<!--
05–07. The same two flights read well as a Markdown list. [Click 1] Show them in a card where Asha can compare each row and see an action next to it. [Click 2] The model sends a known component name and separate data fields when the task calls for a card. The app can still show text or Markdown in chat.
-->

---

# Which months went over budget?

<ExpenseComparison />

<p class="source-label">Sample shop expenses · The table and the chart use the same six values.</p>

<!--
07–10. Give attendees a few seconds to find the months by scanning the Markdown table. [Click 1] Reveal a chart component with the same numbers. Trace the dashed budget line. [Click 2] Highlight April and May and read out the amounts over budget. Use the table to look up an exact value and the chart to see the pattern. The chart takes months and numeric expenses as inputs, just as the flight component takes numeric fares.
-->

---

# The app checks the reply as it arrives

<p class="subtitle">Validate the reply before passing its data to a component.</p>

<FlowStrip :steps="['Raw JSON', 'Runtime check', 'Component data']"
  :details="['Read the reply', 'safeParse', 'Continue on success']"
  :active="1" animate />

<p v-click="2" class="source-label">An HttpClient generic gives a compile-time type. Parsing checks the received value.</p>

<!--
10–13. [Click 1] Show the runtime check. [Click 2] Continue with parsed data. A typed HttpClient response helps the rest of the TypeScript code compile. It does not validate the response at runtime. Ask which check would catch a string where price should be numeric.

Source: https://angular.dev/guide/http/making-requests
-->

---

# An ordinary Angular card

<div class="scene-grid payload-grid">
  <div class="stack">
    <span class="label">One input on the component</span>
    <pre class="code-box compact"><code>flights = input.required&lt;
  Flight[]
&gt;();</code></pre>
    <p v-click="2" class="source-label">The template renders each flight. The view formats its fare.</p>
  </div>
  <div v-click="1"><FlightCard :buttons="false" /></div>
</div>

<!--
13–22. Start from a normal Angular component. Assume the other route inputs exist. [Click 1] Supply the two known flights as typed inputs. [Click 2] Point to the template’s responsibility for presenting the fare. If doing a live walkthrough, show the pinned flight component and keep the saved response on hand.

Source: https://angular.dev/guide/components/inputs
-->

---

# The number and its display label

<div class="scene-grid payload-grid">
  <div class="stack">
    <pre class="code-box"><code><mark>"price": 6800</mark></code></pre>
    <div v-click="1" class="notice"><h2>KSh 6,800</h2><p>The label Asha sees</p></div>
  </div>
  <FlightCard highlighted="JM-204" :buttons="false" />
</div>

<!--
22–27. [Click 1] Make the connection between numeric price and its visible label. Ask what happens to sorting if we pass formatted strings instead. Keep the price numeric in the saved reply.
-->

---

# The app chooses an approved component

<div class="scene-grid reversed">
  <div class="stack">
    <div class="code-step"><code>FlightComparisonCard</code><p>The name in the reply</p></div>
    <div v-click="1" class="code-step"><code>registry[component]</code><p>The Angular class in the app</p></div>
    <div v-click="2" class="code-step"><code>NgComponentOutlet</code><p>The outlet renders the class with its inputs</p></div>
  </div>
  <div v-click="2" class="notice"><h2>Component data</h2><p>The app supplies the typed properties to a component it owns.</p></div>
</div>

<!--
27–36. [Click 1] Match the name to the app-owned component. [Click 2] Show that Angular mounts the class and passes parsed data as inputs. Teach the small registry as a map from a key to a component the app already ships.

Source: https://angular.dev/guide/components/programmatic-rendering
-->

---

# What if Angular doesn’t know that card?

<ComponentLab />

<!--
36–45. Pause for chat. Press Check for FlightTimeline or [Click 1] reveal the fallback. The workshop schema can reject an unknown name while parsing. The app can also receive an otherwise supported name that its current renderer cannot mount. In either case give the traveller a readable recovery path. Restore FlightComparisonCard and press Check again. In the separate Angular demo at localhost:3050/#dynamic, switch between Flight reply, Text reply, and Unknown component to see the same paths using Angular.
-->

---
layout: center
---

<ThankYou />

<!--
45–53. Ask which fields helped Asha choose.
53–58. Thank everyone for joining and take questions. Then preview the next session.
-->

---
clicks: 2
---

<SessionOutro :part="2" title="Capturing user interactions and feeding state back into the AI loop" />

<!--
58–60. Play the animation and follow KQ-312 from the click to the returned seat map. The next session shows how the app listens to the event, checks the selection, and handles a failed request.
Leave the seat map visible as you close.
-->
