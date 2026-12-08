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

# Run the interaction demo

Open [Interaction loop](http://localhost:3050/#interaction) in the same app. Search for **18 December 2026** and choose **View seats** on the 10:40 flight.

<div class="notice vspace">
  <h2>Keep the message trace visible</h2>
  <p>Follow KQ-312 from the click to the action, then into the seat-map reply.</p>
</div>

<p class="source-label"><a href="https://github.com/garatropic/conference-talks/tree/main/slides/angular-agentic-ui#angular-demo">Workshop source and setup</a></p>

<!--
05–10. Open the Interaction loop tab. Run the successful path once before showing any code. Keep the app and editor in adjacent windows where possible. Point out that the sample app contains one search date and a local request helper. Session 2’s README gives the install and run commands.
-->

---
class: workshop-code
---

# Apply the date on submit

<p class="label">renderer/interaction-demo.ts</p>

<<< @/renderer/interaction-demo.ts#submit-date ts

Change the date field. The results update when you press **Search**.

<!--
10–17. Change the date to 19 December and pause before submitting. The currently displayed flights still belong to the submitted search. Press Search, observe the no-flights message, then return to 18 December. Follow draftDate and submittedDate in the editor. Search also starts a new search ID, even when the user submits the same date again.
-->

---
class: workshop-code
---

# Emit the clicked flight ID

<p class="label">renderer/views/flight-row.ts</p>

<<< @/renderer/views/flight-row.ts#row-api ts
<<< @/renderer/views/flight-row.ts#emit-selection html

<!--
17–21. Point to the input for the flight and the output for the selection. The output carries the ID of the clicked flight.
-->

---
class: workshop-code
---

# Handle the selection in the card

<p class="label">renderer/views/flight-comparison-card.ts</p>

<<< @/renderer/views/flight-comparison-card.ts#handle-selection html
<<< @/renderer/views/flight-comparison-card.ts#card-output ts

Click each row once. The handler receives a different flight ID for each row.

<!--
21–24. The comparison card receives the row output and emits its own flightSelected output. Show the template binding (flightSelected)="viewSeats($event)" in interaction-demo.ts. Session 2 connects the same output with outputBinding when it mounts the card dynamically.
-->

---
class: workshop-code
---

# Record the action while loading

<p class="label">renderer/interaction-demo.ts</p>

<<< @/renderer/interaction-demo.ts#start-selection ts

Click **View seats** and find the flight ID and search ID in the trace.

<!--
24–30. Pause while loading. The query is identified by searchId and the selection by flightId. The loading check suppresses a duplicate request in the current search and the row disables its button. Keep Search available so the traveller can submit a different search while seats are loading.
-->

---
class: workshop-code
---

# Check the current flights

<p class="label">renderer/seat-gateway.ts · Try stale ID in the demo</p>

<<< @/renderer/seat-gateway.ts#request-seats ts

<!--
30–36. Invoke Try stale ID and follow KQ-999 through the trace. The gateway is a local stand-in for the server. A production server looks up the traveller’s active search itself and checks that the selected ID belongs there before fetching seats.
-->

---
class: workshop-code
---

# Ignore a reply from an earlier search

<p class="label">renderer/interaction-demo.ts</p>

<<< @/renderer/interaction-demo.ts#current-selection ts

Submit a new search while seats are loading. The old seat map stays out of the new results.

<!--
36–42. If needed, raise seatDelayMs in seat-gateway.ts to 3000 so the audience can see the race. Start loading seats and immediately press Search. An old response fails the current-action check even if the new search uses the same date. Show the app state after the old request would have finished.
-->

---
class: workshop-code
---

# Read the reply before changing the view

<p class="label">renderer/interaction-demo.ts</p>

<<< @/renderer/interaction-demo.ts#validate-seat-reply ts

Select **Fail next seat request**, click the later flight, then **Try again**.

<!--
42–48. Name the two checks. The payload must be a seat-map reply and its flight ID must match the action. The ready branch renders SeatMapCard with the returned inputs. In the failed branch, Try again uses the same selected ID and starts a new request. A stale ID goes through a fresh search.
-->

---

# Your turn · Race the reply

<div class="scene-grid balanced workshop-task">
  <div class="stack">
    <h2>Create the race</h2>
    <ol>
      <li>Set <code>seatDelayMs</code> to <code>3000</code> in <code>renderer/seat-gateway.ts</code>.</li>
      <li>Select KQ-312, then press <strong>Search</strong> while seats are loading.</li>
      <li>After the old request finishes, choose the other flight.</li>
    </ol>
  </div>
  <div class="notice"><h2>Check your work</h2><p>The old seat map stays out of the new search. The second choice opens the seat map for JM-204.</p></div>
</div>

<!--
48–55. Let attendees work through the race and check the trace. Restore the delay at the end. The next slide provides an in-deck fallback for the success, stale ID, and retry paths if the live Angular app is unavailable.
-->

---

# Replay a seat selection

<FlightReplay />

<!--
Optional in-deck fallback. Run View seats, Try a stale flight, or Simulate a network error. The separate Angular interaction demo is where attendees can change the code and test an in-flight search.
-->

---
layout: center
---

<ThankYou :part="3" />

<!--
55–58. Take questions about date submission, duplicate clicks, stale IDs, and late responses.
-->

---
clicks: 2
---

<SessionOutro :part="3" title="Exploring JSON Render, A2UI, safety guardrails, and production readiness" />

<!--
58–60. Play the two representations of the same choice. Follow KQ-312 from the workshop action into the A2UI action and update to the flights surface.
-->
