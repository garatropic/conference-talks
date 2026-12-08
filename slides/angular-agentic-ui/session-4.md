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

# Asha opens the chart in an A2UI surface

<div class="scene-grid balanced">
  <div class="stack">
    <p class="question">How does Angular know which part of the chat to update?</p>
    <p>A2UI uses a surface ID. Each inline reply gets its own surface and its own data.</p>
  </div>
  <ShopPreview />
</div>

<ShopDemoLink renderer="A2UI" :port="4202" />

<!-- 00–05. Open A2UI and ask the same November expenses question. Point to the chart and open its messages in the inspector. The familiar result makes the surface lifecycle easier to see. -->

---
clicks: 2
---

<RendererConcept renderer="a2ui" />

<!-- 05–08. Use the shelf display as the analogy. Advance through the three messages one by one. The demo applies the message batch together. -->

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

<!-- 08–17. The app turns the saved shop reply into A2UI messages with wire.ts. Show the three complete messages in Inspect messages. The catalog gives ShopResult a native Angular implementation. Each inline result has a surface ID. -->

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
  <p v-if="$clicks === 0">The <code>v09</code> selector mounts the reply’s v1.0 surface.</p>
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

<!-- 23–30. Follow the dispatch through the renderer’s action handler and the shared chat. Press Stock and show the next table inline. -->

---

# Asha asks how many entries there were

<div class="scene-grid balanced">
  <div class="stack">
    <p class="question">How many expenses did I log in each category in November?</p>
    <p>The agent can query <code>reporting.expenses</code>. The backend caps the results and uses a read-only role.</p>
  </div>
  <div v-click><ShopFlow scene="report" /></div>
</div>

<!-- 30–37. Ask the assistant to use the reporting SQL tool. Inspect its query and returned rows. Show the SQL role and the separate approved-write path. -->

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

<!-- 37–48. Restart only the backend. Leave PostgreSQL and Redis running. The approval card returns from the same thread. Approve and show the new receipt. The Angular SDK calls stream.respond with the restored interrupt ID. -->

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

<!-- 48–54. Show commitChange and the receipt record. Discuss a price change that arrives while Asha is reviewing an earlier price. -->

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
