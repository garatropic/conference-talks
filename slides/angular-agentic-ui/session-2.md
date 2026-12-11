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
clicks: 1
---

# Where did Asha’s money go?

<div class="scene-grid balanced">
  <div class="stack">
    <p>Asha runs a small shop in Nairobi. She’s looking back at November’s expenses.</p>
    <p class="question" v-if="$clicks === 0">What makes up the KSh 66,000 spent on Stock?</p>
    <p class="question" v-else>How did the chart get here? How did one click bring back this table?</p>
    <p class="source-label"><a href="http://127.0.0.1:4200" target="_blank" rel="noopener">Open the live Native Angular demo ↗</a></p>
    <a class="demo-repo-qr" href="https://github.com/skein-js/angular-a2ui-demo#run-it-locally">
      <img src="./assets/shop-demo-qr.png" alt="" width="116" height="116" />
      <span>Scan for demo code and setup</span>
    </a>
  </div>
  <ShopPreview :view="$clicks === 0 ? 'chart' : 'stock'" />
</div>

<style scoped>
.demo-repo-qr { display: flex; align-items: center; gap: 12px; width: fit-content; font-size: 16px; }
.demo-repo-qr img { display: block; width: 116px; height: 116px; }
</style>

<!-- 00–05. Before people join, start the demo and open November expenses in a fresh chat. Give people a moment to scan the demo repository. Point out KSh 120,000 total and Stock at 55%. Click Stock live and keep the new table in the conversation. If the request is still running, open Shop Pulse to show the tool activity. Then return to the deck and advance once. If the connection stalls, advance to the seeded preview. Say “You’ve seen the chart and what happens when Asha clicks. Let’s follow the data first.” -->

---

# What data can Asha ask about?

<div class="scene-grid balanced">
  <div class="stack">
    <p>The demo starts with synthetic shop records in PostgreSQL.</p>
    <dl class="session-recap">
      <dt>Sales, expenses and budgets</dt><dd>Compare months and explain spending.</dd>
      <dt>Inventory and supplier offers</dt><dd>Check stock, prices and delivery times.</dd>
      <dt>Invoices and customer orders</dt><dd>Find balances due and order status.</dd>
    </dl>
    <p class="source-label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/5662960164beced2ab4f4ff669c6b0c1125252a1/database/02-seed.sql">Shop seed data</a> · <a href="https://github.com/skein-js/angular-a2ui-demo/blob/5662960164beced2ab4f4ff669c6b0c1125252a1/docs/tools.md">Tool reference</a></p>
  </div>
  <div class="app-card">
    <header style="padding: 15px; background: var(--wash)">
      <h2 style="font-size: 22px">November ledger · Stock</h2>
    </header>
    <table aria-label="November Stock expenses in Kenyan shillings" style="margin: 0; font-size: 17px">
      <thead><tr><th scope="col">Date</th><th scope="col">Description</th><th scope="col" style="text-align: right">Amount</th></tr></thead>
      <tbody>
        <tr><td>5 Nov</td><td>Dry goods</td><td style="text-align: right">KSh 42,000</td></tr>
        <tr><td>12 Nov</td><td>Beverages</td><td style="text-align: right">KSh 18,000</td></tr>
        <tr><td>20 Nov</td><td>Household goods</td><td style="text-align: right">KSh 6,000</td></tr>
      </tbody>
      <tfoot><tr><th scope="row" colspan="2">Stock total</th><td style="text-align: right"><strong>KSh 66,000</strong></td></tr></tfoot>
    </table>
  </div>
</div>

<!-- 05–07. Point to these three rows and match them to the live Stock table. They’re one category out of six November ledger entries. The database also has sales and budgets for October and November, plus the stock and supplier records we’ll use for the order. Ask: “What does Gemini get to see when it needs those numbers?” -->

---
clicks: 4
---

# How the agent looks up November

<div class="scene-grid" style="grid-template-columns: minmax(0, .76fr) minmax(0, 1.24fr)">
  <div class="stack">
    <dl class="session-recap">
      <dt>Skein JS</dt><dd>Hosts the shop graph for Angular.</dd>
      <dt>LangGraph.js</dt><dd>Routes between model and tools.</dd>
      <dt>Gemini</dt><dd>Chooses tools and reads their results.</dd>
    </dl>
    <p class="source-label"><a href="https://skein.js.org/">Skein JS</a> · <a href="https://github.com/skein-js/angular-a2ui-demo/blob/5662960164beced2ab4f4ff669c6b0c1125252a1/apps/expense-agent/src/graph.ts">Shop graph source</a></p>
    <a class="skein-repo-qr" href="https://github.com/skein-js/skein-js">
      <img src="./assets/skein-github-qr.png" alt="" width="116" height="116" />
      <span>Star Skein JS on GitHub</span>
    </a>
  </div>
  <ShopAgentFlow />
</div>

<style scoped>
.skein-repo-qr { display: flex; align-items: center; gap: 12px; width: fit-content; font-size: 17px; }
.skein-repo-qr img { display: block; width: 116px; height: 116px; }
</style>

<!-- 07–10. Say that you created Skein JS and that the Angular SDK talks directly to it. The QR code opens the Skein JS repository. Follow START to start to model. Advance to monthly_expenses and point to the curved edge returning the tool result to model. Advance again for show_result, then follow the exit from tools to END. This is the read path for one question. The Stock click starts a new turn, and the rice order later takes the approval branch. -->

---

<EditorWalkthrough
  title="The graph reads November’s expenses"
  resume="Stock accounts for 55%"
  :stops='[
    {"file": "apps/expense-agent/src/graph.ts", "anchor": "addNode(", "detail": "Follow the loop from the model to the tools and back."},
    {"file": "apps/expense-agent/src/workflow/model.ts", "anchor": "callModel", "detail": "Find where the model sees the tool definitions and conversation."},
    {"file": "apps/expense-agent/src/tools.ts", "anchor": "monthly_expenses", "detail": "Show the month input and where the expense amounts come from."}
  ]'
/>

<!-- 10–16. Say “We’ve seen the Stock rows. Let’s trace how the chart got its numbers.” Pause here and share the editor. Start at graph.ts, then follow callModel and monthly_expenses. In the tool definition point out the name, Zod month schema and monthlyExpenses call. Keep the SQL detail for questions. Return to this slide and advance to Stock accounts for 55%. Open the saved renderer payload in the same chat if useful. -->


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
  <p v-if="$clicks === 0">The backend builds the reply from the tool result. <code>component</code> tells Angular which card to show.</p>
  <p v-else-if="$clicks === 1">The card receives November’s total of KSh 120,000 as a number.</p>
  <p v-else>Stock’s share of <code>0.55</code> displays as 55%. <code>interactive</code> makes the categories clickable. The live reply includes all four.</p>
</div>
</div>
<ShopPreview :selected="$clicks === 2" />
</div>

<!-- 16–18. Select Inspect on the November chart reply and open Renderer payload. The saved chart contains all four categories. Once the Stock table arrives, the older chart becomes read-only, so its payload may show interactive set to false. Ask “What keeps this payload from mounting the wrong component?” -->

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

<!-- 18–20. Introduce the catalog and the event bus as the two parts of NativeUi. Stick with the top row for now. Reveal the bottom row as a preview of where the Stock click will go. -->

---

<EditorWalkthrough
  title="A card becomes a conversation turn"
  resume="Asha needs to restock rice"
  :stops='[
    {"file": "apps/angular-native/src/app/native-ui.ts", "anchor": "resolve(", "detail": "Validate the reply and look up its component. Find the event stream in the same service."},
    {"file": "apps/angular-native/src/app/native-result.ts", "anchor": "ngComponentOutlet", "detail": "Mount the chart. Add the month and reply ID when it emits Stock."},
    {"file": "apps/angular-native/src/app/chat/chat.ts", "anchor": "readonly requestCategory", "detail": "Turn the validated action into a request on Asha’s thread."}
  ]'
/>

<!-- 20–44. Pause here and switch to the editor. In NativeUi show resolve, publish and events$. In NativeResult point to the outlet inputs and categorySelected subscription. If you want to show where the category comes from, open cards/expense-chart.ts at selectCategory. In app.ts follow the subscription to requestCategory and stop in chat/chat.ts. ChatConnection.send is a useful optional stop for the thread ID. Return to this slide. Say “We know what Stock cost. What’s actually running low?” Advance to Asha needs to restock rice. -->


---

# Asha needs to restock rice

<div class="scene-grid balanced">
  <div class="stack">
    <p class="question">Stock was our biggest expense. What are we actually running low on?</p>
    <p>Six bags of rice are available. Asha’s reorder threshold is twelve.</p>
    <p class="source-label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/5662960164beced2ab4f4ff669c6b0c1125252a1/database/02-seed.sql">Seeded inventory and supplier offers</a></p>
  </div>
  <div class="app-card">
    <header style="padding: 15px; background: var(--wash)">
      <h2 style="font-size: 22px">Supplier offers · Rice 2 kg</h2>
    </header>
    <table aria-label="Supplier offers for rice" style="margin: 0; font-size: 17px">
      <thead><tr><th scope="col">Supplier</th><th scope="col">Per bag</th><th scope="col">Minimum</th><th scope="col">Lead time</th></tr></thead>
      <tbody>
        <tr><th scope="row">East Market</th><td>KSh 280</td><td>24 bags</td><td>2 days</td></tr>
        <tr><th scope="row">West Market</th><td>KSh 295</td><td>12 bags</td><td>4 days</td></tr>
      </tbody>
    </table>
  </div>
</div>

<!-- 44–50. Return to the same live chat. Click Low stock, then Compare rice suppliers. East Market has the lower price per bag and shorter lead time, with a 24-bag minimum. Ask for the draft with the Draft rice order shortcut, then return to the deck to show how it pauses. -->

---

<EditorWalkthrough
  title="The graph pauses before saving"
  resume="The rice order waits for Asha"
  :stops='[
    {"file": "apps/expense-agent/src/approval.ts", "anchor": "prepareChange", "detail": "Read the supplier details and create the proposal Asha will review."},
    {"file": "apps/expense-agent/src/workflow/approval.ts", "anchor": "reviewChange", "detail": "Pause with the approval ID and the exact order details."}
  ]'
/>

<!-- 50–54. When the live draft is visible, pause here and switch to the editor. Show prepareChange reading current details, then show the interrupt in reviewChange. Point out the separate applyApprovedChange function and stop before the write. Return to the deck and advance to The rice order waits for Asha. -->


---

# The rice order waits for Asha

<div class="scene-grid balanced">
  <div class="stack">
    <p>Asha can approve, request changes, or reject the 24-bag draft.</p>
    <p>Leave the KSh 6,720 proposal waiting. In Session 3, we’ll start a new draft with the same supplier and edit its quantity.</p>
    <p class="appendix-navigation source-label"><Link :to="$nav.total - 1">Continue to Q&amp;A</Link></p>
  </div>
  <ShopPreview view="approval" />
</div>

<!-- 54–55. Point to the live approval and leave it pending. Return to this slide and choose Continue to Q&A. The reference slides are available if someone wants to revisit the code. -->

---

# Code and setup reference

<div class="stack">
  <p>Run the Skein server and open the Native Angular app before presenting.</p>
  <p>The following slides cover the live editor tour, setup, and saved conversation.</p>
  <p class="appendix-navigation"><Link :to="$nav.total - 1">Skip to Q&amp;A</Link></p>
  <ShopDemoLink renderer="Native Angular" :port="4200" />
</div>

<style scoped>
:global(.print-slide-container) .appendix-navigation { display: none; }
</style>

<!-- Optional reference. Use Skip to Q&A to go directly to the closing slide. Return here for questions about setup or implementation details. -->

---
class: workshop-code component-walkthrough
---

# Connect the shop tools to Gemini

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/5662960164beced2ab4f4ff669c6b0c1125252a1/apps/expense-agent/src/workflow/model.ts">model.ts</a> · The model call and the tool step</p>

<div class="scene-grid reversed" style="--slidev-code-font-size: 14px">
<div>

<!-- demo-source: apps/expense-agent/src/workflow/model.ts -->
```ts {1-3|none|none}{at:1}
const answer = await createModel()
  .bindTools(tools)
  .invoke([instructions, ...state.messages]);
```

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/5662960164beced2ab4f4ff669c6b0c1125252a1/apps/expense-agent/src/workflow/tools.ts">tools.ts</a> · Execute and record</p>

<!-- demo-source: apps/expense-agent/src/workflow/tools.ts -->
```ts {none|1-9|11-15}{at:1}
const selected = readableTools.find(
  (entry) => entry.name === call.name,
);
if (!selected)
  throw new Error('Unknown shop tool.');
return {
  kind: 'read',
  result: await selected.invoke(call.args),
};
// …
return new ToolMessage({
  tool_call_id: call.id ?? call.name,
  name: call.name,
  content,
});
```

</div>
<div>
<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0"><code>bindTools</code> tells Gemini which tools it can call and what arguments each accepts.</p>
  <p v-else-if="$clicks === 1">Gemini requests a tool by name. The graph runs its server-side handler with the supplied arguments.</p>
  <p v-else>The graph adds the result as a <code>ToolMessage</code>. Gemini reads it on the next pass through the model node.</p>
</div>
</div>
</div>

<!-- Reference. Open callModel in workflow/model.ts and executeTool and recordToolResult in workflow/tools.ts. The database connection belongs to the server-side handlers. Shop Pulse can show the tool name while a request runs. Use Inspect on the finished reply to show the saved result. -->

---
class: workshop-code component-walkthrough
---

# A tool reads November’s expenses

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/5662960164beced2ab4f4ff669c6b0c1125252a1/apps/expense-agent/src/tools.ts">tools.ts</a> · LangChain tool definition</p>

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
  <p v-else>The handler returns the category amounts, total and shares. Gemini then asks for a chart from those results.</p>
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
    <p class="source-label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/5662960164beced2ab4f4ff669c6b0c1125252a1/apps/expense-agent/src/analysis.ts">PostgreSQL calculation</a></p>
  </div>
</div>
</div>

<!-- Reference. Match the month in the tool example to the month in the saved chart data. PostgreSQL groups the ledger entries by category. The handler computes the total and divides each amount by that total. Gemini then calls show_result to select the chart, using the amounts from this tool result. -->

---
class: workshop-code component-walkthrough
---

# One service for chat and its cards

<div class="scene-grid reversed">
<div>
<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/5662960164beced2ab4f4ff669c6b0c1125252a1/apps/angular-native/src/app/native-ui.ts">native-ui.ts</a> · Service excerpt</p>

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
<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/5662960164beced2ab4f4ff669c6b0c1125252a1/apps/angular-native/src/app/app.ts">app.ts</a> · Component provider</p>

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

<!-- Reference. The provider on App gives chat and each card host one NativeUi instance. Point out why providing the service on an individual card would give it its own event bus. -->

---
class: workshop-code component-walkthrough
---

# One schema checks the whole reply

<div class="scene-grid reversed">
<div>
<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/5662960164beced2ab4f4ff669c6b0c1125252a1/libs/contracts/src/shop.ts">shop.ts</a> · Complete native card union</p>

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

<!-- Reference. Show the three allowed names and their matching inputs. The live chart and Stock table already gave the audience two of those cards. Point to ApprovalSummary as the card they’ll see when Asha drafts the order. -->

---
class: workshop-code component-walkthrough
---

# The catalog resolves the card

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/5662960164beced2ab4f4ff669c6b0c1125252a1/apps/angular-native/src/app/native-ui.ts">native-ui.ts</a> · Angular service</p>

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

<!-- Reference. Follow the actual ExpenseChart payload into resolve(). Show a formatted amount failing validation, then map the valid card name to the Angular class and pass through the inputs. -->

---
class: workshop-code component-walkthrough
---

# Angular mounts the chart

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/5662960164beced2ab4f4ff669c6b0c1125252a1/apps/angular-native/src/app/native-result.ts">native-result.ts</a> · NativeResult class and template</p>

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

<!-- Reference. Follow the host’s input through its computed card to NgComponentOutlet. Then ask: “What does this chart send when Asha clicks Stock?” -->

---
class: workshop-code component-walkthrough
---

# The chart owns its selection

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/5662960164beced2ab4f4ff669c6b0c1125252a1/apps/angular-native/src/app/cards/expense-chart.ts">expense-chart.ts</a> · ExpenseChart</p>

<div class="scene-grid reversed">
<div>

<!-- demo-source: apps/angular-native/src/app/cards/expense-chart.ts -->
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

<!-- Reference. Revisit what the audience saw in the opener. The chart highlights Stock immediately using its own state. It emits just the category. The host supplies the context that lets the agent look up the correct rows. -->

---
class: workshop-code component-walkthrough
---

# The host adds the click’s context

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/5662960164beced2ab4f4ff669c6b0c1125252a1/apps/angular-native/src/app/native-result.ts">native-result.ts</a> · NativeResult class excerpt</p>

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
<ShopPreview selected />
<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0">After render, the host subscribes to <code>categorySelected</code> on the chart instance.</p>
  <p v-else-if="$clicks === 1">The host sends Stock, November, and the reply ID to <code>publish()</code>.</p>
  <p v-else>The host unsubscribes before the effect reruns or the host is destroyed.</p>
</div>
</div>
</div>

<!-- Reference. Trace the chart instance and the output subscription in afterRenderEffect. Show how the host turns Stock into open_category by adding the reply ID and month. The cleanup releases the old subscription. -->

---
class: workshop-code component-walkthrough
---

# The event bus delivers new clicks

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/5662960164beced2ab4f4ff669c6b0c1125252a1/apps/angular-native/src/app/native-ui.ts">native-ui.ts</a> · NativeUi class excerpt</p>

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

<!-- Reference. The host calls publish(). It validates the action before writing to the private BehaviorSubject. Show why skip(1) prevents a subscriber from receiving the previous click. The publish method is in the reference slides. -->

---
class: workshop-code component-walkthrough
---

# Chat listens for category actions

<div class="scene-grid reversed">
<div>
<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/5662960164beced2ab4f4ff669c6b0c1125252a1/apps/angular-native/src/app/app.ts">app.ts</a> · Chat subscription</p>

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

<!-- Reference. Follow events$ into requestCategory on the chat component. The service publishes the category action. Chat owns the network request. -->

---
class: workshop-code component-walkthrough
---

# The click becomes the next turn

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/5662960164beced2ab4f4ff669c6b0c1125252a1/apps/angular-native/src/app/chat/chat.ts">chat.ts</a> · Excerpt</p>

<div class="scene-grid" style="grid-template-columns: minmax(0, 1.2fr) minmax(0, .8fr); --slidev-code-font-size: 14px">
<div>

<!-- demo-source: apps/angular-native/src/app/chat/chat.ts -->
```ts {1-4|7|8-10|none}{at:1}
const parsed = categoryAction.safeParse(value);
if (!parsed.success || this.chat.blocked())
  return;
void this.chat.runOperation({
  request: {
    renderer: this.format(),
    requestId: crypto.randomUUID(),
    turn: {
      kind: 'category', detail: parsed.data,
    },
  },
  // …
});
```

</div>
<div>
<ShopPreview v-if="$clicks < 3" view="stock" />

<div v-show="$clicks === 3">
<p class="label" style="font-size: 15px; margin-top: 10px">ChatConnection.send()</p>

<!-- demo-source: apps/angular-native/src/app/chat/chat-connection.ts -->
```ts {none|none|none|1-4}{at:1}
await this.stream.submit(
  { request: operation.request },
  { threadId: this.threadId() },
);
```
</div>

<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0">The chat shell checks the category action before handing it to ChatSession.</p>
  <p v-else-if="$clicks === 1">A fresh request ID lets chat match the saved result to this turn.</p>
  <p v-else-if="$clicks === 2">The category turn carries Stock, November, and the reply ID. The graph checks all three before the lookup.</p>
  <p v-else><code>injectStream</code> submits the request to Skein on the same thread. The reply adds the Stock table.</p>
</div>
</div>
</div>

<!-- Reference. The shell passes the operation to ChatSession. ChatConnection sends it. The stream connects directly to Skein with assistantId shop and the active thread ID. The graph checks the originating reply, month and category. Gemini requests expense_details. Select Inspect on the Stock reply to see the DataTable payload. -->

---
class: workshop-code component-walkthrough
---

# How the graph pauses for approval

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/5662960164beced2ab4f4ff669c6b0c1125252a1/apps/expense-agent/src/workflow/approval.ts">workflow/approval.ts</a> · Review step</p>

<div class="scene-grid reversed" style="--slidev-code-font-size: 13px">
<div>

<!-- demo-source: apps/expense-agent/src/workflow/approval.ts -->
```ts {2|3-5|1,9-12}
const choice = decision.parse(
  interrupt({
    approvalId: pending.approvalId,
    title: pending.title,
    details: pending.details,
  }),
);
// …
if (choice.approvalId !== pending.approvalId)
  throw new Error(
    'That approval no longer matches the pending change.',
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

<style scoped>
:global(.print-slide-container) .appendix-navigation { display: none; }
</style>

<!-- Reference. Follow interrupt and the approval ID in reviewChange. -->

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

<p class="vspace">One Skein server hosts all three graphs. Each Angular app opens threads for its own graph.</p>

<p class="vspace source-label"><a href="https://docs.langchain.com/oss/javascript/langgraph/overview">LangGraph.js</a> · <a href="https://skein.js.org/">Skein JS</a></p>

<!-- Optional. I created Skein JS, the open-source server used in the demo. The graph defines the model and tool loop. Skein exposes the workflow to Angular and manages the queued run and checkpoint storage. -->

---
class: workshop-code component-walkthrough
---

# Serve the shop graph with Skein JS

<div class="scene-grid" style="grid-template-columns: minmax(0, 1.85fr) minmax(0, .65fr); --slidev-code-font-size: 12px">
<div>

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/5662960164beced2ab4f4ff669c6b0c1125252a1/langgraph.json">langgraph.json</a> · Excerpt</p>

<!-- demo-source: langgraph.json -->
```json {3|4-5}
{
  "graphs": {
    "shop": "./apps/expense-agent/src/graph.ts:graph",
    "shop-json-render": "./apps/expense-agent/src/json-render-graph.ts:graph",
    "shop-a2ui": "./apps/expense-agent/src/a2ui-graph.ts:graph"
  }
}
```

<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0">The path points to <code>graph.ts</code>. The suffix names the <code>graph</code> export Skein loads.</p>
  <p v-else>Each app targets its own graph ID. The three graphs share the shop data and approval workflow.</p>
</div>

</div>
<div class="stack">
  <span class="label">Start the local server</span>
  <p><code>pnpm dev:agent</code></p>
  <p>Skein serves the graph API at <code>127.0.0.1:2024</code>.</p>
</div>
</div>

<!-- Optional. Show the Native Angular graph ID first. Point out the two composition graphs used in the next sessions. The dev command starts Skein with Redis for the queue and PostgreSQL for storage. -->

---
clicks: 2
---

<SkeinTurn />

<!-- Optional. Play the illustration to show the SDK connecting directly to Skein, and distinguish the Redis queue from PostgreSQL checkpoint storage and the separate shop database. -->

---
class: workshop-code component-walkthrough
---

# Install the client dependencies

<div class="scene-grid balanced">
  <div class="stack">
    <p class="label">In the demo repo</p>
    <pre class="code-box compact"><code>pnpm install --frozen-lockfile</code></pre>
    <p class="source-label"><a href="https://github.com/skein-js/angular-a2ui-demo#run-it-locally">Demo quickstart</a></p>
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

<!-- Optional. Open the demo quickstart. Use the lockfile for the demo. In another Angular app, check the Angular and SDK peer dependency ranges before choosing versions. -->

---
class: workshop-code component-walkthrough
---

# Connect Angular to the shop graph

<div class="scene-grid" style="grid-template-columns: minmax(0, 1.2fr) minmax(0, .8fr)">
<div>
<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/5662960164beced2ab4f4ff669c6b0c1125252a1/apps/angular-native/src/app/chat/chat-connection.ts">chat-connection.ts</a> · SDK connection</p>

<!-- demo-source: apps/angular-native/src/app/chat/chat-connection.ts -->
```ts {8|1,6-7,9|10}{at:1}
export class ChatConnection {
  readonly threadId =
    signal<string | null>(null);
  // …
  private readonly stream =
    injectStream<{ request: ChatRequest }>({
      assistantId: 'shop',
      apiUrl: skeinUrl,
      fetch: shopFetch,
      threadId: this.threadId,
      // …
    });
  // …
}
```

</div>
<div style="--slidev-code-font-size: 15px">
<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/5662960164beced2ab4f4ff669c6b0c1125252a1/libs/chat-ui/src/shop-stream.ts">shop-stream.ts</a> · Local API URL</p>

<!-- demo-source: libs/chat-ui/src/shop-stream.ts -->
```ts {1-2|none|none}{at:1}
export const skeinUrl =
  'http://127.0.0.1:2024';
```

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/5662960164beced2ab4f4ff669c6b0c1125252a1/apps/angular-native/src/app/chat/chat-connection.ts">ChatConnection.send()</a> · Send a turn</p>

<!-- demo-source: apps/angular-native/src/app/chat/chat-connection.ts -->
```ts {none|none|1-4}{at:1}
await this.stream.submit(
  { request: operation.request },
  { threadId: this.threadId() },
);
```

</div>
</div>

<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0"><code>apiUrl</code> points the Angular SDK at the running Skein server.</p>
  <p v-else-if="$clicks === 1"><code>injectStream</code> from <code>@langchain/angular</code> targets <code>shop</code>, the ID from <code>langgraph.json</code>. The demo’s <code>shopFetch</code> adds rules for when a turn can start.</p>
  <p v-else><code>submit</code> sends the request. The SDK uses the selected <code>threadId</code> to keep follow-ups in the same conversation.</p>
</div>

<!-- Optional. Show how injectStream uses the HTTP endpoint and the shop assistant ID. submit sends the typed request. shopFetch applies thread status guards to new turns and approval decisions. -->

---
class: workshop-code component-walkthrough
---

# The graph shares the schema with Gemini

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/5662960164beced2ab4f4ff669c6b0c1125252a1/apps/expense-agent/src/workflow/model.ts">workflow/model.ts</a> · Instructions and model call</p>

<div class="scene-grid reversed">
<div>

<!-- demo-source: apps/expense-agent/src/workflow/model.ts -->
```ts {1-5|none}{at:1}
const instructions = new SystemMessage(
  shopInstructions +
    '\n\nNative UI contract:\n' +
    JSON.stringify(z.toJSONSchema(nativeReply)),
);
```

<!-- demo-source: apps/expense-agent/src/workflow/model.ts -->
```ts {none|1-3}{at:1}
const answer = await createModel()
  .bindTools(tools)
  .invoke([instructions, ...state.messages]);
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

<!-- Optional. The graph serializes the same Zod union to JSON Schema and passes it as prompt context. Gemini uses show_result to choose a view and the backend builds the card data from the tool result. The approval card comes from the interrupt path. -->

---
clicks: 2
---

<RendererConcept renderer="native" />

<!-- Optional. Replay the native rendering and selection with the diagram. -->

---
class: workshop-code component-walkthrough
---

# Validate actions before publishing

<div class="scene-grid reversed">
<div>
<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/5662960164beced2ab4f4ff669c6b0c1125252a1/libs/contracts/src/shop.ts">shop.ts</a> · Action contract</p>

<!-- demo-source: libs/contracts/src/shop.ts -->
```ts {1-6|none|none}{at:1}
export const categoryAction = z.object({
  action: z.literal('open_category'),
  replyId: z.uuid(),
  category,
  month,
});
```

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/5662960164beced2ab4f4ff669c6b0c1125252a1/apps/angular-native/src/app/native-ui.ts">native-ui.ts</a> · Publish method</p>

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

<!-- Optional. Read the click fields against the schema. publish checks the action’s shape. The graph checks whether the reply ID, month and category match the active chart before looking it up. -->

---
class: workshop-code component-walkthrough
---

# What if Asha closes the tab?

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/5662960164beced2ab4f4ff669c6b0c1125252a1/apps/angular-native/src/app/chat/chat-connection.ts">ChatConnection</a> and <a href="https://github.com/skein-js/angular-a2ui-demo/blob/5662960164beced2ab4f4ff669c6b0c1125252a1/apps/angular-native/src/app/chat/thread-location.ts">ThreadLocation</a></p>

<div class="scene-grid reversed" style="--slidev-code-font-size: 14px">
<div>

<!-- demo-source: apps/angular-native/src/app/chat/chat-connection.ts -->
```ts {1-4|none|none}{at:1}
onThreadId: (id) => {
  this.threadId.set(id);
  this.location.remember(id);
}
```

<!-- demo-source: apps/angular-native/src/app/chat/thread-location.ts -->
```ts {none|7-9|10}{at:1}
export class ThreadLocation {
  // …
  initialize(format: Renderer): string | null {
    // …
    const params =
      new URL(window.location.href).searchParams;
    const saved = params.has(threadParam)
      ? params.get(threadParam)
      : localStorage.getItem(this.storageKey);
    return threadId.safeParse(saved).data ?? null;
  }
  // …
}
```

</div>
<div>
<ShopFlow scene="queue" />
<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0">When the SDK receives a thread ID, chat saves it in <code>localStorage</code>.</p>
  <p v-else-if="$clicks === 1">Angular checks the thread ID in the URL first. If there is no link, it uses the last ID saved in this renderer.</p>
  <p v-else><code>ChatSession</code> opens the validated thread ID. Chat shows the Stock table once the queued run finishes.</p>
</div>
</div>
</div>

<!-- Optional. Choose Stock on a fresh chart and reload the tab as the request runs. Match the restored thread to the Stock table. -->

---
layout: center
---

<ThankYou :part="2" />

<!-- 55–57. Give the audience a moment to scan the slides. Recap the three steps: validate the reply, mount the card, and send the click back on the same thread. Then advance to preview what changes in Sessions 3 and 4. -->

---
clicks: 2
---

<ShopHandoff :part="2" title="From Angular cards to JSON Render and A2UI" />

<!-- 57–60. Keep Asha’s 24-bag approval as the bridge. Session 3 composes a sales report and an editable rice form. Session 4 composes a budget report and uses a month filter before returning to the original draft. -->
