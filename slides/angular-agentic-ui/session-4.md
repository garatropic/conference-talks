---
theme: default
layout: default
colorSchema: light
title: A2UI surfaces and actions in Angular
author: Maina Wycliffe
info: Agentic UI with Angular · Session 4 of 4
aspectRatio: 16/9
canvasWidth: 980
transition: none
seoMeta:
  ogImage: cover-04.jpg
fonts:
  provider: none
  sans: Arial
  mono: Menlo
---

<ShopCover :part="4" title="A2UI surfaces and actions in Angular" />

---

# The rice order is still waiting

<div class="scene-grid balanced">
  <div class="stack">
    <p>In Session 3, Asha revised the order to 25 bags and approved it.</p>
    <p>We’ll replay the original 24-bag draft in a fresh A2UI chat. What happens if Skein restarts before she approves?</p>
  </div>
  <ShopPreview view="approval" />
</div>

<ShopDemoLink renderer="A2UI" :port="4202" />

<!-- 00–05. Recap the approved KSh 7,000 revision in Session 3, then point to the original KSh 6,720 draft we’ll replay today. Before presenting, open a fresh A2UI chat and load November expenses. Switch to the chart and inspect its A2UI messages. We’ll follow the chart’s Stock click before drafting the order again. -->

---
clicks: 2
---

<RendererConcept renderer="a2ui" />

<!-- 05–08. Use the shelf display as the analogy. In Session 3 one spec arranged the result and bound its action. Here, three A2UI messages build a named surface. Reveal the steps one by one. The demo applies the batch together. -->

---
class: workshop-code component-walkthrough
---

# Three messages build the chart

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/libs/contracts/src/wire.ts">wire.ts</a> · A2UI v1.0 excerpt</p>

<div class="scene-grid reversed">
<div>

<!-- demo-source: libs/contracts/src/wire.ts -->
```ts {2-6|7-12|13-18|all}
[
  { version: '1.0',
    createSurface: {
      surfaceId, catalogId: shopCatalogId,
    },
  },
  { version: '1.0',
    updateComponents: { surfaceId, components: [{
      id: 'root', component: 'ShopResult',
      dataPath: '/result',
    }] },
  },
  { version: '1.0',
    updateDataModel: {
      surfaceId, path: '/result',
      value: { replyId: reply.id, view, interactive },
    },
  },
]
```

</div>
<div>
<ShopFlow scene="surface" />

<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0"><code>createSurface</code> opens an area for this reply and picks its catalog.</p>
  <p v-else-if="$clicks === 1"><code>updateComponents</code> puts <code>ShopResult</code> at the root and points it to <code>/result</code>.</p>
  <p v-else-if="$clicks === 2"><code>updateDataModel</code> writes the reply ID, view data, and interactive flag at <code>/result</code>.</p>
  <p v-else>All three messages use the same <code>surfaceId</code>. Angular applies them as one batch.</p>
</div>
</div>
</div>

<!-- 08–17. The app turns the saved shop reply into A2UI messages with wire.ts. Show the three complete messages in Inspect messages. Match ShopResult to its Angular implementation in the catalog. The Stock table and pending order use the same three message types with their own surface IDs and data. -->

---
class: workshop-code component-walkthrough
---

# Angular mounts the surface by ID

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/apps/angular-a2ui/src/app/app.ts">app.ts</a> · A2uiResult class and template</p>

<div class="scene-grid reversed" style="--slidev-code-font-size: 14px">
<div>

<!-- demo-source: apps/angular-a2ui/src/app/app.ts -->
```ts {1-2|none|none}{at:1}
template:
  '<a2ui-v09-surface [surfaceId]="surfaceId()" />'
```

<!-- demo-source: apps/angular-a2ui/src/app/app.ts -->
```ts {1|7-11|13-15}{at:1}
class A2uiResult implements OnDestroy {
  // …
  constructor() {
    // …
    effect(() => {
      // …
      if (surfaceId === this.mountedSurface) {
        this.renderer.processMessages(
          messages.slice(1),
        );
        return;
      }
      this.removeSurface();
      this.renderer.processMessages(messages);
      this.mountedSurface = surfaceId;
    });
  }
  // …
}
```

</div>
<div>
<ShopPreview />
<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0">The Angular outlet uses the reply’s surface ID. Its selector has <code>v09</code> in the name. The messages use v1.0.</p>
  <p v-else-if="$clicks === 1">For the current surface, skip <code>createSurface</code> and apply the updates.</p>
  <p v-else>For a new ID, remove the old surface and apply the full batch.</p>
</div>
</div>
</div>

<!-- 17–23. Match surfaceId to createSurface from the previous slide. The renderer’s Angular selector keeps v09 in its name. The demo messages use version 1.0. On an existing surface the app skips the createSurface message and applies the updates. -->

---
class: workshop-code component-walkthrough
---

# Stock opens the same ledger rows

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/apps/angular-a2ui/src/app/catalog.ts">catalog.ts</a> · ShopResult class excerpt</p>

<div class="scene-grid reversed">
<div>

<!-- demo-source: apps/angular-a2ui/src/app/catalog.ts -->
```ts {1-6,8-10|11-15|17}
class ShopResult
  extends CatalogComponent<typeof component> {
  // …
  protected select(
    selected: z.infer<typeof category>,
  ) {
    // …
    void surface.dispatchAction(
      {
        name: 'open_category',
        context: {
          category: selected,
          month: result.view.data.month,
          replyId: result.replyId,
        },
      },
      this.componentId(),
    );
  }
}
```

</div>
<div>
<ShopPreview view="stock" />
<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0">When Asha chooses Stock, <code>ShopResult</code> dispatches <code>open_category</code> on its surface.</p>
  <p v-else-if="$clicks === 1">Stock, month, and reply ID identify the chart selection.</p>
  <p v-else>The component ID identifies the sender on the surface.</p>
</div>
</div>
</div>

<!-- 23–30. Press Stock. Follow the dispatch through the renderer’s action handler and the shared chat. Show the three transactions in a new inline surface. Point out that the surface ID identifies a rendered result, while the Skein thread ID identifies the whole chat. The next step will test the thread across a restart. -->

---

# Asha checks the November ledger

<div class="scene-grid balanced">
  <div class="stack">
    <p class="question">How many expenses did I log in each category in November?</p>
    <p>The agent can query <code>reporting.expenses</code>. The backend caps the results and uses a read-only role.</p>
  </div>
  <div v-click><ShopFlow scene="report" /></div>
</div>

<!-- 30–37. Follow up on the three Stock rows by asking about every category. Inspect the read-only reporting query and its six matching ledger entries. Then click Draft rice order. The SQL tool is for reading reports. The order is a separate, approval-gated write. -->

---
clicks: 2
---

# The order survives a restart

<div class="scene-grid balanced">
  <div class="stack">
    <div aria-live="polite">
      <p v-if="$clicks === 0">Draft 24 bags from East Market Wholesale. Leave the KSh 6,720 proposal waiting for Asha.</p>
      <p v-else-if="$clicks === 1">Restart Skein and reload the same tab. The saved thread brings back the pending proposal.</p>
      <p v-else>Approve the restored proposal. Asha sees the order number and the KSh 6,720 receipt.</p>
    </div>
    <p class="notice">Skein restores the thread and its interrupt. Angular rebuilds the surface from the saved reply.</p>
  </div>
  <ShopPreview :view="$clicks === 2 ? 'receipt' : 'approval'" />
</div>

<!-- 37–48. Leave the draft pending in the A2UI chat. Stop and restart only pnpm dev:agent in its own terminal. Leave PostgreSQL and Redis running. Reload the same browser tab and show the same approval ID and 24-bag card. Approve once and read the live order number and total. The Angular SDK calls stream.respond with the restored interrupt ID. Advance the slide through the restart and the receipt. -->

---
class: workshop-code component-walkthrough
---

# Asha gets one receipt

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/apps/expense-agent/src/approval.ts">approval.ts</a> · Receipt and approval checks</p>

<div class="scene-grid reversed" style="--slidev-code-font-size: 14px">
<div>

<!-- demo-source: apps/expense-agent/src/approval.ts -->
```ts {1-5|6-9|11-12}
const existing = rows[0]?.receipt;
if (existing) {
  await client.query('COMMIT');
  return receipt.parse(existing);
}
const current = await describe(client, pending.proposal);
if (current.observed !== pending.observed) {
  // …
}
// …
await client.query('COMMIT');
return result;
```

<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0">The transaction looks up the receipt by approval ID. A retry returns that receipt.</p>
  <p v-else-if="$clicks === 1">If the shop data changed during review, the graph tells Asha to ask for a fresh proposal.</p>
  <p v-else>The order and its receipt are saved together. The chat shows the result after the commit.</p>
</div>
</div>
<ShopPreview view="receipt" />
</div>

<!-- 48–54. Read the live receipt, then trace commitChange. The transaction locks before checking for a saved receipt for that approval ID. If there is no receipt, it rechecks the reviewed details before writing. Use a supplier price change as an example of when a fresh approval is needed. -->

---
clicks: 2
---

<ShopHandoff :part="4" title="From the first question to an approved order" />

<!-- 54–58. Replay the shop workflow and connect it back to the structured flight reply from Session 1. -->

---
layout: center
---

<ThankYou :part="4" />

<!-- 58–60. Take questions and share the source. -->
