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

# The same chart, driven by JSON

<div class="scene-grid balanced">
  <div class="stack">
    <p class="question">Can a JSON spec describe the chart and its buttons?</p>
    <p>We’ll trace the catalog, the spec, and the Stock action in <code>ngx-json-render</code>.</p>
  </div>
  <ShopPreview selected />
</div>

<ShopDemoLink renderer="json-render" :port="4201" />

<!-- 00–05. Open the json-render app and ask the same November expenses question. Point out the Stock button, then open Inspect messages to see the spec. -->

---
clicks: 2
---

<RendererConcept renderer="json" />

<!-- 05–08. Start with the shelf plan. Play the layout, rendered chart, and button action. The app will use the same Stock follow-up as Session 2. -->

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
  <p v-if="$clicks === 0">The catalog checks <code>props.data</code> against the same expense breakdown schema used in Session 2.</p>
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

<!-- 12–16. Open ChartElement and show its data input binding. Point out strict validation in the json-render binding. -->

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

<!-- 16–25. Read root and elements in the inspector. Follow result to ExpenseChart and category_0 to the first button. These are element IDs. Stack, ExpenseChart, and CategoryButton are catalog types. -->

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
  <p v-else-if="$clicks === 1">The Angular button emits <code>press</code>. The spec binds that event to the category action.</p>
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

<!-- 34–43. Click Show Stock. Start with onAction in the renderer binding, then follow selected to the chat callback. Point out that the previous session already covered the shared agent loop. -->

---

# Asha asks for one more bag

<div class="scene-grid balanced">
  <div class="stack">
    <p class="question">Make it 25 bags from the same supplier.</p>
    <p>Which proposal can Asha approve?</p>
    <p v-click class="notice">The revised proposal has its own approval ID and totals KSh 7,000.</p>
  </div>
  <div v-click="1"><ShopPreview view="approval" :quantity="25" /></div>
</div>

<!-- 43–54. Draft the order, then enter the revision in the app. Show the old 24-bag proposal still in chat, the new 25-bag approval, and the saved receipt after approval. -->

---
layout: center
---

<ThankYou :part="3" />

<!-- 54–58. Compare the chart and approval in the inspector. Both use the same catalog and renderer, with different specs. -->

---
clicks: 2
---

<ShopHandoff :part="3" title="Next, render the reply on an A2UI surface" />

<!-- 58–60. Replay the handoff and bring the audience back to the same shop workflow. -->
