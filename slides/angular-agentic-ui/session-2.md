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

# Meet Asha’s shop companion

<div class="scene-grid balanced">
  <div class="stack">
    <p>Asha runs a small shop in Nairobi. Her assistant checks expenses and stock, compares suppliers, and drafts purchase orders for her approval.</p>
    <p>LangGraph runs the workflow. <a href="https://skein.js.org/">Skein JS</a> queues each turn, streams updates, and saves the conversation so Asha can come back to it.</p>
  </div>
  <ShopFlow scene="runtime" />
</div>

<!-- 00–02. I created Skein JS, the open-source runtime for this demo. LangGraph.js defines and runs the workflow. Gemini chooses which tools to call. Skein hosts the workflow, queues work in Redis, and saves checkpoints in PostgreSQL. We’ll start with one question about November. -->

---

# Where did Asha’s money go?

<div class="scene-grid balanced">
  <div class="stack">
    <p class="question">Where did the shop’s money go in November?</p>
    <p>Last time, we checked a structured flight reply. This time, Asha uses the same idea to investigate her shop’s expenses.</p>
  </div>
  <ShopPreview />
</div>

<ShopDemoLink renderer="Native Angular" :port="4200" />

<!-- 02–10. Open the native app and click November expenses. Point out the inline chart and the figures in the side rail. Open Inspect messages and find monthly_expenses. The earlier flight demo used the same pattern to switch from FlightComparisonCard to SeatMapCard. -->

---

# The ledger has the answer

<div class="scene-grid balanced">
  <div class="stack">
    <span class="label">What Gemini chooses</span>
    <p>The tools to run and the kind of reply to show.</p>
    <span class="label">What the backend calculates</span>
    <p>The total, amounts, and percentages from PostgreSQL.</p>
    <p v-click>The reply names <code>ExpenseChart</code> and supplies its inputs.</p>
  </div>
  <ShopFlow scene="calculate" />
</div>

<!-- 10–15. In the browser, use the query trace and the wire reply together. Gemini chooses the view. The expense query and percentage calculation supply the numbers. -->

---
clicks: 2
---

<RendererConcept renderer="native" />

<!-- 15–19. Start with the familiar form at the counter. Play the three steps, then inspect the actual reply and code. The chart marks her selection before the agent responds. -->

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

<!-- 19–21. The slide excerpt shows one category. The running trace shows all four. Attribute the 55% display to formatting the numeric share. -->

---
class: workshop-code component-walkthrough
---

# One service owns the catalog

<div class="scene-grid reversed">
<div>
<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/apps/angular-native/src/app/native-ui.ts">native-ui.ts</a> · Component and input schema</p>

<!-- demo-source: apps/angular-native/src/app/native-ui.ts -->
```ts {2-8|9-12|13-16}
const catalog = {
  ExpenseChart: {
    component: ExpenseChart,
    inputs: z.object({
      data: breakdown,
      interactive: z.boolean().default(true),
    }),
  },
  DataTable: {
    component: DataTable,
    inputs: z.object({ data: table }),
  },
  ApprovalSummary: {
    component: ApprovalSummary,
    inputs: z.object({ data: approval }),
  },
};
```

</div>
<ShopCataloguePreview />
</div>

<!-- 21–25. Open NativeUi. Match the reply key to one catalog entry, then point out the Angular class and its Zod input schema. Advance through chart, table, and approval. -->

---
class: workshop-code component-walkthrough
---

# Validate the key and the amount

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/apps/angular-native/src/app/native-ui.ts">native-ui.ts</a> · <code>resolve</code> excerpt</p>

<div class="scene-grid reversed">
<div>

<!-- demo-source: apps/angular-native/src/app/native-ui.ts -->
```ts {1-3|4-7|all}
const reply = instruction.safeParse(wire);
if (!reply.success) return null;
const entry = catalog[reply.data.component];
const inputs = entry.inputs.safeParse(
  reply.data.inputs,
);
if (!inputs.success) return null;
return {
  component: entry.component,
  inputs: inputs.data,
};
```

<p>What if Stock arrives as <code>"KSh 66,000"</code>?</p>

</div>
<div v-click><ShopFlow scene="validate" /></div>
</div>

<!-- 25–28. The first parse checks that the reply names a catalog entry. Each entry then checks its own inputs. A bad result shows a short message in chat. -->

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

<!-- 28–34. Open card() in the source. Angular receives data for every card and interactive for the chart. The outlet renders the class chosen by the catalog. -->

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
```ts {1|2-7|all}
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
