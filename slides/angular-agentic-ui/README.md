# Agentic UI with Angular

Four 60-minute Slidev sessions for Angular developers, including Q&A. Asha compares two simulated flights from Nairobi to Mombasa, selects the later departure, and reaches its seat map. The decks replay saved responses locally. The flights, fares, and seat availability are sample data.

| Session | Published slides | Slidev source | Click-step PDF |
| --- | --- | --- | --- |
| 1. Generative UI fundamentals & generating structured AI responses | [Open Session 1](https://decks.mainawycliffe.dev/angular-agentic-ui-01/) | [slides.md](slides.md) | [Session 1 PDF](../../output/pdf/angular-agentic-ui-01.pdf) |
| 2. Dynamically rendering structured payloads as Angular components | [Open Session 2](https://decks.mainawycliffe.dev/angular-agentic-ui-02/) | [session-2.md](session-2.md) | [Session 2 PDF](../../output/pdf/angular-agentic-ui-02.pdf) |
| 3. Capturing user interactions and feeding state back into the AI loop | [Open Session 3](https://decks.mainawycliffe.dev/angular-agentic-ui-03/) | [session-3.md](session-3.md) | [Session 3 PDF](../../output/pdf/angular-agentic-ui-03.pdf) |
| 4. Exploring JSON Render, A2UI, safety guardrails, and production readiness | [Open Session 4](https://decks.mainawycliffe.dev/angular-agentic-ui-04/) | [session-4.md](session-4.md) | [Session 4 PDF](../../output/pdf/angular-agentic-ui-04.pdf) |

## Present in Slidev

Run these commands from this directory, then start the session you want to present. Use a separate terminal for each concurrent session.

~~~sh
npm ci
npm run dev -- slides.md --port 3041
npm run dev -- session-2.md --port 3042
npm run dev -- session-3.md --port 3043
npm run dev -- session-4.md --port 3044
~~~

Share the 16:9 audience window and keep `/presenter` private. The notes include minute markers, click cues, and chat questions. Rehearse at 720p with captions visible. Sessions 2–4 open with a recap and bring back the last session’s flight comparison or seat map. Use **Play animation** on each outro, or advance with the right arrow to narrate the handoff. Keep the click-step PDF open if screen sharing or the browser stalls.

### Practice and demo checkpoints

- **Session 1.** Use the [clarification reply](fixtures/ask-date.json) and [comparison reply](fixtures/flight-search.json). On the comparison, select **View seats** to see the follow-up reply. On **From a prompt to a seat map**, choose **Play animation** or advance with the right arrow. In the catalog teaser, watch the JSON and catalog highlight change as you select a flight. In the on-slide lab, check `6800`, `KSh 6,800`, and `8400`. It checks the teaching schema with Zod and compares the price against the original budget.
- **Session 2.** Open [Dynamic components](http://localhost:3050/#dynamic). Step through the schema, registry, and Angular input and output bindings in the running app. In [dynamic-demo.ts](renderer/dynamic-demo.ts), change the first price in `invalidFareReply` from `'KSh 6,800'` to `6800`. After saving, click **Invalid fare** and confirm the card renders. Restore the string when you finish.
- **Session 3.** Open [Interaction loop](http://localhost:3050/#interaction). Try changing the date before submitting, then submit a search for 18 December 2026. Click **View seats**, try a stale ID, and simulate a failed request. In [seat-gateway.ts](renderer/seat-gateway.ts), set `seatDelayMs` to `3000` and submit a new search while seats are loading. The old seat map stays out of the new results. Restore the delay when you finish.
- **Session 4.** Compare [json-render](http://localhost:3050/#json-render) and [A2UI](http://localhost:3050/#a2ui). In the [json-render spec](fixtures/json-render-example.json), change the later row’s `on.press.action` to `show_seats`. In the [A2UI stream](fixtures/a2ui-v1.jsonl), change `late.flightId` in `updateDataModel` to `KQ-999`. Reload each view and click the later flight. Find the different rejection messages, then restore `view_seats` and `KQ-312` and verify that both seat maps open.

### Angular demo

Use Node.js 24. Clone the repository and start the Angular dev server.

~~~sh
git clone https://github.com/garatropic/conference-talks.git
cd conference-talks/slides/angular-agentic-ui/renderer
npm ci
npm run dev -- --port 3050
~~~

Open the demo and try **View seats** for either flight. Each view shows the outgoing action and the reply that updates the screen. The workshop runs on saved responses and uses the same simulated fares and seats throughout. You can work through the exercises in an editor with the Angular dev server running and reload the view after changing a fixture.

- [Dynamic components](http://localhost:3050/#dynamic) validates the custom JSON `inputs` with Zod. It uses `ViewContainerRef.createComponent` with `inputBinding` and connects the `flightSelected` output to the app with `outputBinding`.
- [Interaction loop](http://localhost:3050/#interaction) shows a submitted date, an Angular output carrying the flight ID, and the app’s loading, retry, and stale-response paths.
- [json-render](http://localhost:3050/#json-render) maps registered Angular components to the saved spec with Garatropic’s [`@ng-json-render/core`](https://github.com/garatropic/ng-json-render) 1.0.1 and `@json-render/core` 0.19.0. A flight row emits its ID and the spec binds the event to `view_seats`.
- [A2UI](http://localhost:3050/#a2ui) uses `@a2ui/angular` 0.14.0 and `@a2ui/web_core` 0.15.0 with v1.0 messages. The Basic Catalog lists availability by row.

### Export a PDF with the intermediate reveals

Use the browser’s Slidev exporter, or install `playwright-chromium` locally and run the CLI with `--with-clicks`. Set `--executable-path` to your Chromium binary when exporting with an existing browser. [Slidev export documentation](https://sli.dev/guide/exporting#export-clicks-steps)

~~~sh
npm run export -- slides.md --with-clicks --output ../../output/pdf/angular-agentic-ui-01.pdf
~~~

Repeat with `session-2.md`, `session-3.md`, and `session-4.md` for the remaining PDFs.

## References

- [Four-session teaching plan](https://docs.google.com/document/d/1YmowVrTDTe8Ji2bXVoRiT17LNrIz6Q5EJKmLQv1-o50/edit?tab=t.0#heading=h.6pdtad5hmh4q)
- [DevFest Kisumu talk](https://gdg.community.dev/events/details/google-gdg-kisumu-presents-devfest-kisumu-2026/) and [local slide source](../devfest-a2ui-2026/slides.md)
- [Angular press kit](https://angular.dev/press-kit), [programmatic rendering](https://angular.dev/guide/components/programmatic-rendering), and [component inputs](https://angular.dev/guide/components/inputs)
- [A2UI client setup](https://a2ui.org/guides/client-integration/), [v1.0 schemas](https://a2ui.org/specification/v1.0/schemas/), and [json-render catalogs](https://json-render.dev/docs/catalog)

The slide footer uses the shield from the [Angular Kenya organizer profile](https://angular-kenya.vabu.app/). The [Angular icon by Emma Twersky](https://commons.wikimedia.org/wiki/File:Angular_icon.svg) is used unmodified under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

The [cover illustration](assets/flight-route.jpg) is an imagined travel scene generated with the built-in ImageGen tool.

<details>
<summary>Cover illustration prompt</summary>

Generate one refined editorial travel illustration for the right panel of a 16:9 technical conference presentation. The illustration itself is portrait 4:5. A small white and pale pink fictional passenger aircraft viewed obliquely from above banks over a stylized landscape inspired by Kenya. The warm highlands of Nairobi in the upper left sweep into the turquoise Indian Ocean and coastline near Mombasa in the lower right. Use deep plum, orchid purple, vivid rose-magenta, soft pale lilac, and muted aqua at the ocean edge. Use distinct large geometric silhouettes, clean editorial gradients, slight paper grain, a few large crisp details, and strong diagonal movement. Leave space in the upper left and lower right for live labels. Keep text, logos, infographic elements, UI, and white exterior borders out of the image. Depict an imagined landscape.

</details>
