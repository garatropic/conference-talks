---
theme: default
layout: default
colorSchema: light
title: A2UI in Angular
author: Maina Wycliffe
info: Agentic UI with Angular · Session 4 of 4
aspectRatio: 16/9
canvasWidth: 980
transition: none
defaults:
  playbackDelayMultiplier: 2
githubFile: https://github.com/garatropic/conference-talks/blob/main/slides/angular-agentic-ui/session-4.md
seoMeta:
  ogImage: cover-04.jpg
fonts:
  provider: none
  sans: Arial
  mono: Menlo
---


<ShopCover :part="4" title="A2UI in Angular" />

---
githubFile: https://github.com/a2ui-project/a2ui/blob/main/specification/v1_0/docs/a2ui_protocol.md
---

<A2uiArchitecture />

<!-- Say “A2UI describes the messages that build and update UI. A surface is one UI instance, such as a report inside chat. Its ID lets a message target that report.” Trace the arrows. “LangGraph runs our Gemini and tool nodes. I built Skein JS, which serves that graph and streams its replies to the LangChain Angular SDK. The Angular app passes the A2UI messages in each reply to its renderer.” -->

---
clicks: 2
loopPlayback: true
githubFile: libs/contracts/src/ui-primitives.ts
---

<script setup>
import A2uiSharedCatalog from './components/A2uiSharedCatalog.vue'
</script>

<A2uiSharedCatalog />

<!-- Pause the animation while you explain each branch. First say “A catalog lists the components the agent can use and the props they accept. In our app, we define those props with Zod.” Follow the backend arrow. “When Gemini asks for Chart, this is where the backend gets its schema.” Follow the frontend arrow. “The registry maps the name Chart to the Angular class ChartElement. The same catalog ID identifies the contract on both sides.” -->

---
githubFile: libs/contracts/src/ui-primitives.ts
---

# When do we use Zod?

<div class="scene-grid balanced">
  <div class="stack">
    <p>Check a model’s chart props or a user’s form values when they arrive.</p>
    <BranchDiagram source="Chart.kind"
      :branches="[
        { input: 'bar', output: 'Valid chart kind' },
        { input: 'rainbow', output: 'Validation error' },
      ]"
      :active="null"
    />
  </div>
  <div class="stack">
    <p class="label">From the shop’s chart schema</p>
    <pre class="code-box compact"><code>const { kind } =
  primitiveSchemas.Chart.shape
kind.safeParse('bar').success
kind.safeParse('rainbow').success
z.toJSONSchema(kind)</code></pre>
    <p>The last line gives Gemini the allowed values. A2UI teams can use other JSON Schema tools.</p>
  </div>
</div>

<!-- Say “TypeScript checks my code while I write it. Gemini’s output and browser events arrive as data at runtime. Zod checks that data at the boundary.” Ask attendees whether rainbow should reach the chart. Then say “The same Zod definition can produce JSON Schema, the description we send Gemini. In this app we validate the returned layout before sending it to Angular and validate action inputs before using them.” -->

---
clicks: 3
loopPlayback: true
githubFile: apps/expense-agent/src/composition/catalog-tool.ts
---

<SchemaDiscovery renderer="a2ui" />

<!-- Say “The model knows where to look because we register get_ui_catalog as a tool.” Hold the empty request, then the request for Chart, Table, Form, and Select. “Gemini chooses the pieces for this question. The server checks that the resulting layout uses names and props the catalog allows.” -->

---
class: catalog-backends
githubFile: apps/expense-agent/src/a2ui-graph.ts
---

# Two ways to expose the catalog

<div class="scene-grid balanced">
  <div class="stack">
    <h2>LangGraph</h2>
    <!-- demo-source: apps/expense-agent/src/a2ui-graph.ts -->
    <pre class="code-box compact"><code>new StateGraph({
  state: State, input: Input,
})
  // …
  .addNode(<mark>'model'</mark>, (state) =&gt;
    <mark>callComposer</mark>(state, 'a2ui'))
  .addNode(<mark>'tools'</mark>, (state) =&gt;
    <mark>runCompositionTools</mark>(state, 'a2ui'))</code></pre>
    <p><code>model</code> → <code>tools</code> → <code>model</code></p>
  </div>
  <div class="stack">
    <h2><a href="https://genkit.dev/docs/js/tool-calling/">Genkit · Adapter example</a></h2>
    <pre class="code-box compact"><code>const catalog = createCatalogTool('a2ui')
const getCatalog = <mark>ai.defineTool</mark>({
  name: 'get_ui_catalog',
  description: 'Read UI schemas.',
  inputSchema: catalogRequest,
}, input =&gt; <mark>catalog.invoke(input)</mark>)
await ai.generate({
  prompt,
  <mark>tools: [getCatalog]</mark>,
})</code></pre>
  </div>
</div>

<!-- The left excerpt shows the model and tools node registrations from a2ui-graph.ts. Open the GitHub source to trace the conditional edges. callComposer binds get_ui_catalog alongside the shop tools. When Gemini requests the catalog, runCompositionTools executes the lookup and adds the result to graph state. The graph loops to model when more work remains. On the right, Genkit registers the same lookup with defineTool. The example assumes ai is configured and catalog and catalogRequest come from the demo. -->

---
clicks: 5
loopPlayback: true
githubFile: apps/angular-a2ui/src/app/a2ui-result.ts
---

<A2uiWireWalkthrough />

<!-- Start with “Compare November’s spending with the budget.” Pause the animation and step with the arrow keys if you want time for questions.

1. Plan. “Gemini sees a Chart schema and a dataset ID from the budget tool. Its render_ui document chooses the chart type, the columns, and the source. The backend validates that document and attaches the tool’s rows.”
2. Open. “createSurface gives the report a surface ID and selects its catalog. Angular’s surface outlet points at that same ID.” The Angular SDK retains the a2ui-v09-surface selector in this demo. The messages shown use A2UI v1.0. The short ID and payloads are examples. On a JSONL transport, buffer and parse one complete JSON object per line. Skein’s stream in this demo carries the same message objects in each reply’s wire array.
3. Mount. “The renderer reads the Chart name and looks it up in AngularCatalog. ChartElement is the Angular component that gets mounted.” The chart here is a child of the report’s root.
4. Bind. “The chart already points at /datasets/data_0. updateDataModel fills that path with the budget tool’s dataset. Angular’s computed binding feeds those rows to ChartView.” Point out that November Stock is KSh 66,000 against a KSh 60,000 budget.
5. Stream. “The app sends each preview only once it has a valid layout it can render. The ID stays the same, so Angular skips createSurface and applies the updates.” The opening and binding frames explain message order within a batch. Skein streams batches in reply updates. Preview form controls stay disabled until the final reply. Angular sends deleteSurface to the renderer when it removes an outlet’s surface.
6. Act. “Selecting October updates the bound form value. Submitting resolves that value into shop_action, the demo’s named event. Angular validates its context and submits a queued ui-action turn to Skein. The server looks up the saved action, validates the form values and returns a new report.” Point to the Stock row changing to KSh 55,000. Then ask what changes when the action is a purchase. -->

---
clicks: 3
githubFile: apps/expense-agent/src/a2ui-graph.ts
---

<RendererActions renderer="a2ui" :step="$clicks" />

<!-- Start with November and click Apply October filter. The same thread gets a new chart. Both buttons simulate shop_action with a reply ID, action ID and form values. The server checks the saved action and its values. Click Submit rice order, then Restart and reopen. The demo keeps checkpoints in PostgreSQL and uses Redis for queued runs. The paused proposal survives because the checkpoint is durable. Click Approve order. Angular responds with Skein’s interrupt ID. LangGraph restarts the interrupted node and interrupt() now returns the decision. The approval ID identifies the proposal and lets a retry return its saved receipt. The server checks for changes since review before writing. Reject ends the proposal. Request changes creates a fresh review. Approval controls belong to the app. Use Reset to run either simulated path again. -->

---
githubFile: apps/angular-a2ui/src/app/catalog.ts
---

<A2uiDemoRecording />

<!-- Play the live capture in place. Follow the budget report, the month change, and the purchase review. Pause on frames to connect the visible UI to the earlier diagrams. The isolated shop database contains synthetic data. -->

---
githubFile: https://github.com/garatropic/conference-talks/blob/main/slides/angular-agentic-ui/session-4.md
---

<script setup>
import SeriesRecap from './components/SeriesRecap.vue'
</script>

<SeriesRecap />

<!-- Close with the choices an attendee can make in their app. First define and validate the reply shape. If the reply picks one card, use Angular’s component map. If the reply needs to arrange several components, use a JSON spec with a catalog. Use A2UI messages when the surface needs to evolve as updates arrive. Follow the bottom row once. Regardless of how the view was built, the server validates its actions and can pause a consequential write for review. -->

---
layout: center
githubFile: https://github.com/garatropic/conference-talks/blob/main/slides/angular-agentic-ui/session-4.md
---

<ThankYou :part="4" />

<!-- Share the QR and open Q&A. -->
