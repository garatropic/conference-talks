---
theme: default
layout: default
colorSchema: light
title: JSON Render in Angular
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

<ShopCover :part="3" title="JSON Render in Angular" />

---

# Asha wants one more bag of rice

<div class="scene-grid balanced">
  <div class="stack">
    <p>Session 2 left a 24-bag rice order waiting for approval. Asha wants 25 from the same supplier.</p>
    <p>We’ll retrace the Stock click in JSON Render, then change the order and approve it.</p>
  </div>
  <ShopPreview view="approval" />
</div>

<ShopDemoLink renderer="json-render" :port="4201" />

<!-- 00–05. Start at the decision we left open in Session 2. East Market Wholesale quoted 24 bags at KSh 280 each, KSh 6,720 total. Before presenting, open a fresh json-render chat and load November expenses. Switch to it now to retrace how Asha got here. Point to Show Stock and open Inspect messages. Leave the click for the action walkthrough. -->

---
clicks: 2
---

<RendererConcept renderer="json" />

<!-- 05–08. Start with the shelf plan. Play the layout, rendered chart, and button action. The same components and agent are available. This time a spec describes the layout and binds the action. -->

---
class: workshop-code component-walkthrough
---

# The catalog sets the rules

<div class="scene-grid balanced" style="--slidev-code-font-size: 14px">
<div>

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/apps/angular-json-render/src/app/catalog.ts">catalog.ts</a> · Allowed data</p>

<!-- demo-source: apps/angular-json-render/src/app/catalog.ts -->
```ts {2|none}{at:1}
ExpenseChart: {
  props: z.object({ data: breakdown }),
  description: 'Expense donut and totals.',
},
```

</div>
<div>

<p class="label">catalog.ts · Angular registry</p>

<!-- demo-source: apps/angular-json-render/src/app/catalog.ts -->
```ts {none|3}{at:1}
export const registry = {
  Stack,
  ExpenseChart: ChartElement,
  DataTable: TableElement,
  ApprovalSummary: ApprovalElement,
  CategoryButton,
} satisfies ComponentRegistry;
```

</div>
</div>

<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0">The catalog declares what a chart accepts. <code>props.data</code> uses the expense breakdown schema from Session 2.</p>
  <p v-else>The registry maps <code>ExpenseChart</code> to <code>ChartElement</code>, which passes the parsed data to the shared Angular chart.</p>
</div>

<!-- 08–12. Match ExpenseChart in both snippets. The next slide opens the adapter class from the registry. -->

---
class: workshop-code component-walkthrough
---

# ChartElement renders the Angular chart

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/apps/angular-json-render/src/app/catalog.ts">catalog.ts</a> · ChartElement class</p>

<div class="scene-grid reversed">
<div>

<!-- demo-source: apps/angular-json-render/src/app/catalog.ts -->
```ts {8-9|10-12|3,5-6}
@Component({
  selector: 'shop-json-chart',
  imports: [ExpenseChart],
  // …
  template:
    '<shop-expense-chart [data]="data()" />',
})
class ChartElement {
  private readonly context = injectRenderContext();
  protected readonly data = computed(() =>
    breakdown.parse(this.context.props()['data']),
  );
}
```

<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0"><code>ChartElement</code> reads the element’s renderer context.</p>
  <p v-else-if="$clicks === 1">The computed value parses the chart data from the spec.</p>
  <p v-else>The template passes that data to the same <code>ExpenseChart</code> from Session 2.</p>
</div>

</div>
<ShopPreview />
</div>

<!-- 12–16. Open ChartElement and show its data input binding. The renderer validates the spec in strict mode, and the adapter parses the chart data before binding it. -->

---
class: workshop-code component-walkthrough
---

# The spec arranges the chart and buttons

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/libs/contracts/src/wire.ts">wire.ts</a> · Excerpt</p>

<div class="scene-grid reversed">
<div>

<!-- demo-source: libs/contracts/src/wire.ts -->
```ts {1-4|6-7|8-10}
root: 'root',
elements: {
  root: {
    type: 'Stack',
    props: {},
    children: [
      'result',
      ...details.map(
        (_, index) => 'category_' + index,
      ),
    ],
  },
```

<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0">The renderer starts at the element with ID <code>root</code>. Its catalog type is <code>Stack</code>.</p>
  <p v-else-if="$clicks === 1"><code>result</code> is the first child, so Asha sees the expense chart first.</p>
  <p v-else>Each category adds a button ID after the chart. The child list sets the order.</p>
</div>

</div>
<ShopPreview selected />
</div>

<!-- 16–25. Read root and elements in the inspector. Follow result to ExpenseChart and category_0 to Show Stock. Point out the difference between the element IDs in this reply and their catalog types. -->

---
class: workshop-code component-walkthrough
---

# What does the Stock button send?

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/libs/contracts/src/wire.ts">wire.ts</a> · Category button excerpt</p>

<div class="scene-grid reversed">
<div>

<!-- demo-source: libs/contracts/src/wire.ts -->
```ts {2-3|5-6|7}
{
  type: 'CategoryButton',
  props: { label: 'Show ' + detail.category },
  children: [],
  on: {
    press: {
      action: 'open_category', params: detail,
    },
  },
}
```

<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0">The spec picks <code>CategoryButton</code> and gives it the label <strong>Show Stock</strong>.</p>
  <p v-else-if="$clicks === 1">The button emits <code>press</code> through its render context. The spec binds that event to <code>open_category</code>.</p>
  <p v-else>The renderer calls <code>open_category</code> with the category, month, and reply ID in <code>params</code>.</p>
</div>

</div>
<div>
<div style="--slidev-code-font-size: 14px">
<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/apps/angular-json-render/src/app/catalog.ts">catalog.ts</a> · CategoryButton class</p>

<!-- demo-source: apps/angular-json-render/src/app/catalog.ts -->
```ts {1-6|none|none}{at:1}
class CategoryButton {
  protected readonly context =
    injectRenderContext<{
      label: string
    }>();
}
```

</div>
<div class="chat-bubble user-bubble"><span>Asha clicks</span>Show Stock</div>
</div>
</div>

<!-- 25–34. Open the catalog and follow the button’s context.emit('press') call. In the inspector identify detail.category, detail.month, and detail.replyId. -->

---
class: workshop-code component-walkthrough
---

# The renderer hands the action to chat

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/apps/angular-json-render/src/app/app.ts">app.ts</a> · JsonResult class excerpt</p>

<div class="scene-grid reversed">
<div>

<!-- demo-source: apps/angular-json-render/src/app/app.ts -->
```ts {1,5-8|9|3,10}
class JsonResult {
  readonly result = input.required<Reply>();
  readonly selected = output<unknown>();
  // …
  protected readonly handle = (
    action: string,
    params?: Record<string, unknown>,
  ) => {
    if (action === 'open_category')
      this.selected.emit({ action, ...params });
  };
}
```

<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0">The renderer calls <code>handle</code> with the action name and parameters from the spec.</p>
  <p v-else-if="$clicks === 1">The handler checks for <code>open_category</code>, the action bound to Asha’s button.</p>
  <p v-else>The <code>selected</code> output passes the action to the shared chat handler, which requests the Stock rows.</p>
</div>

</div>
<ShopPreview view="stock" />
</div>

<!-- 34–43. Click Show Stock and show the three ledger rows in the same chat. Trace onAction to handle, then selected to the shared requestCategory callback. Next, use the Draft rice order shortcut to return to the 24-bag proposal from Session 2. -->

---
clicks: 2
---

# Asha asks for one more bag

<div class="scene-grid balanced">
  <div class="stack">
    <div aria-live="polite">
      <template v-if="$clicks === 0">
        <p class="question">“Make it 25 bags from the same supplier.”</p>
        <p>Asha selects <strong>Request changes</strong> on the 24-bag proposal.</p>
      </template>
      <p v-else-if="$clicks === 1">Skein resumes the graph. The agent drafts a new proposal for KSh 7,000. Only this proposal can be approved.</p>
      <p v-else>Asha approves 25 bags. The receipt shows the saved order number and KSh 7,000 total.</p>
    </div>
    <p class="notice">The JSON spec selects the approval card. Chat handles the decision.</p>
  </div>
  <ShopPreview :view="$clicks === 2 ? 'receipt' : 'approval'" :quantity="$clicks === 0 ? 24 : 25" />
</div>

<!-- 43–54. Show the KSh 6,720 draft. Use Request changes, type “Make it 25 bags from the same supplier,” and send the revision. Reveal the new card. Point to the old 24-bag card in history and the controls on the new proposal only. In Inspect messages match the result element’s ApprovalSummary type to the catalog. Approve once and read the real order number and KSh 7,000 receipt. Advance to the receipt illustration. -->

---
layout: center
---

<ThankYou :part="3" />

<!-- 54–58. Recap that one catalog rendered the chart and the order. The Stock action started a new turn on the same thread. The approval decision resumed an interrupted run. Share the slides and take questions. -->

---
clicks: 2
---

<ShopHandoff :part="3" title="Next, render the reply on an A2UI surface" />

<!-- 58–60. Preview how A2UI uses a surface and its own messages for the same results. The next session will replay the original 24-bag draft and restart Skein while it’s waiting. The approved 25-bag order stays in this session’s chat. -->
