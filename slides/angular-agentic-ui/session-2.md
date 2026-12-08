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
    <p>Follow the ledger lookup inside one turn.</p>
  </div>
  <ShopAgentFlow lookup />
</div>

<!-- 03–09. Show the tool call, the totals returning to Gemini, and show_result choosing the chart. Open the live app after the server and client setup. -->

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

<!-- 11–12. The file names an existing LangGraph export. The dev command starts Skein with Redis for the queue and PostgreSQL for storage. -->

---
clicks: 2
---

<SkeinTurn />

<!-- 12–13. Play the animation. The SDK connects directly to Skein. Redis queues the run, and PostgreSQL holds the saved checkpoints. PostgreSQL also holds the sample ledger in a separate shop database. Angular renders the saved reply. -->

---
class: workshop-code component-walkthrough
---

# Install the client dependencies

<div class="scene-grid balanced">
  <div class="stack">
    <p class="label">In the demo repo</p>
    <pre class="code-box compact"><code>pnpm install --frozen-lockfile</code></pre>
    <a class="demo-repo-qr" href="https://github.com/skein-js/angular-a2ui-demo#run-it-locally">
      <img src="./assets/shop-demo-qr.png" alt="" width="136" height="136" />
      <span>Scan for demo code and setup</span>
    </a>
  </div>
  <dl class="session-recap">
    <dt>LangChain Angular SDK</dt><dd><code>injectStream</code> connects chat to Skein.</dd>
    <dt>Zod and RxJS</dt><dd>Zod checks replies and actions. <code>BehaviorSubject</code> backs the event bus.</dd>
    <dt>Angular</dt><dd><code>NgComponentOutlet</code> ships in <code>@angular/common</code>.</dd>
  </dl>
</div>

<div class="stack vspace">
  <p class="label">In an existing Angular app</p>
  <pre class="code-box compact"><code>pnpm add @langchain/angular @langchain/core @langchain/langgraph-sdk rxjs zod</code></pre>
</div>

<style scoped>
.demo-repo-qr { display: grid; justify-items: center; gap: 5px; width: fit-content; font-size: 16px; }
.demo-repo-qr img { display: block; width: 136px; height: 136px; }
</style>

<!-- 13–14. Use the lockfile in the demo repo. In another Angular app, check the Angular and SDK peer dependency ranges before selecting versions. The LangChain core dependency supports the SDK, and the demo uses the LangGraph SDK types when it reads saved thread state. -->

---
class: workshop-code component-walkthrough
---

# Connect Angular to the shop graph

<div class="scene-grid" style="grid-template-columns: minmax(0, 1.2fr) minmax(0, .8fr)">
<div>
<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/libs/chat-ui/src/chat.ts">chat.ts</a> · ShopChat class excerpt</p>

<!-- demo-source: libs/chat-ui/src/chat.ts -->
```ts {8|1,6-7,9|none}{at:1}
export class ShopChat implements OnInit {
  // …
  private readonly threadId =
    signal<string | null>(null);
  private readonly stream =
    injectStream<{ request: ChatRequest }>({
      assistantId: 'shop',
      apiUrl: skeinUrl,
      fetch: shopFetch,
      // …
    });
  // …
}
```

</div>
<div>
<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/libs/chat-ui/src/shop-stream.ts">shop-stream.ts</a> · Local API URL</p>

<!-- demo-source: libs/chat-ui/src/shop-stream.ts -->
```ts {1-2|none|none}{at:1}
export const skeinUrl =
  'http://127.0.0.1:2024';
```

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/libs/chat-ui/src/chat.ts">ShopChat.start()</a> · Send a turn</p>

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
    <ShopDemoLink renderer="Native Angular" :port="4200" />
  </div>
  <ShopFlow scene="calculate" />
</div>

<!-- 16–17. Open the Native Angular demo and click November expenses. In Inspect messages, match monthly_expenses and show_result to the earlier tool loop. -->

---
class: workshop-code component-walkthrough
---

# A tool reads November’s expenses

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/apps/expense-agent/src/tools.ts">tools.ts</a> · LangChain tool definition</p>

<div class="scene-grid" style="grid-template-columns: minmax(0, 1.45fr) minmax(0, .55fr); --slidev-code-font-size: 14px">
<div>

<!-- demo-source: apps/expense-agent/src/tools.ts -->
```ts {9-11|1,12|4-7}
const monthly = z.object({ month });
// …
tool(
  async (input) => ({
    kind: 'breakdown',
    data: await monthlyExpenses(input.month),
  }),
  {
    name: 'monthly_expenses',
    description:
      'Get a month’s complete expense breakdown, shares and total.',
    schema: monthly,
  },
)
```

<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0">Gemini sees the tool’s name and description so it can choose when to call it.</p>
  <p v-else-if="$clicks === 1">The Zod schema requires a month. For Asha’s question, Gemini passes <code>2026-11</code>.</p>
  <p v-else>The handler reads PostgreSQL and returns the total, amounts, and shares for Gemini to use.</p>
</div>

</div>
<div class="stack">
  <div v-click="1" class="stack">
    <p class="label">Gemini sends</p>
    <pre class="code-box reply-json"><code>{
  "month": "2026-11"
}</code></pre>
  </div>
  <div v-click="2" class="stack">
    <p class="label">The tool returns</p>
    <p>KSh 120,000 total<br>Stock at 55%</p>
    <p class="source-label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/apps/expense-agent/src/analysis.ts">PostgreSQL calculation</a></p>
  </div>
</div>
</div>

<!-- 17–19. Match the name and arguments to the inspector. The schema allows October and November in the seeded demo. The named tool calls monthlyExpenses, which runs a parameterized PostgreSQL query and calculates each category’s share. Gemini then uses show_result to choose how to present those numbers. -->

---
clicks: 2
---

<RendererConcept renderer="native" />

<!-- 19–20. Play the three steps, then inspect the actual reply and code. The chart marks her selection before the agent responds. -->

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

# The two NativeUi building blocks

<div class="stack">
  <div>
    <p class="label">When November’s reply arrives</p>
    <ol class="flow-strip overview-flow" style="--steps: 3">
      <li><strong>Chat reply</strong><span class="flow-detail">Names <code>ExpenseChart</code> and includes November’s data.</span></li>
      <li class="flow-current"><span class="flow-arrow" aria-hidden="true">→</span><strong>Component catalog</strong><span class="flow-detail"><code>resolve()</code> checks the reply and maps its name to an Angular class.</span></li>
      <li><span class="flow-arrow" aria-hidden="true">→</span><strong>Angular renders</strong><span class="flow-detail">The outlet mounts the chart with the validated inputs.</span></li>
    </ol>
  </div>
  <div v-click>
    <p class="label">When Asha clicks Stock</p>
    <ol class="flow-strip overview-flow" style="--steps: 3">
      <li><strong>Chart host</strong><span class="flow-detail">Adds the month and reply ID to Stock.</span></li>
      <li class="flow-current"><span class="flow-arrow" aria-hidden="true">→</span><strong>Event bus</strong><span class="flow-detail">A <code>BehaviorSubject</code> carries validated actions to chat.</span></li>
      <li><span class="flow-arrow" aria-hidden="true">→</span><strong>Chat sends</strong><span class="flow-detail">Starts a new turn to look up the Stock expenses.</span></li>
    </ol>
  </div>
</div>

<!-- 27–28. Walk the reply path first. Then advance to the Stock click. The service works inside Angular. The chat owns the request to Skein. -->

---
class: workshop-code component-walkthrough
---

# 1. Define and provide NativeUi

<div class="scene-grid reversed">
<div>
<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/apps/angular-native/src/app/native-ui.ts">native-ui.ts</a> · Service excerpt</p>

<!-- demo-source: apps/angular-native/src/app/native-ui.ts -->
```ts {1-2|none}{at:1}
@Injectable()
export class NativeUi {
  // …
}
```

<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0">Start with the <code>NativeUi</code> service. It will own the catalog and the event bus.</p>
  <p v-else>Provide it on <code>App</code> so chat and its card hosts use the same instance.</p>
</div>

</div>
<div>
<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/apps/angular-native/src/app/app.ts">app.ts</a> · Component provider</p>

<!-- demo-source: apps/angular-native/src/app/app.ts -->
```ts {none|3,6}{at:1}
@Component({
  // …
  providers: [NativeUi],
  // …
})
export class App {
  // …
}
```
</div>
</div>

<!-- 28–29. Start with the class and its provider on App. A provider on each card host would give it a separate event bus. The next two steps fill the service in. -->

---
class: workshop-code component-walkthrough
---

# 2. Add the catalog and resolve the card

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/apps/angular-native/src/app/native-ui.ts">native-ui.ts</a> · Angular service</p>

<div class="scene-grid reversed">
<div>

<!-- demo-source: apps/angular-native/src/app/native-ui.ts -->
```ts {1-4|6-8|9-13}
export class NativeUi {
  private readonly catalog = {
    ExpenseChart, DataTable, ApprovalSummary,
  };
  // …
  resolve(wire: unknown): NativeCard | null {
    const result = nativeReply.safeParse(wire);
    if (!result.success) return null;
    const { component, inputs } = result.data;
    return {
      component: this.catalog[component], inputs,
    };
  }
  // …
}
```

<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0">The service’s catalog maps each allowed name to its Angular component class.</p>
  <p v-else-if="$clicks === 1"><code>resolve()</code> checks the name and its inputs together. A formatted amount such as <code>"KSh 66,000"</code> fails validation.</p>
  <p v-else>The service looks up the Angular class by name and returns it with the validated inputs.</p>
</div>

</div>
<div v-click="1"><ShopFlow scene="validate" /></div>
</div>

<!-- 29–30. NativeUi parses the complete reply before looking up the component class. An unknown component or inputs that don’t match the selected branch show a short message in the chat. -->

---
class: workshop-code component-walkthrough
---

# 3. Define the event bus

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/apps/angular-native/src/app/native-ui.ts">native-ui.ts</a> · NativeUi class excerpt</p>

<div class="scene-grid reversed">
<div>

<!-- demo-source: apps/angular-native/src/app/native-ui.ts -->
```ts {1,3,5-6|7-8|9-10}
type NativeEvent = z.infer<typeof categoryAction>;
// …
export class NativeUi {
  // …
  private readonly events =
    new BehaviorSubject<NativeEvent | null>(null);
  readonly events$ = this.events.pipe(
    skip(1),
    filter((event) => event !== null),
  );
  // …
}
```

<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0">The private <code>BehaviorSubject</code> starts with <code>null</code>, meaning no action has happened yet.</p>
  <p v-else-if="$clicks === 1">A new subscriber receives the current value immediately. <code>skip(1)</code> discards it so chat never repeats an earlier click.</p>
  <p v-else><code>events$</code> exposes fresh, non-null actions. The service keeps the subject private.</p>
</div>

</div>
<dl class="session-recap">
  <dt>Chat subscribes</dt><dd>Skip the seed or the most recent click.</dd>
  <dt>Asha clicks Stock</dt><dd>Deliver the new action to chat.</dd>
</dl>
</div>

<!-- 30–32. Follow the initial value and a later Stock click. RxJS applies skip(1) per subscription, so a subscriber added after a click skips the cached action too. -->

---
class: workshop-code component-walkthrough
---

# Validate actions before publishing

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
```ts {none|3-4|5}{at:1}
export class NativeUi {
  // …
  publish(event: NativeEvent) {
    const result = categoryAction.safeParse(event);
    if (result.success) this.events.next(result.data);
  }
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

<!-- 32–34. Read the click fields against the schema. The service checks shape. During the next turn, the graph checks whether the reply ID, month, and category still match the active chart. -->

---
class: workshop-code component-walkthrough
---

# 4. Inject the service and render the card

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/apps/angular-native/src/app/native-result.ts">native-result.ts</a> · NativeResult class and template</p>

<div class="scene-grid reversed" style="--slidev-code-font-size: 15px">
<div>

<!-- demo-source: apps/angular-native/src/app/native-result.ts -->
```ts {1-3|5-7|none}{at:1}
export class NativeResult {
  readonly result = input.required<Reply>();
  private readonly nativeUi = inject(NativeUi);
  // …
  protected readonly card = computed(() =>
    this.nativeUi.resolve(this.result().wire),
  );
  // …
}
```

<!-- demo-source: apps/angular-native/src/app/native-result.ts -->
```html {none|none|1-5}{at:1}
@if (card(); as current) {
  <ng-container
    *ngComponentOutlet="current.component;
                        inputs: current.inputs"
  />
}
```

<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0"><code>NativeResult</code> receives the reply and injects the instance provided by <code>App</code>.</p>
  <p v-else-if="$clicks === 1"><code>card()</code> resolves the reply into an Angular class and inputs.</p>
  <p v-else><code>NgComponentOutlet</code> mounts that class and binds the validated inputs.</p>
</div>
</div>
<ShopPreview />
</div>

<!-- 34–36. Trace the injected service, computed card, and outlet. Angular receives data for every card and interactive for the chart. -->

---
class: workshop-code component-walkthrough
---

# The chart owns its selection

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/libs/chat-ui/src/result-cards.ts">result-cards.ts</a> · ExpenseChart</p>

<div class="scene-grid reversed">
<div>

<!-- demo-source: libs/chat-ui/src/result-cards.ts -->
```ts {1-5|10|4-5,11}
export class ExpenseChart {
  readonly data = input.required<Breakdown>();
  readonly interactive = input(false);
  readonly categorySelected =
    output<ExpenseCategory>();
  // …
  protected selectCategory(
    category: ExpenseCategory,
  ) {
    this.selectedCategory.set(category);
    this.categorySelected.emit(category);
  }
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

<!-- 36–37. Start with the chart input and interactive flag. Choose Stock with the keyboard. The selection lives on this chart instance and resets if its month changes. The output supplies the category only. -->

---
class: workshop-code component-walkthrough
---

# 5. Wire the chart output to the bus

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/apps/angular-native/src/app/native-result.ts">native-result.ts</a> · NativeResult class excerpt</p>

<div class="scene-grid reversed" style="--slidev-code-font-size: 14px">
<div>

<!-- demo-source: apps/angular-native/src/app/native-result.ts -->
```ts {3-10|11-16|18}
export class NativeResult {
  // …
  constructor() {
    afterRenderEffect({
      read: (onCleanup) => {
        const replyId = this.result().id;
        const chart = this.outlet()?.componentInstance;
        if (!(chart instanceof ExpenseChart)) return;
        const selection = chart.categorySelected
          .subscribe((category) => {
            this.nativeUi.publish({
              action: 'open_category',
              replyId,
              month: chart.data().month,
              category,
            });
          });
        onCleanup(() => selection.unsubscribe());
      },
    });
  }
}
```

</div>
<div>
<ShopPreview view="stock" />
<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0">After render, the host subscribes to <code>categorySelected</code> on the chart instance.</p>
  <p v-else-if="$clicks === 1">The host sends Stock, November, and the reply ID to <code>publish()</code>.</p>
  <p v-else>The host unsubscribes before the effect reruns or the host is destroyed.</p>
</div>
</div>
</div>

<!-- 37–41. NgComponentOutlet exposes the rendered instance. The host subscribes to the chart after render and attaches the originating reply ID and month. Angular cleans up the host’s subscription before rebinding or on destruction. -->

---
class: workshop-code component-walkthrough
---

# 6. Wire the bus to chat

<div class="scene-grid reversed">
<div>
<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/apps/angular-native/src/app/app.ts">app.ts</a> · Chat subscription</p>

<!-- demo-source: apps/angular-native/src/app/app.ts -->
```ts {1-6|8-9|7}
export class App {
  private readonly chat =
    viewChild.required(ShopChat);

  constructor() {
    inject(NativeUi).events$
      .pipe(takeUntilDestroyed())
      .subscribe((event) =>
        this.chat().requestCategory(event),
      );
  }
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

<!-- 41–44. Follow the event from the service to requestCategory. This is the point where a local UI event becomes a request for the next chat turn. -->

---
class: workshop-code component-walkthrough
---

# The click becomes the next turn

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/libs/chat-ui/src/chat.ts">chat.ts</a> · Excerpt</p>

<div class="scene-grid reversed">
<div>

<!-- demo-source: libs/chat-ui/src/chat.ts -->
```ts {8|9|10-13}
export class ShopChat implements OnInit {
  // …
  readonly requestCategory = (value: unknown) => {
    const parsed = categoryAction.safeParse(value);
    if (!parsed.success || this.blocked()) return;
    void this.start({
      request: {
        renderer: this.format(),
        requestId: crypto.randomUUID(),
        turn: {
          kind: 'category', detail: parsed.data,
        },
      },
      // …
    });
  };
  // …
}
```

</div>
<div>
<ShopPreview view="stock" />
<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0">Chat includes the active renderer so the reply uses the right format.</p>
  <p v-else-if="$clicks === 1">A fresh request ID lets chat match the saved result to this turn.</p>
  <p v-else>The graph checks the reply ID, month, and category before the lookup.</p>
</div>
</div>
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
```ts {none|3-6|7-8}{at:1}
export class ShopChat implements OnInit {
  // …
  ngOnInit() {
    const saved =
      localStorage.getItem(this.storageKey);
    if (saved) {
      this.threadId.set(saved);
      void this.restore(saved);
    }
  }
  // …
}
```

</div>
<div>
<ShopFlow scene="queue" />
<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0">When the SDK receives a thread ID, chat saves it in <code>localStorage</code>.</p>
  <p v-else-if="$clicks === 1">When Asha reopens the chat, Angular looks up the ID it saved.</p>
  <p v-else><code>restore</code> loads the same thread from Skein and shows the Stock table once the queued run finishes.</p>
</div>
</div>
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

<ShopHandoff :part="2" title="From Angular cards to JSON Render and A2UI" />

<!-- 58–60. Compare the same reply across all three renderers. Note that Asha’s selection still opens Stock. Session 3 uses a JSON Render spec. Session 4 uses A2UI surface messages. -->
