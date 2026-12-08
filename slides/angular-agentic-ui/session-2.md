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

# Run the workshop app

```sh
cd slides/angular-agentic-ui/renderer
npm ci
npm run dev -- --port 3050
```

Open [Dynamic components](http://localhost:3050/#dynamic). Click **Flight reply** and find the two fares in the card and message trace.

<p class="source-label"><a href="https://github.com/garatropic/conference-talks/tree/main/slides/angular-agentic-ui#angular-demo">Workshop source and setup</a> · Node.js 24</p>

<!--
05–09. Share the app and editor. Allow a few minutes for people to start the local server. The app runs with saved data and requires no model key. Point out Asha’s later KQ-312 option before showing the sources.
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
09–13. The same two flights read well as a Markdown list. [Click 1] Show them in a card where Asha can compare each row and see an action next to it. [Click 2] The model sends a known component name and separate data fields when the task calls for a card. The app can still show text or Markdown in chat.
-->

---

# Which months went over budget?

<ExpenseComparison />

<p class="source-label">Sample shop expenses · The table and the chart use the same six values.</p>

<!--
13–17. Give attendees a few seconds to find the months by scanning the Markdown table. [Click 1] Reveal a chart component with the same numbers. Trace the dashed budget line. [Click 2] Highlight April and May and read out the amounts over budget. Use the table to look up an exact value and the chart to see the pattern. The chart takes months and numeric expenses as inputs, just as the flight component takes numeric fares.
-->

---
class: workshop-code
---

# Make the fare a number

<p class="label">fixtures/contract.ts</p>

<<< @/fixtures/contract.ts#flight-shape ts

Click **Invalid fare** in the demo. Find the value that rejects the reply.

<!--
17–25. Open fixtures/contract.ts in the editor. Ask what happens to price when the value is the display string KSh 6,800. Click Invalid fare and point to the rejected value in the trace. The Zod check runs on received data. An HttpClient generic gives the caller a TypeScript type at compile time. Show the original Flight reply again.

Sources: https://angular.dev/guide/http/making-requests
-->

---
class: workshop-code
---

# Register the components

<p class="label">renderer/dynamic-demo.ts · Registry</p>

<<< @/renderer/dynamic-demo.ts#component-registry ts

Use the names in the reply as registry keys and Angular component classes as values.

<!--
25–29. Locate FlightComparisonCard in the trace. Find that key in the registry and show the Angular class it points to.
-->

---
class: workshop-code
---

# Resolve the component name

<p class="label">renderer/dynamic-demo.ts · Parse and resolve</p>

<<< @/renderer/dynamic-demo.ts#parse-flight-reply ts

<!--
29–33. Follow FlightComparisonCard through the parsed instruction and registry. Use Text reply and compare where execution returns. Unknown component exercises the same fallback path as an invalid price.
-->

---
class: workshop-code
---

# Declare the card inputs

<p class="label">renderer/views/flight-comparison-card.ts</p>

<<< @/renderer/views/flight-comparison-card.ts#card-inputs ts

<!--
33–36. Match the names inside the JSON inputs object to the Angular inputs. Follow the flights array through the signal input into the row template. The browser receives 6800 and the row formats it for display.
-->

---
class: workshop-code
---

# Mount the card and wire the event

<p class="label">renderer/dynamic-demo.ts</p>

<<< @/renderer/dynamic-demo.ts#bind-component ts

<!--
36–40. Show the known class and its validated inputs. The app connects the flightSelected output to a handler using outputBinding. Click View seats and read the outgoing action. Angular removes the old component when the next reply arrives.

Sources: https://angular.dev/guide/components/programmatic-rendering
https://angular.dev/guide/components/inputs
-->

---

# Demo the fallback

<ComponentLab />

<!--
40–45. Use the running Angular app. Click Flight reply, Text reply, Unknown component, and Invalid fare in that order. For each click, ask the audience to point to the relevant field in the trace and predict the view. If screen sharing stalls, use this slide’s Check button or advance once to show the fallback.
-->

---

# Your turn · Fix the fare

<div class="scene-grid balanced workshop-task">
  <div class="stack">
    <h2>Edit the reply</h2>
    <ol>
      <li>Open <code>renderer/dynamic-demo.ts</code>.</li>
      <li>In <code>invalidFareReply</code>, change <code>'KSh 6,800'</code> to <code>6800</code>.</li>
      <li>Save, then click <strong>Invalid fare</strong> again.</li>
    </ol>
  </div>
  <div class="notice">
    <h2>Check your work</h2>
    <p>The card shows both flights. The trace shows <code>6800</code> and the card shows <strong>KSh 6,800</strong>.</p>
  </div>
</div>

<!--
45–54. Give attendees time to edit the local example. On screen, make the same change and verify it through the normal UI. Restore the string after the exercise so the fallback remains available. If the card is blank, check the browser console and that the FlightComparisonCard name matches the registry.
-->

---
layout: center
---

<ThankYou :part="2" />

<!--
54–58. Take questions about the runtime boundary, the registry, and Angular inputs.
-->

---
clicks: 2
---

<SessionOutro :part="2" title="Capturing user interactions and feeding state back into the AI loop" />

<!--
58–60. Play the animation and follow KQ-312 from the click to the returned seat map. Session 3 shows how the app listens to the event, checks the selection, and handles a failed request.
-->
