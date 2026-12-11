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

# Asha compares expenses with budget

<div class="scene-grid balanced">
  <div class="stack">
    <p class="question">Compare November actual expenses to budget in a grouped bar chart and table. Add a month filter.</p>
    <p>Start in a fresh A2UI chat. November’s stock spending was KSh 6,000 over budget.</p>
    <ShopDemoLink renderer="A2UI" :port="4202" />
  </div>
  <ShopReport kind="budget" />
</div>

<!-- 00–07. Recap that Session 3 approved 25 bags. Open a fresh A2UI chat on shop-a2ui and ask for the budget comparison. If the request is still running, open Shop Pulse to show the tool activity. Point to Stock at KSh 66,000 against KSh 60,000. Keep the month filter for later. Select Inspect on the reply to show its surface messages under Renderer payload. -->

---

<CatalogWalkthrough renderer="a2ui" />

<!-- 07–09. Start with Chart and Form from the same app-owned vocabulary as Session 3. A2UI registers each component definition and its Angular class together in AngularCatalog. The surface chooses the catalog by ID. The app handles the shop_action event and validates its context. -->

---
clicks: 3
---

<SchemaDiscovery renderer="a2ui" />

<!-- 09–12. Recall the same choice from Session 3. Gemini can answer a request for just the total with text. Since Asha asks for a budget visual and filter, follow the example tool calls. The month filter adds Form and Select. This time the catalog supplies the layout.components schema. Use the final reveal to hand off to the three A2UI surface messages. -->

---
clicks: 2
---

<RendererConcept renderer="a2ui" />

<!-- 12–14. Use the shelf-space analogy. The model describes chart, table and form nodes in layout.components. The server creates a surface and supplies the validated layout and data. These are the three message types used by the demo. -->

---

<EditorWalkthrough
  title="The report lives on an A2UI surface"
  resume="October changes the budget picture"
  :stops='[
    {"file": "apps/angular-a2ui/src/app/catalog.ts", "anchor": "primitiveDefinition(\u0027Chart\u0027)", "detail": "Match the Chart definition and its Angular class in AngularCatalog."},
    {"file": "libs/contracts/src/composition.ts", "anchor": "updateComponents:", "detail": "Follow the node list, the dataset paths, and the three messages with the same surface ID."},
    {"file": "apps/angular-a2ui/src/app/a2ui-result.ts", "anchor": "A2uiResult", "detail": "See how Angular mounts the surface and updates a preview in place."},
    {"file": "apps/angular-a2ui/src/app/primitives/chart-element.ts", "anchor": "export class ChartElement", "detail": "Show what a custom CatalogComponent does with the bound props."},
    {"file": "apps/angular-a2ui/src/app/primitives/form-element.ts", "anchor": "private activate", "detail": "Follow the month form to the action bound to that surface."}
  ]'
/>

<!-- 14–28. Switch to the editor. Match Chart and ChartElement in AngularCatalog. In compositionWire show all three surface messages and point to @path and shop_action. In A2uiResult show one preview surface reused while the reply arrives. Follow the bound chart props in ChartElement, then end at FormElement.activate. Advance to October changes the budget picture. -->


---
clicks: 1
---

# October changes the budget picture

<div class="scene-grid balanced">
  <div class="stack" aria-live="polite">
    <p v-if="$clicks === 0">Choose October in the month filter and submit.</p>
    <p v-else>October’s Stock spending was KSh 5,000 under budget. November was KSh 6,000 over.</p>
    <p class="notice">The filter starts a new read on the same chat thread.</p>
  </div>
  <ShopReport kind="budget" :month="$clicks === 0 ? 'November' : 'October'" />
</div>

<!-- 28–34. Switch to the app. Select October and submit. Compare the new result with November, then show that the old form is disabled. Return to the deck and follow the read and purchase branches. -->

---
clicks: 2
---

<RendererActions renderer="a2ui" :step="$clicks" />

<!-- 34–36. The filter you just submitted took the read branch. Choose Submit rice order, Restart and reopen, and Approve order on this slide to simulate the purchase branch. These controls only change the slide. Next, restart the real server while the live proposal is waiting. -->

---

# Asha drafts the original rice order

<div class="scene-grid balanced">
  <div class="stack">
    <p class="question">Show an editable purchase form for 2 kg rice from East Market Wholesale. Start at 24 bags.</p>
    <p>Keep 24 bags. Submit the form to prepare the KSh 6,720 proposal.</p>
    <ShopDemoLink renderer="A2UI" :port="4202" />
  </div>
  <ShopReport kind="rice" />
</div>

<!-- 36–42. Ask for the form in the same A2UI chat. Submit 24 bags. Show that the generated form is now historical and that Angular shows the shared approval card. Leave it pending before restarting the agent. -->

---
clicks: 2
---

# The order survives a restart

<StepDiagram :steps="['Approval pending', 'Restart and reopen', 'Approve and save']" :active="$clicks" />
<div class="scene-grid balanced">
  <ShopFlow scene="restart" :active="$clicks" />
  <ShopPreview :view="$clicks === 2 ? 'receipt' : 'approval'" />
</div>

<!-- 42–50. Stop and restart only pnpm dev:agent in its own terminal. Leave PostgreSQL and Redis running. Reload the same browser tab and show the pending 24-bag proposal. Approve it once and read the order number and total. The Angular SDK calls stream.respond with the restored interrupt ID. -->

---

<EditorWalkthrough
  title="Asha gets one receipt"
  resume="The receipt belongs to the reviewed order"
  :stops='[
    {"file": "apps/expense-agent/src/workflow/approval.ts", "anchor": "applyApprovedChange", "detail": "Follow the resumed approval into the database write."},
    {"file": "apps/expense-agent/src/approval.ts", "anchor": "commitChange", "detail": "Find the receipt lookup by approval ID and the transaction that saves the order."}
  ]'
/>

<!-- 50–54. After reading the live receipt, pause here and switch to the editor. Show that a saved receipt is returned on retry and that the transaction rechecks the reviewed details before writing. Return to the deck and advance to The receipt belongs to the reviewed order. -->


---

# The receipt belongs to the reviewed order

<div class="scene-grid balanced">
  <div class="stack">
    <dl class="session-recap">
      <dt>Surface ID</dt><dd>Identifies a rendered reply.</dd>
      <dt>Thread ID</dt><dd>Reopens Asha’s saved conversation.</dd>
      <dt>Approval ID</dt><dd>Connects the reviewed order to its receipt.</dd>
    </dl>
    <p class="appendix-navigation source-label"><Link :to="$nav.total - 1">Continue to Q&amp;A</Link></p>
  </div>
  <ShopPreview view="receipt" />
</div>

<!-- 54–55. Recap the three IDs using the report, saved chat and final receipt. Choose Continue to Q&A. -->

---

# Code reference

<div class="stack">
  <p>The following excerpts cover the files shown in the editor.</p>
  <p>Use them to revisit a step during Q&amp;A or in the PDF.</p>
  <p class="appendix-navigation source-label"><Link :to="$nav.total - 1">Skip to Q&amp;A</Link></p>
</div>

<!-- Reference. In the live session, choose Continue to Q&A from the preceding slide. Come back here if someone asks to see an excerpt. -->

---
class: workshop-code component-walkthrough
---

# Three messages build one surface

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/5662960164beced2ab4f4ff669c6b0c1125252a1/libs/contracts/src/composition.ts">composition.ts</a> · A2UI v1.0 wire messages</p>

<div class="scene-grid reversed" style="--slidev-code-font-size: 12px;">
<div>

<!-- demo-source: libs/contracts/src/composition.ts -->
```ts {2-5|6|7-14}
return [
  {
    version: '1.0',
    createSurface: { surfaceId, catalogId: primitiveCatalogId },
  },
  { version: '1.0', updateComponents: { surfaceId, components } },
  {
    version: '1.0',
    updateDataModel: {
      surfaceId,
      path: '/',
      value: { datasets: ui.datasets, forms },
    },
  },
];
```

<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0"><code>createSurface</code> names the reply’s surface and selects the shop’s catalog.</p>
  <p v-else-if="$clicks === 1"><code>updateComponents</code> adds the root and its chart, table and form nodes.</p>
  <p v-else><code>updateDataModel</code> fills the same surface with server datasets and initial form values.</p>
</div>

</div>
<ShopFlow scene="surface" />
</div>

<!-- Reference. Select Inspect on the budget reply and track surfaceId in Renderer payload. The shop uses a custom catalog. Each node has an ID and component name. Containers name their child IDs. The model creates the node list, and the server adds the bindings and message envelopes. -->

---
class: workshop-code component-walkthrough
---

# Paths connect components to data

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/5662960164beced2ab4f4ff669c6b0c1125252a1/libs/contracts/src/composition.ts">composition.ts</a> · Bind datasets and form values</p>

<div class="scene-grid reversed" style="--slidev-code-font-size: 12px;">
<div>

<!-- demo-source: libs/contracts/src/composition.ts -->
```ts {1-3|4-6}
...(node.props['source']
  ? { data: { '@path': '/datasets/' + node.props['source'] } }
  : {}),
...(owner
  ? { value: { '@path': '/forms/' + owner + '/' + node.props['name'] } }
  : {}),
```

<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0">The chart and table resolve <code>@path</code> into the surface data model. Both can read the same budget dataset.</p>
  <p v-else>The month field binds to its form path. Angular keeps edits on that surface until Asha submits.</p>
</div>

</div>
<ShopReport kind="budget" />
</div>

<!-- Reference. Find the budget_comparison dataset and match the source ID to the paths. Open the rendered ChartElement if helpful. It reads the bound dataset and passes it to the app’s ChartView. On reload, the browser restores the saved initial form values. -->

---
class: workshop-code component-walkthrough
---

# The preview updates the same surface

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/5662960164beced2ab4f4ff669c6b0c1125252a1/apps/angular-a2ui/src/app/a2ui-result.ts">a2ui-result.ts</a> · Mount and update in Angular</p>

<div class="scene-grid balanced" style="--slidev-code-font-size: 14px;">
<div>

<!-- demo-source: apps/angular-a2ui/src/app/a2ui-result.ts -->
```ts {1-2,7|1,6}
const updating = id === this.mountedSurface;
if (!updating) this.removeSurface();
// …
this.renderer.processMessages(
  updating
    ? reply.wire.slice(1)
    : reply.wire,
);
```

</div>
<BranchDiagram source="Surface ID"
  :branches="[
    { input: 'New ID', output: 'Create, then update' },
    { input: 'Same ID', output: 'Update components and data' },
  ]"
  :active="$clicks"
  caption="Previews for one reply reuse the same surface."
/>
</div>

<!-- Reference. Show where composition/model.ts creates one preview ID per model response. A2uiResult mounts its outlet by surface ID. The Angular selector contains v09 and the messages are v1.0. A changed batch with the same ID skips createSurface and updates the existing nodes and data. Controls stay disabled until the final reply. -->

---
class: workshop-code component-walkthrough
---

# The month filter starts a new read

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/5662960164beced2ab4f4ff669c6b0c1125252a1/libs/contracts/src/composition.ts">composition.ts</a> · A2UI action context</p>

<div class="scene-grid reversed" style="--slidev-code-font-size: 14px;">
<div>

<!-- demo-source: libs/contracts/src/composition.ts -->
```ts {1-5|6-10|all}
event: {
  name: 'shop_action',
  context: {
    replyId,
    actionId,
    values:
      node.type === 'Form'
        ? { '@path': '/forms/' + actionId }
        : {},
  },
}
```

<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0">The form dispatches <code>shop_action</code> with its reply and action IDs.</p>
  <p v-else-if="$clicks === 1">A2UI resolves <code>values</code> from the form path, including Asha’s selected month.</p>
  <p v-else>The graph validates the saved action and reads October’s budget figures.</p>
</div>

</div>
<ShopReport kind="budget" :month="$clicks === 2 ? 'October' : 'November'" />
</div>

<!-- Reference. Select October and submit in the live app. The saved action calls budget_comparison with the new month. Show October Stock at KSh 55,000 against KSh 60,000. The old form stays visible with its controls disabled. Reload to show that the response can reconstruct its surface. -->

---
class: workshop-code component-walkthrough
---

# Asha gets one receipt

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/5662960164beced2ab4f4ff669c6b0c1125252a1/apps/expense-agent/src/approval.ts">approval.ts</a> · Check for a prior receipt before writing</p>

<div class="scene-grid reversed" style="--slidev-code-font-size: 13px;">
<div>

<!-- demo-source: apps/expense-agent/src/approval.ts -->
```ts {1-5|6-9|11-12}
const existing = rows[0]?.receipt;
if (existing) {
  await client.query('COMMIT');
  return receipt.parse(existing);
}
const current = await describeChange(client, pending.proposal);
if (current.observed !== pending.observed) {
  // …
}
// …
await client.query('COMMIT');
return result;
```

<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0">The transaction looks up the receipt by approval ID. A retry can return that receipt.</p>
  <p v-else-if="$clicks === 1">If the details have changed since review, Asha needs a fresh proposal.</p>
  <p v-else>The order and receipt are saved together. The chat displays the result after the commit.</p>
</div>

</div>
<ShopPreview view="receipt" />
</div>

<!-- Reference. Trace commitChange after reading the live receipt. The transaction locks before checking the receipt and comparing what Asha reviewed. Explain the difference between a surface ID, a thread ID, and an approval ID. A surface identifies a rendered reply, a thread identifies the conversation, and the approval ID identifies the reviewed operation and receipt. -->

---
layout: center
---

<ThankYou :part="4" />

<!-- 55–58. Share the QR and recap what to choose. Use native cards for a known set of replies. Use a catalog and composed UI when a question needs a new arrangement or form. -->

---
clicks: 2
---

<ShopHandoff :part="4" title="From the first question to an approved order" />

<!-- 58–60. Recap how tool data becomes a rendered report or form and how approval leads to a shop update. The three graphs reuse the same approval and write code. -->
