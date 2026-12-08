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
```ts {2}
ExpenseChart: {
  props: z.object({ data: breakdown }),
  description: 'Expense donut and totals.',
},
```

</div>
<div>

<p class="label">catalog.ts · Angular registry</p>

<!-- demo-source: apps/angular-json-render/src/app/catalog.ts -->
```ts {3}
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

<p>The catalog checks the data. The registry maps each name to an Angular component.</p>

<!-- 08–16. Match ExpenseChart in both snippets. Show ChartElement passing its parsed data into the chart from Session 2. Point out strict validation in the json-render binding. -->

---
class: workshop-code component-walkthrough
---

# The spec arranges the chart and buttons

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/libs/contracts/src/wire.ts">wire.ts</a> · Excerpt</p>

<div class="scene-grid reversed">
<div>

<!-- demo-source: libs/contracts/src/wire.ts -->
```ts {1-4|5-11|all}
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

<p>The root Stack lists the chart first, then the category buttons.</p>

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
```ts {1-4|5-11|all}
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

<p>The catalog renders the button. The spec binds its action.</p>

</div>
<ShopPreview selected />
</div>

<!-- 25–34. Open the catalog and follow the button’s context.emit('press') call. In the inspector identify detail.category, detail.month, and detail.replyId. -->

---
class: workshop-code component-walkthrough
---

# The renderer hands the action to chat

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/apps/angular-json-render/src/app/app.ts">app.ts</a> · Angular action handler</p>

<div class="scene-grid reversed">
<div>

<!-- demo-source: apps/angular-json-render/src/app/app.ts -->
```ts {1-4|5-6|all}
protected readonly handle = (
  action: string,
  params?: Record<string, unknown>,
) => {
  if (action === 'open_category')
    this.selected.emit({ action, ...params });
};
```

<p>The same chat handler sends the follow-up. Asha gets the same Stock table.</p>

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
