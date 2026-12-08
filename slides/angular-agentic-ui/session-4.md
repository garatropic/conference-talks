---
theme: default
layout: default
colorSchema: light
title: Exploring JSON Render, A2UI, safety guardrails, and production readiness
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

<ShopCover :part="4" title="Exploring JSON Render, A2UI, safety guardrails, and production readiness" />

---

# Asha opens the same chart

<div class="scene-grid balanced">
  <div class="stack">
    <p class="question">Asha clicks Stock.</p>
    <p>json-render describes the view as a spec. A2UI sends messages that create and update a surface.</p>
    <p>Both apps send the category, month, and originating reply ID into the same agent.</p>
  </div>
  <ShopPreview />
</div>

<ShopDemoLink renderer="A2UI" :port="4202" />

<!-- 00–09. Open A2UI and json-render in separate tabs and compare the current reply. Both render the same facts and support the same follow-up. -->

---
class: workshop-code component-walkthrough
---

# Three messages build the chart

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/libs/contracts/src/wire.ts">wire.ts</a> · A2UI v1.0 excerpt</p>

<div class="scene-grid reversed">
<div>

<!-- demo-source: libs/contracts/src/wire.ts -->
```ts {2-5|6-11|12-16|all}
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
<ShopFlow scene="surface" />
</div>

<!-- 09–18. The app turns the saved shop reply into A2UI messages with wire.ts. Show the three complete messages in Inspect messages. The catalog gives ShopResult a native Angular implementation. Each inline result has a surface ID. -->

---
class: workshop-code component-walkthrough
---

# Stock opens the same ledger rows

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/apps/angular-a2ui/src/app/catalog.ts">catalog.ts</a> · Excerpt</p>

<div class="scene-grid reversed">
<div>

<!-- demo-source: apps/angular-a2ui/src/app/catalog.ts -->
```ts {1-3|4-8|all}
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
```

</div>
<ShopPreview view="stock" />
</div>

<!-- 18–26. Follow the dispatch through the renderer’s action handler and the shared chat. Press Stock and show the next table inline. -->

---

# Asha asks how many entries there were

<div class="scene-grid balanced">
  <div class="stack">
    <p class="question">How many expenses did I log in each category in November?</p>
    <p>The agent can query <code>reporting.expenses</code>. The backend caps the results and uses a read-only role.</p>
  </div>
  <div v-click><ShopFlow scene="report" /></div>
</div>

<!-- 26–34. Ask the assistant to use the reporting SQL tool. Inspect its query and returned rows. Show the SQL role and the separate approved-write path. -->

---

# The order survives a restart

<div class="scene-grid balanced">
  <div class="stack">
    <p>Draft the rice order and wait for approval.</p>
    <p>Restart the Skein backend and reopen the same chat.</p>
    <p v-click class="notice">Approve the restored proposal and check the KSh 6,720 receipt.</p>
  </div>
  <ShopPreview view="approval" />
</div>

<!-- 34–46. Restart only the backend. Leave PostgreSQL and Redis running. The approval card returns from the same thread. Approve and show the new receipt. The Angular SDK calls stream.respond with the restored interrupt ID. -->

---

# Asha gets one receipt

<div class="scene-grid balanced">
  <div class="stack">
    <p><strong>Which proposal?</strong> The approval ID matches the checkpoint.</p>
    <p><strong>Still current?</strong> The shop data matches the reviewed details.</p>
    <p><strong>Already applied?</strong> Reuse the saved receipt if the worker retries.</p>
  </div>
  <ShopPreview view="receipt" />
</div>

<!-- 46–54. Show commitChange and the receipt record. Discuss a price change that arrives while Asha is reviewing an earlier price. -->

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
