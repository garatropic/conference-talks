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

<!-- 15–19. The slide excerpt shows one category. The running trace shows all four. Attribute the 55% display to formatting the numeric share. -->

---
class: workshop-code component-walkthrough
---

# The component catalogue

<div class="scene-grid balanced">
<div class="stack">
<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/apps/angular-native/src/app/native-result.ts">native-result.ts</a> · Reply key → Angular class</p>

<!-- demo-source: apps/angular-native/src/app/native-result.ts -->
```ts {2|3|4}
const registry = {
  ExpenseChart,
  DataTable,
  ApprovalSummary,
};
```

<p>The app looks up the reply’s component key in this map.</p>
</div>
<ShopCataloguePreview />
</div>

<!-- 19–24. Advance through the three replies. The property shorthand uses the same name for the reply key and the class. In the inspector, match the value of component to the highlighted key. The earlier flight demo used a two-entry map. -->

---
class: workshop-code component-walkthrough
---

# Validate the key and the amount

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/apps/angular-native/src/app/native-result.ts">native-result.ts</a> · Excerpt</p>

<div class="scene-grid reversed">
<div>

<!-- demo-source: apps/angular-native/src/app/native-result.ts -->
```ts {1|2-5|all}
const instruction = native.parse(response.wire);
const decoded = view.parse({
  kind: componentKinds[instruction.component],
  data: instruction.inputs.data,
});
```

<p>What if Stock arrives as <code>"KSh 66,000"</code>?</p>

</div>
<div v-click><ShopFlow scene="validate" /></div>
</div>

<!-- 24–28. native.parse checks the component key against the catalogue’s supported keys. The second parse validates the data shape for that component. Ask the audience what happens to a formatted amount. -->

---
class: workshop-code component-walkthrough
---

# NgComponentOutlet renders the chart

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/apps/angular-native/src/app/native-result.ts">native-result.ts</a> · Template</p>

<div class="scene-grid reversed">
<div>

<!-- demo-source: apps/angular-native/src/app/native-result.ts -->
```html {1|2-3|4-5|all}
@let current = card();
<ng-container
  *ngComponentOutlet="current.component;
                      inputs: current.inputs"
/>
```

<p>The catalogue supplies the class. Angular passes the validated <code>data</code> and the chart’s <code>interactive</code> input.</p>
</div>
<ShopPreview />
</div>

<!-- 28–34. Open card() in the live demo source. Match current.component to the class from the catalogue. Show how the outlet passes data to each view and interactive only to ExpenseChart. -->

---
class: workshop-code component-walkthrough
---

# Asha opens Stock

<p class="label">native-result.ts · Excerpt</p>

<div class="scene-grid reversed">
<div>

<!-- demo-source: apps/angular-native/src/app/native-result.ts -->
```ts {1-5|6-14|15-17|all}
afterRenderEffect({
  read: (onCleanup) => {
    const { id } = this.result();
    const chart = this.outlet().componentInstance;
    if (!(chart instanceof ExpenseChart)) return;
    const selection =
      chart.categorySelected.subscribe((category) => {
        this.selected.emit({
          action: 'open_category',
          replyId: id,
          month: chart.data().month,
          category,
        });
      });
    onCleanup(() => selection.unsubscribe());
  },
});
```

</div>
<ShopPreview view="stock" />
</div>

<!-- 34–39. NgComponentOutlet gives the host the rendered instance. Subscribe after render so the chart instance is available, then clean up the subscription when the reply changes or the host is destroyed. Use the keyboard to choose Stock and inspect the resulting DataTable reply. -->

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

<!-- 39–44. Show the request in the inspector, then open the graph’s start node. It checks the reply ID and month before returning the requested category to the model as a human message. The chart and table are part of the same thread. -->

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

<!-- 44–49. Choose Stock again from a fresh chart and reload the tab as the request runs. On reopen, match the saved thread ID to the Stock table. -->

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

<!-- 49–55. Run Low stock, Compare rice suppliers, and Draft rice order. Match the supplier, quantity, and KSh 6,720 total to the interrupt payload. Leave the proposal visible for the handoff. -->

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
