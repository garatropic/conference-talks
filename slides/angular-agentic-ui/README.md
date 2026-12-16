# Agentic UI with Angular

Four 60-minute sessions for Angular developers. Session 1 introduces structured replies with Asha’s flight search. Sessions 2–4 apply the same idea to Asha’s Shop Companion. Native Angular investigates the Stock category with fixed cards. JSON Render composes a sales report and editable purchase form. A2UI adds a budget report with a month filter. All three teach the same rice order approval flow.

| Session | Published slides | Slidev source | Click-step PDF |
| --- | --- | --- | --- |
| 1. Generative UI fundamentals & generating structured AI responses | [Open Session 1](https://decks.mainawycliffe.dev/angular-agentic-ui-01/) | [slides.md](slides.md) | [Session 1 PDF](../../output/pdf/angular-agentic-ui-01.pdf) |
| 2. Dynamic Angular components and user actions | [Open Session 2](https://decks.mainawycliffe.dev/angular-agentic-ui-02/) | [session-2.md](session-2.md) | [Session 2 PDF](../../output/pdf/angular-agentic-ui-02.pdf) |
| 3. JSON Render in Angular | [Open Session 3](https://decks.mainawycliffe.dev/angular-agentic-ui-03/) | [session-3.md](session-3.md) | [Session 3 PDF](../../output/pdf/angular-agentic-ui-03.pdf) |
| 4. A2UI surfaces and actions in Angular | [Open Session 4](https://decks.mainawycliffe.dev/angular-agentic-ui-04/) | [session-4.md](session-4.md) | [Session 4 PDF](../../output/pdf/angular-agentic-ui-04.pdf) |

## Present in Slidev

Run these commands from this directory, then start the session you want to present. Use a separate terminal for each concurrent session.

~~~sh
npm ci
npm run dev -- slides.md --port 3041
npm run dev -- session-2.md --port 3042
npm run dev -- session-3.md --port 3043
npm run dev -- session-4.md --port 3044
~~~

Keep the 16:9 audience window ready to share and `/presenter` private. The speaker notes cue each transition. Session 4’s diagrams start and loop on entry. Use **Pause animation** to hold a frame. The Asha demo plays directly from its slide.

### Present the code from your editor

Before presenting, open the demo checkout and put the files from each **Switch to the editor** slide in the order you’ll show them. Each stop gives the file path, a term to find inside the file, and the point to show. Leave the handoff slide open while you share the editor. Return to it and advance to the slide named under **Back in the deck**.

Session 4 shows source excerpts alongside the walkthrough. In Sessions 2 and 3, use **Continue to Q&A** to skip the code appendix during the talk.

## Run the shop demo

Follow the [Shop Companion quickstart](https://github.com/skein-js/angular-a2ui-demo#run-it-locally). Start the Skein server and the Angular apps before presenting. The Angular SDK connects directly to Skein. The apps use separate graphs and threads with the same shop data. The live demo uses Gemini on Vertex AI, PostgreSQL for shop records and Skein checkpoints, and Redis for queued runs.

| Session | Presenter action |
| --- | --- |
| 2 | Before presenting, open [Native Angular](http://127.0.0.1:4200) in a fresh chat and load **November expenses**. Click **Stock** live. Show the seeded ledger, then trace the chart through `NativeUi` and `NgComponentOutlet` and the click through `events$` back to Skein. Compare rice offers and leave the order waiting for approval. |
| 3 | Recap the pending 24-bag draft. In a fresh [JSON Render](http://127.0.0.1:4201) chat, ask for November daily sales as a revenue and gross-profit line chart and table. Ask for an editable rice purchase form from East Market Wholesale with 24 bags initially. Change it to 25 and approve the KSh 7,000 proposal. |
| 4 | Play the embedded recording to show the budget report, October filter, purchase approval, and receipt. Use the on-slide action simulation to show what happens when a pending approval is reopened after a restart. To rehearse separately, use the [A2UI app](http://127.0.0.1:4202). |

Use **Inspect** on an assistant reply to see its saved data and renderer payload. Open **Shop Pulse** above the composer to see tool activity while a request runs.

The source links in Sessions 2–4 point to [demo revision `5662960`](https://github.com/skein-js/angular-a2ui-demo/tree/5662960164beced2ab4f4ff669c6b0c1125252a1). With the demo dependencies installed and Node.js 24, run `node verify-demo-excerpts.mjs /path/to/angular-a2ui-demo` from this directory to check the source excerpts, including those shown in the Session 4 animations. The sample JSON messages use shortened IDs. The Genkit adapter is a teaching example.

### Angular demo

To revisit the flight example from Session 1, start the original renderer with Node.js 24.

~~~sh
cd renderer
npm ci
npm run dev -- --port 3050
~~~

Open [the flight demo](http://localhost:3050/#dynamic) and choose **View seats** for either flight. The app uses the saved [clarification reply](fixtures/ask-date.json) and [flight comparison](fixtures/flight-search.json).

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
- [A2UI v1.0 messages](https://a2ui.org/concepts/messages/), [catalogs](https://a2ui.org/concepts/catalogs/), and [data binding](https://a2ui.org/concepts/data-binding/)
- [Genkit tool calling](https://genkit.dev/docs/js/tool-calling/), [LangGraph interrupts](https://docs.langchain.com/oss/javascript/langgraph/interrupts), and [Angular with A2UI on Skein](https://skein.js.org/recipes/a2ui)
- [JSON Render catalog](https://json-render.dev/docs/catalog) and [data binding](https://json-render.dev/docs/data-binding)

The slide footer uses the shield from the [Angular Kenya organizer profile](https://angular-kenya.vabu.app/). The [Angular icon by Emma Twersky](https://commons.wikimedia.org/wiki/File:Angular_icon.svg) is used unmodified under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

The [cover illustration](assets/flight-route.jpg) is an imagined travel scene generated with the built-in ImageGen tool.

<details>
<summary>Cover illustration prompt</summary>

Generate one refined editorial travel illustration for the right panel of a 16:9 technical conference presentation. The illustration itself is portrait 4:5. A small white and pale pink fictional passenger aircraft viewed obliquely from above banks over a stylized landscape inspired by Kenya. The warm highlands of Nairobi in the upper left sweep into the turquoise Indian Ocean and coastline near Mombasa in the lower right. Use deep plum, orchid purple, vivid rose-magenta, soft pale lilac, and muted aqua at the ocean edge. Use distinct large geometric silhouettes, clean editorial gradients, slight paper grain, a few large crisp details, and strong diagonal movement. Leave space in the upper left and lower right for live labels. Keep text, logos, infographic elements, UI, and white exterior borders out of the image. Depict an imagined landscape.

</details>
