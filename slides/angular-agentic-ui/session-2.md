---
theme: default
layout: default
colorSchema: light
title: Dynamic Angular components and user actions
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

<ShopCover :part="2" title="Dynamic Angular components and user actions" />

---
clicks: 3
---

# Meet Asha’s shop companion

<div class="scene-grid balanced">
  <div class="stack">
    <p>Asha runs a small shop in Nairobi. Her assistant checks expenses and stock, compares suppliers, and drafts orders for her approval.</p>
    <p>One chat turn can go around the tool loop more than once. Gemini uses each result to decide what to do next.</p>
  </div>
  <ShopAgentFlow />
</div>

<!-- 00–03. Play the loop. Asha’s question reaches the model, the tools node runs the selected tool, and the result goes back to the model. This example ends when show_result builds the chart reply. A direct answer can finish from the model node. A proposed write takes the approval branch. -->

---
clicks: 3
---

# Where did Asha’s money go?

<div class="scene-grid balanced">
  <div class="stack">
    <p class="question">Where did the shop’s money go in November?</p>
    <p>Follow the ledger lookup inside one turn. Then ask the same question in the demo.</p>
    <ShopDemoLink renderer="Native Angular" :port="4200" />
  </div>
  <ShopAgentFlow lookup />
</div>

<!-- 03–09. Show the tool call, the totals returning to Gemini, and show_result producing the chart data. Then click November expenses in the live app. Open Inspect messages and match both tool names to the animation. -->

---

# Skein JS hosts the LangGraph workflow

<div class="scene-grid balanced">
  <div class="stack">
    <span class="label">LangGraph.js</span>
    <p>Defines the steps, runs Gemini and the tools, and pauses when Asha needs to approve an order.</p>
  </div>
  <div class="stack">
    <span class="label">Skein JS</span>
    <p>Hosts the graph as an API, runs turns in the background, streams progress, and saves thread state.</p>
  </div>
</div>

<p class="vspace">All three Angular apps talk to the same Skein server.</p>

<p class="vspace source-label"><a href="https://docs.langchain.com/oss/javascript/langgraph/overview">LangGraph.js</a> · <a href="https://skein.js.org/">Skein JS</a></p>

<!-- 09–11. I created Skein JS, the open-source server used in this demo. The graph defines the model and tool loop. Skein makes that workflow callable from Angular and manages its queue and checkpoint storage. -->

---
clicks: 2
---

<SkeinTurn />

<!-- 11–13. Play the animation. The SDK connects directly to Skein. Redis queues the run, and PostgreSQL holds the saved checkpoints. PostgreSQL also holds the sample ledger in a separate shop database. Angular renders the saved reply. -->

---
class: workshop-code component-walkthrough
---

# Connect Angular to the shop graph

<div class="scene-grid reversed">
<div>

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/langgraph.json">langgraph.json</a> · Excerpt</p>

<!-- demo-source: langgraph.json -->
```json {2-4|all}
{
  "graphs": {
    "shop": "./apps/expense-agent/src/graph.ts:graph"
  }
}
```

<p>Start the server with <code>pnpm dev:agent</code>.</p>

</div>
<div class="stack">
  <span class="label">Angular SDK</span>
  <p>Connects to <code>127.0.0.1:2024</code> and requests <code>shop</code>.</p>
  <span class="label">Skein JS</span>
  <p>Loads the <code>graph</code> export as <code>shop</code>.</p>
</div>
</div>

<!-- 13–15. Match shop in langgraph.json to assistantId in the shared Angular chat. The file names an existing LangGraph export. The dev command selects Redis for the queue and PostgreSQL for storage. -->

---

# The ledger has the answer

<div class="scene-grid balanced">
  <div class="stack">
    <span class="label">What Gemini chooses</span>
    <p>The tools to run and the kind of reply to show.</p>
    <span class="label">What the backend calculates</span>
    <p>The total, amounts, and percentages from PostgreSQL.</p>
    <p v-click>Angular receives chart data and prepares <code>ExpenseChart</code> inputs.</p>
  </div>
  <ShopFlow scene="calculate" />
</div>

<!-- 15–17. In the browser, use the query trace and the wire reply together. Gemini chooses the view. The expense query and percentage calculation supply the numbers. -->

---
clicks: 2
---

<RendererConcept renderer="native" />

<!-- 17–20. Start with the familiar form at the counter. Play the three steps, then inspect the actual reply and code. The chart marks her selection before the agent responds. -->

---
class: workshop-code
---

# Stock accounts for 55%

<div class="scene-grid balanced">
  <div class="stack">
    <p class="label">Native Angular reply · excerpt</p>
    <pre class="code-box reply-json"><code>{
  "component": "ExpenseChart",
  "inputs": {
    "data": {
      "month": "2026-11",
      "total": 120000,
      "categories": [
        { "category": "Stock",
          "amount": 66000, "share": 0.55 }
      ]
    },
    "interactive": true
  }
}</code></pre>
  </div>
  <ShopPreview selected />
</div>

<!-- 20–21. The slide excerpt shows one category. The running trace shows all four. Attribute the 55% display to formatting the numeric share. -->

---
class: workshop-code component-walkthrough
---

# One schema checks the whole reply

<div class="scene-grid reversed">
<div>
<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/libs/contracts/src/shop.ts">shop.ts</a> · Complete native card union</p>

<!-- demo-source: libs/contracts/src/shop.ts -->
```ts {1-9|10-13|14-17}
export const nativeReply =
  z.discriminatedUnion('component', [
  z.strictObject({
    component: z.literal('ExpenseChart'),
    inputs: z.strictObject({
      data: breakdown,
      interactive: z.boolean(),
    }),
  }),
  z.strictObject({
    component: z.literal('DataTable'),
    inputs: z.strictObject({ data: table }),
  }),
  z.strictObject({
    component: z.literal('ApprovalSummary'),
    inputs: z.strictObject({ data: approval }),
  }),
]);
```

</div>
<ShopCataloguePreview />
</div>

<!-- 21–24. Advance through all three branches. Each component name selects its required inputs. breakdown, table, and approval are the nested Zod schemas from the same file. An unknown component or mismatched inputs fails validation. -->

---
class: workshop-code component-walkthrough
---

# The graph shares the schema with Gemini

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/apps/expense-agent/src/graph.ts">graph.ts</a> · Excerpts</p>

<div class="scene-grid reversed">
<div>

<!-- demo-source: apps/expense-agent/src/graph.ts -->
```ts
const instructions = new SystemMessage(
  shopInstructions +
    '\n\nNative UI contract:\n' +
    JSON.stringify(z.toJSONSchema(nativeReply)),
);
```

<!-- demo-source: apps/expense-agent/src/graph.ts -->
```ts
const answer = await model().invoke([
  instructions, ...state.messages,
]);
```

</div>
<div class="stack">
  <p>The model node includes the full union as JSON Schema in its system instructions.</p>
  <p>Gemini picks a view with <code>show_result</code>. The app fills the card from the tool results.</p>
</div>
</div>

<!-- 24–27. Open the SystemMessage around JSON.stringify. The graph provides the whole native card contract as context. The show_result tool selects a view and names its source. The backend checks that result and builds the reply. Approvals use the separate propose_change and interrupt path. -->

---
class: workshop-code component-walkthrough
---

# Validate before rendering

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/apps/angular-native/src/app/native-ui.ts">native-ui.ts</a> · Angular service</p>

<div class="scene-grid reversed">
<div>

<!-- demo-source: apps/angular-native/src/app/native-ui.ts -->
```ts
const catalog = {
  ExpenseChart, DataTable, ApprovalSummary,
};
```

<!-- demo-source: apps/angular-native/src/app/native-ui.ts -->
```ts {1-2|3-4|all}
const result = nativeReply.safeParse(wire);
if (!result.success) return null;
const { component, inputs } = result.data;
return { component: catalog[component], inputs };
```

<p>What if Stock arrives as <code>"KSh 66,000"</code>?</p>

</div>
<div v-click><ShopFlow scene="validate" /></div>
</div>

<!-- 27–30. NativeUi parses the complete reply before looking up the component class. An unknown component or inputs that don’t match the selected branch show a short message in the chat. -->

---
class: workshop-code component-walkthrough
---

# NgComponentOutlet renders the chart

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/apps/angular-native/src/app/native-result.ts">native-result.ts</a> · Template excerpt</p>

<div class="scene-grid reversed">
<div>

<!-- demo-source: apps/angular-native/src/app/native-result.ts -->
```html {1|2-4|all}
@if (card(); as current) {
  <ng-container
    *ngComponentOutlet="current.component;
                        inputs: current.inputs"
  />
}
```

<p>The host gets the class and validated inputs from <code>NativeUi.resolve</code>.</p>
</div>
<ShopPreview />
</div>

<!-- 30–34. Open card() in the source. Angular receives data for every card and interactive for the chart. The outlet renders the class chosen by the catalog. -->

---
class: workshop-code component-walkthrough
---

# The chart owns its selection

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/libs/chat-ui/src/result-cards.ts">result-cards.ts</a> · ExpenseChart</p>

<div class="scene-grid reversed">
<div>

<!-- demo-source: libs/chat-ui/src/result-cards.ts -->
```ts
readonly data = input.required<Breakdown>();
readonly interactive = input(false);
readonly categorySelected = output<ExpenseCategory>();
```

<!-- demo-source: libs/chat-ui/src/result-cards.ts -->
```ts {2|3|all}
protected selectCategory(category: ExpenseCategory) {
  this.selectedCategory.set(category);
  this.categorySelected.emit(category);
}
```

<p>The chart highlights Stock locally and emits the category.</p>
</div>
<ShopPreview selected />
</div>

<!-- 34–37. Start with the chart input and the interactive flag. Choose Stock with the keyboard. The selection lives on this chart instance and resets if its month changes. The output supplies the category only. -->

---
class: workshop-code component-walkthrough
---

# The host adds the reply context

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/apps/angular-native/src/app/native-result.ts">native-result.ts</a> · Output subscription excerpt</p>

<div class="scene-grid reversed">
<div>

<!-- demo-source: apps/angular-native/src/app/native-result.ts -->
```ts {1-2|3-8|11}
const selection = chart.categorySelected.subscribe(
  (category) => {
    this.nativeUi.publish({
      action: 'open_category',
      replyId,
      month: chart.data().month,
      category,
    });
  },
);
onCleanup(() => selection.unsubscribe());
```

<div class="notice" aria-live="polite">
  <p v-if="$clicks === 0">The host listens for <code>categorySelected</code>. When Asha clicks Stock, the chart emits that category.</p>
  <p v-else-if="$clicks === 1">The host publishes <code>open_category</code> with Stock, November, and the reply ID so the agent can check which chart the click came from.</p>
  <p v-else>The host unsubscribes before the effect reruns or the host is destroyed. This prevents duplicate listeners.</p>
</div>

</div>
<ShopPreview view="stock" />
</div>

<!-- 37–41. NgComponentOutlet exposes the rendered instance. The host subscribes to the chart after render and attaches the originating reply ID and month. Angular cleans up the host’s subscription before rebinding or on destruction. -->

---
class: workshop-code component-walkthrough
---

# Chat listens to the service

<div class="scene-grid reversed">
<div>
<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/apps/angular-native/src/app/native-ui.ts">native-ui.ts</a> · Event stream</p>

<!-- demo-source: apps/angular-native/src/app/native-ui.ts -->
```ts
private readonly events = new Subject<NativeEvent>();
readonly events$ = this.events.asObservable();
```

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/apps/angular-native/src/app/app.ts">app.ts</a> · Chat subscription</p>

<!-- demo-source: apps/angular-native/src/app/app.ts -->
```ts {1|2-5|all}
inject(NativeUi).events$
  .pipe(takeUntilDestroyed())
  .subscribe((event) =>
    this.chat().requestCategory(event),
  );
```

<p>The app provides one <code>NativeUi</code> for its chat and cards.</p>
</div>
<ShopFlow scene="native-events" />
</div>

<!-- 41–44. Show providers in app.ts. The same service instance resolves the cards and publishes validated events. The root subscribes once and forwards the event to chat. -->

---
class: workshop-code component-walkthrough
---

# The click becomes the next turn

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/libs/chat-ui/src/chat.ts">chat.ts</a> · Excerpt</p>

<div class="scene-grid reversed">
<div>

<!-- demo-source: libs/chat-ui/src/chat.ts -->
```ts {1|2-6|all}
request: {
  renderer: this.format(),
  requestId: crypto.randomUUID(),
  turn: { kind: 'category', detail: parsed.data },
},
```

<p>The agent gets the category, month, and reply ID. It checks the chart and looks up the Stock entries.</p>

</div>
<ShopPreview view="stock" />
</div>

<!-- 44–47. Show the request in the inspector, then open the graph’s start node. It checks the reply ID and month before returning the requested category to the model as a human message. The chart and table are part of the same thread. -->

---
class: workshop-code component-walkthrough
---

# What if Asha closes the tab?

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/libs/chat-ui/src/chat.ts">chat.ts</a> · LangChain Angular SDK</p>

<div class="scene-grid reversed">
<div>

<!-- demo-source: libs/chat-ui/src/chat.ts -->
```ts {1-6|7-12|all}
private readonly stream =
  injectStream<{ request: ChatRequest }>({
    assistantId: 'shop',
    apiUrl: skeinUrl,
    fetch: shopFetch,
    threadId: this.threadId,
    optimistic: false,
    onThreadId: (id) => {
      this.threadId.set(id);
      localStorage.setItem(this.storageKey, id);
    },
  });
```

<p>Angular connects directly to Skein. Redis queues the run and PostgreSQL saves the thread.</p>

</div>
<ShopFlow scene="queue" />
</div>

<!-- 47–50. Choose Stock again from a fresh chart and reload the tab as the request runs. On reopen, match the saved thread ID to the Stock table. -->

---
class: workshop-code component-walkthrough
---

# The rice order waits for Asha

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/apps/expense-agent/src/graph.ts">graph.ts</a> · Approval excerpt</p>

<div class="scene-grid reversed">
<div>

<!-- demo-source: apps/expense-agent/src/graph.ts -->
```ts {1-2|3-6|all}
const choice = decision.parse(
  interrupt({
    approvalId: pending.approvalId,
    title: pending.title,
    details: pending.details,
  }),
);
```

<p>The returned approval ID must match the pending proposal.</p>
</div>
<ShopPreview view="approval" />
</div>

<!-- 50–55. Run Low stock, Compare rice suppliers, and Draft rice order. Match the supplier, quantity, and KSh 6,720 total to the interrupt payload. Leave the proposal visible for the handoff. -->

---
layout: center
---

<ThankYou :part="2" />

<!-- 55–58. Take questions and share the demo source. -->

---
clicks: 2
---

<ShopHandoff :part="2" title="Next, render the same reply from JSON" />

<!-- 58–60. Replay the steps. The next session packages the same data and action as a JSON Render spec. -->
