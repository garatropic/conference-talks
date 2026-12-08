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

# Serve the shop graph with Skein JS

<div class="scene-grid reversed">
<div>

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/langgraph.json">langgraph.json</a> · Excerpt</p>

<!-- demo-source: langgraph.json -->
```json {3|2-4}
{
  "graphs": {
    "shop": "./apps/expense-agent/src/graph.ts:graph"
  }
}
```

<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0">The path points to <code>graph.ts</code>. The suffix names the <code>graph</code> export Skein loads.</p>
  <p v-else>Skein registers that export under <code>shop</code>, the ID clients use to request a run.</p>
</div>

</div>
<div class="stack">
  <span class="label">Start the local server</span>
  <p><code>pnpm dev:agent</code></p>
  <p>Skein serves the graph API at <code>127.0.0.1:2024</code>.</p>
</div>
</div>

<!-- 13–14. The file names an existing LangGraph export. The dev command starts Skein with Redis for the queue and PostgreSQL for storage. -->

---
class: workshop-code component-walkthrough
---

# Connect Angular to the shop graph

<div class="scene-grid" style="grid-template-columns: minmax(0, 1.2fr) minmax(0, .8fr)">
<div>
<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/libs/chat-ui/src/chat.ts">chat.ts</a> · LangChain Angular SDK</p>

<!-- demo-source: libs/chat-ui/src/chat.ts -->
```ts {4|2-3,5|none}{at:1}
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

</div>
<div>
<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/libs/chat-ui/src/shop-stream.ts">shop-stream.ts</a> · Local API URL</p>

<!-- demo-source: libs/chat-ui/src/shop-stream.ts -->
```ts {1-2|none|none}{at:1}
export const skeinUrl =
  'http://127.0.0.1:2024';
```

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/libs/chat-ui/src/chat.ts">chat.ts</a> · Send a turn</p>

<!-- demo-source: libs/chat-ui/src/chat.ts -->
```ts {none|none|1-3}{at:1}
await this.stream.submit({
  request: operation.request,
});
```

</div>
</div>

<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0"><code>apiUrl</code> points the Angular SDK at the running Skein server.</p>
  <p v-else-if="$clicks === 1"><code>injectStream</code> from <code>@langchain/angular</code> targets <code>shop</code>, the ID from <code>langgraph.json</code>. The demo’s <code>shopFetch</code> adds rules for when a turn can start.</p>
  <p v-else>When Asha sends her question, <code>submit</code> starts a run. Chat reads the saved reply from the same thread.</p>
</div>

<!-- 14–16. Show the HTTP endpoint and assistantId together. Submit sends the typed request through the SDK. shopFetch keeps the SDK transport and adds thread status guards for new turns and approval decisions. -->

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

<!-- 16–17. In the browser, use the query trace and the wire reply together. Gemini chooses the view. The expense query and percentage calculation supply the numbers. -->

---
clicks: 2
---

<RendererConcept renderer="native" />

<!-- 17–20. Start with the familiar form at the counter. Play the three steps, then inspect the actual reply and code. The chart marks her selection before the agent responds. -->

---
class: workshop-code component-walkthrough
---

# Stock accounts for 55%

<div class="scene-grid balanced">
<div>

```json {2|4-6|7-13}
{
  "component": "ExpenseChart",
  "inputs": {
    "data": {
      "month": "2026-11",
      "total": 120000,
      "categories": [
        { "category": "Stock",
          "amount": 66000,
          "share": 0.55 }
      ]
    },
    "interactive": true
  }
}
```

<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0"><code>component</code> names the Angular card the app should look up.</p>
  <p v-else-if="$clicks === 1">The card receives November’s total of KSh 120,000 as a number.</p>
  <p v-else>The chart displays <code>0.55</code> as 55%. With <code>interactive</code> enabled, Asha can click Stock.</p>
</div>
</div>
<ShopPreview :selected="$clicks === 2" />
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
<div>
<ShopCataloguePreview />

<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0">The chart needs a breakdown and an <code>interactive</code> flag.</p>
  <p v-else-if="$clicks === 1"><code>DataTable</code> requires table data for the Stock drill-down.</p>
  <p v-else><code>ApprovalSummary</code> requires the order details Asha reviews.</p>
</div>

</div>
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
```ts {1-5|none}{at:1}
const instructions = new SystemMessage(
  shopInstructions +
    '\n\nNative UI contract:\n' +
    JSON.stringify(z.toJSONSchema(nativeReply)),
);
```

<!-- demo-source: apps/expense-agent/src/graph.ts -->
```ts {none|1-3}{at:1}
const answer = await model().invoke([
  instructions, ...state.messages,
]);
```

<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0">The graph converts the full Zod union to JSON Schema and adds it to the system message.</p>
  <p v-else>Each model call gets those instructions alongside the thread’s messages and tool results.</p>
</div>

</div>
<div class="stack">
  <p>Gemini picks a view with <code>show_result</code>. The app fills the card from the tool results.</p>
</div>
</div>

<!-- 24–27. Open the SystemMessage around JSON.stringify. The graph provides the whole native card contract as context. The show_result tool selects a view and names its source. The backend checks that result and builds the reply. Approvals use the separate propose_change and interrupt path. -->

---

# NativeUi connects cards and chat

<div class="stack">
  <div>
    <p class="label">When November’s reply arrives</p>
    <ol class="flow-strip overview-flow" style="--steps: 3">
      <li><strong>Chat reply</strong><span class="flow-detail">Names <code>ExpenseChart</code> and includes November’s data.</span></li>
      <li class="flow-current"><span class="flow-arrow" aria-hidden="true">→</span><strong>NativeUi resolves</strong><span class="flow-detail">Checks the reply and finds the Angular class in the catalog.</span></li>
      <li><span class="flow-arrow" aria-hidden="true">→</span><strong>Angular renders</strong><span class="flow-detail">The outlet mounts the chart with the validated inputs.</span></li>
    </ol>
  </div>
  <div v-click>
    <p class="label">When Asha clicks Stock</p>
    <ol class="flow-strip overview-flow" style="--steps: 3">
      <li><strong>Chart host</strong><span class="flow-detail">Adds the month and reply ID to Stock.</span></li>
      <li class="flow-current"><span class="flow-arrow" aria-hidden="true">→</span><strong>NativeUi publishes</strong><span class="flow-detail">Checks the action and emits it on <code>events$</code>.</span></li>
      <li><span class="flow-arrow" aria-hidden="true">→</span><strong>Chat sends</strong><span class="flow-detail">Starts a new turn to look up the Stock expenses.</span></li>
    </ol>
  </div>
</div>

<!-- 27–28. Walk the reply path first. Then advance to the Stock click. The service works inside Angular. The chat owns the request to Skein. -->

---
class: workshop-code component-walkthrough
---

# The app provides one NativeUi instance

<div class="scene-grid reversed">
<div>
<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/apps/angular-native/src/app/native-ui.ts">native-ui.ts</a> · Service excerpt</p>

<!-- demo-source: apps/angular-native/src/app/native-ui.ts -->
```ts {1-2|none|3-5}{at:1}
@Injectable()
export class NativeUi {
  private readonly events =
    new Subject<NativeEvent>();
  readonly events$ = this.events.asObservable();
```

<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0"><code>NativeUi</code> is the Angular service that keeps card lookup and UI events together.</p>
  <p v-else-if="$clicks === 1">The root component provides one instance. <code>App</code> and the card hosts in its view resolve the same service.</p>
  <p v-else>The service writes to the private subject. Chat subscribes to its public <code>events$</code> observable.</p>
</div>

</div>
<div>
<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/apps/angular-native/src/app/app.ts">app.ts</a> · Component provider</p>

<!-- demo-source: apps/angular-native/src/app/app.ts -->
```ts {none|1|none}{at:1}
providers: [NativeUi],
```

<p class="story-caption">The card host calls <code>inject(NativeUi)</code> inside this component tree.</p>
</div>
</div>

<!-- 28–29. Point to the provider on App, then follow the same token to NativeResult. A provider on each card host would give it a separate subject. Open the source link for both service methods. -->

---
class: workshop-code component-walkthrough
---

# Validate before rendering

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/apps/angular-native/src/app/native-ui.ts">native-ui.ts</a> · Angular service</p>

<div class="scene-grid reversed">
<div>

<!-- demo-source: apps/angular-native/src/app/native-ui.ts -->
```ts {none|none|2}{at:1}
const catalog = {
  ExpenseChart, DataTable, ApprovalSummary,
};
```

<!-- demo-source: apps/angular-native/src/app/native-ui.ts -->
```ts {1-2|3|4-5}{at:1}
resolve(wire: unknown): NativeCard | null {
  const result = nativeReply.safeParse(wire);
  if (!result.success) return null;
  const { component, inputs } = result.data;
  return { component: catalog[component], inputs };
}
```

<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0">Zod checks the card name and the inputs together.</p>
  <p v-else-if="$clicks === 1">A formatted amount such as <code>"KSh 66,000"</code> fails validation. Chat shows a fallback message.</p>
  <p v-else>The service looks up the Angular class by name and returns it with the validated inputs.</p>
</div>

</div>
<div v-click="1"><ShopFlow scene="validate" /></div>
</div>

<!-- 29–30. NativeUi parses the complete reply before looking up the component class. An unknown component or inputs that don’t match the selected branch show a short message in the chat. -->

---
class: workshop-code component-walkthrough
---

# NgComponentOutlet renders the chart

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/apps/angular-native/src/app/native-result.ts">native-result.ts</a> · Template excerpt</p>

<div class="scene-grid reversed">
<div>

<!-- demo-source: apps/angular-native/src/app/native-result.ts -->
```html {1|2-3|4}
@if (card(); as current) {
  <ng-container
    *ngComponentOutlet="current.component;
                        inputs: current.inputs"
  />
}
```

<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0">The host opens the outlet when <code>card()</code> returns a valid card.</p>
  <p v-else-if="$clicks === 1"><code>NgComponentOutlet</code> renders the class the catalog returned. For November’s reply, that’s <code>ExpenseChart</code>.</p>
  <p v-else>Angular binds the validated <code>data</code> and <code>interactive</code> inputs to the chart instance.</p>
</div>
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
```ts {1-3|none|3}{at:1}
readonly data = input.required<Breakdown>();
readonly interactive = input(false);
readonly categorySelected = output<ExpenseCategory>();
```

<!-- demo-source: libs/chat-ui/src/result-cards.ts -->
```ts {none|2|3}{at:1}
protected selectCategory(category: ExpenseCategory) {
  this.selectedCategory.set(category);
  this.categorySelected.emit(category);
}
```

<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0">The chart takes the expense data and an <code>interactive</code> flag. Its output carries the selected category.</p>
  <p v-else-if="$clicks === 1">When Asha clicks Stock, the chart highlights it immediately using its own state.</p>
  <p v-else>The chart emits <code>Stock</code>. The host will add the month and reply ID.</p>
</div>
</div>
<ShopPreview :selected="$clicks > 0" />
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

<!-- 37–40. NgComponentOutlet exposes the rendered instance. The host subscribes to the chart after render and attaches the originating reply ID and month. Angular cleans up the host’s subscription before rebinding or on destruction. -->

---
class: workshop-code component-walkthrough
---

# The service validates the Stock action

<div class="scene-grid reversed">
<div>
<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/libs/contracts/src/shop.ts">shop.ts</a> · Action contract</p>

<!-- demo-source: libs/contracts/src/shop.ts -->
```ts {1-6|none|none}{at:1}
export const categoryAction = z.object({
  action: z.literal('open_category'),
  replyId: z.uuid(),
  category,
  month,
});
```

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/apps/angular-native/src/app/native-ui.ts">native-ui.ts</a> · Publish method</p>

<!-- demo-source: apps/angular-native/src/app/native-ui.ts -->
```ts {none|1-2|3}{at:1}
publish(event: NativeEvent) {
  const result = categoryAction.safeParse(event);
  if (result.success) this.events.next(result.data);
}
```

<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0">Asha’s action carries Stock, the chart’s month, and its reply ID.</p>
  <p v-else-if="$clicks === 1"><code>NativeEvent</code> comes from the Zod schema. <code>safeParse</code> checks the event at runtime.</p>
  <p v-else>Only parsed events reach <code>events$</code>. A click missing its reply ID stops here.</p>
</div>

</div>
<ShopPreview selected />
</div>

<!-- 40–42. Read the click fields against the schema. The service checks shape. During the next turn, the graph checks whether the reply ID, month, and category still match the active chart. -->

---
class: workshop-code component-walkthrough
---

# Chat listens to the service

<div class="scene-grid reversed">
<div>
<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/apps/angular-native/src/app/app.ts">app.ts</a> · Chat subscription</p>

<!-- demo-source: apps/angular-native/src/app/app.ts -->
```ts {1-2|4-5|3}
constructor() {
  inject(NativeUi).events$
    .pipe(takeUntilDestroyed())
    .subscribe((event) =>
      this.chat().requestCategory(event),
    );
}
```

<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0"><code>App</code> subscribes to the same <code>NativeUi</code> instance that received the click.</p>
  <p v-else-if="$clicks === 1">The root component forwards each validated category event to <code>requestCategory</code>.</p>
  <p v-else><code>takeUntilDestroyed</code> ends the subscription when the root component is destroyed.</p>
</div>
</div>
<ShopFlow scene="native-events" />
</div>

<!-- 42–44. Follow the event from the service to requestCategory. This is the point where a local UI event becomes a request for the next chat turn. -->

---
class: workshop-code component-walkthrough
---

# The click becomes the next turn

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/libs/chat-ui/src/chat.ts">chat.ts</a> · Excerpt</p>

<div class="scene-grid reversed">
<div>

<!-- demo-source: libs/chat-ui/src/chat.ts -->
```ts {2|3|4}
request: {
  renderer: this.format(),
  requestId: crypto.randomUUID(),
  turn: { kind: 'category', detail: parsed.data },
},
```

<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0">The request carries the active renderer so the reply comes back in the format this app displays.</p>
  <p v-else-if="$clicks === 1">A fresh request ID lets chat match the saved result to this turn.</p>
  <p v-else>The graph checks the reply ID, month, and category before looking up Asha’s Stock expenses.</p>
</div>

</div>
<ShopPreview view="stock" />
</div>

<!-- 44–47. Show the request in the inspector, then open the graph’s start node. It checks the reply ID and month before returning the requested category to the model as a human message. The chart and table are part of the same thread. -->

---
class: workshop-code component-walkthrough
---

# What if Asha closes the tab?

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/libs/chat-ui/src/chat.ts">chat.ts</a> · Save and restore the thread ID</p>

<div class="scene-grid reversed">
<div>

<!-- demo-source: libs/chat-ui/src/chat.ts -->
```ts {1-4|none|none}{at:1}
onThreadId: (id) => {
  this.threadId.set(id);
  localStorage.setItem(this.storageKey, id);
}
```

<!-- demo-source: libs/chat-ui/src/chat.ts -->
```ts {none|1-3|4-5}{at:1}
ngOnInit() {
  const saved = localStorage.getItem(this.storageKey);
  if (saved) {
    this.threadId.set(saved);
    void this.restore(saved);
  }
}
```

<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0">When the SDK receives a thread ID, chat saves it in <code>localStorage</code>.</p>
  <p v-else-if="$clicks === 1">When Asha reopens the chat, Angular looks up the ID it saved.</p>
  <p v-else><code>restore</code> loads the same thread from Skein and shows the Stock table once the queued run finishes.</p>
</div>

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
```ts {2|3-5|1}
const choice = decision.parse(
  interrupt({
    approvalId: pending.approvalId,
    title: pending.title,
    details: pending.details,
  }),
);
```

<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0"><code>interrupt</code> pauses the graph so Asha can review the rice order before it’s saved.</p>
  <p v-else-if="$clicks === 1">The interrupt carries the approval ID and the exact order details shown to Asha.</p>
  <p v-else>On resume, the graph parses Asha’s decision and checks that it matches the pending proposal.</p>
</div>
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
