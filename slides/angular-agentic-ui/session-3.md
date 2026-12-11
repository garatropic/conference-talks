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

# Asha checks the sales trend

<div class="scene-grid balanced">
  <div class="stack">
    <p class="question">Show November daily sales as a line chart with revenue and gross profit, plus a table.</p>
    <p>In a fresh JSON Render chat, Asha checks sales before drafting a new rice order.</p>
    <ShopDemoLink renderer="JSON Render" :port="4201" />
  </div>
  <ShopReport kind="sales" />
</div>

<!-- 00–07. Recap the 24-bag Native Angular proposal, which is still waiting in its own chat. Open a fresh JSON Render chat on shop-json-render and send the prompt. Watch the explanation and visual load. Compare the two lines and point out the four sales dates from the seed. Select Inspect on the reply to show its saved data and renderer payload. Later we’ll draft a new order with the same starting quantity. -->

---
clicks: 3
---

<SchemaDiscovery renderer="json" />

<!-- 07–10. Ask what changes if Asha only wants a number. Gemini sees the system instructions and available tools each turn. The instructions favor a brief explanation with a useful visual and honor text-only requests. Show the chart path as an example of Gemini’s choices. Step through the catalog index, the request for specific schemas and render_ui. Point out that the number and dataset come from shop tools. If the audience asks about approvals, a complete write request uses propose_change and the app supplies the approval card. Next, show how the selected pieces fit together. -->

---
clicks: 2
---

<RendererConcept renderer="json" />

<!-- 10–12. Use the shelf-plan analogy. Gemini chooses an arrangement for the pieces and names the datasets. The same backend owns shop reads and writes. This session uses shop-json-render and its own threads. -->

---

<EditorWalkthrough
  title="The sales report takes shape"
  resume="A preview arrives before the saved reply"
  :stops='[
    {"file": "apps/expense-agent/src/composition/catalog-tool.ts", "anchor": "createCatalogTool", "detail": "See how Gemini finds the chart and table schemas."},
    {"file": "libs/contracts/src/composition.ts", "anchor": "compositionWire", "detail": "Follow the spec from its root to the dataset binding."},
    {"file": "apps/angular-json-render/src/app/json-result.ts", "anchor": "JsonResult", "detail": "See where Angular mounts the spec with the catalog and registry."},
    {"file": "apps/expense-agent/src/composition/stream-preview.ts", "anchor": "streamPreview", "detail": "Show what the server can validate and display while the document arrives."}
  ]'
/>

<!-- 12–30. Say “The chart and table share one set of rows. Let’s find where that connection is made.” Switch to the editor. Start with createCatalogTool and compare an empty list with a request for Chart. In compositionWire go to the JSON Render branch and point to $state. In JsonResult match the spec, catalog and registry to the live inspector. End at streamPreview and distinguish validated partial layout from the complete saved reply. Return to this slide and advance to A preview arrives before the saved reply. -->


---
clicks: 2
---

# A preview arrives before the saved reply

<div class="scene-grid balanced">
  <div class="stack" aria-live="polite">
    <p v-if="$clicks === 0">Gemini can start by explaining what it found in November’s sales.</p>
    <p v-else-if="$clicks === 1">The chart and table can appear as their parts pass validation.</p>
    <p v-else>The complete reply takes over when the turn finishes. Its actions are ready to use.</p>
    <p class="notice">Next, Asha uses the same building blocks to edit a purchase form.</p>
  </div>
  <ShopReport kind="sales" />
</div>

<!-- 30–33. Come back from the editor and use the report to recap what the audience saw. If the preview happened too fast to see, advance the slide through the stages. Keep the same chat open for the form. -->

---

# Asha can edit the rice order

<div class="scene-grid balanced">
  <div class="stack">
    <p class="question">Show an editable purchase form for 2 kg rice from East Market Wholesale. Start at 24 bags.</p>
    <p>Set the quantity to 25. Pause on the form so we can trace where that number goes.</p>
    <ShopDemoLink renderer="JSON Render" :port="4201" />
  </div>
  <ShopReport kind="rice" />
</div>

<!-- 33–39. Use the editable form prompt in the same JSON Render chat. The Draft rice order shortcut has enough information to skip the form and go straight to an approval, so type this prompt. Inspect the form element and the quantity binding. Edit the quantity to 25 and leave the form ready to submit. -->

---

<EditorWalkthrough
  title="The edited quantity reaches the graph"
  resume="Asha approves 25 bags"
  :stops='[
    {"file": "apps/angular-json-render/src/app/primitives/form-element.ts", "anchor": "protected send", "detail": "Follow a valid form submission to the renderer’s submit event."},
    {"file": "libs/contracts/src/composition.ts", "anchor": "$bindState", "detail": "Find where the quantity is bound and how the action reads the form values."},
    {"file": "apps/expense-agent/src/composition/operations.ts", "anchor": "runSavedAction", "detail": "Validate the submitted quantity and use the saved supplier to prepare a proposal."}
  ]'
/>

<!-- 39–51. With the quantity set to 25, pause here and switch to the editor. In compositionWire show where shop_action sends the reply ID, action ID and form values. In runSavedAction stop at the proposal branch. Switch back to the app, submit the form, and check the KSh 7,000 proposal. Return to this slide and advance to Asha approves 25 bags. -->


---
clicks: 1
---

# Asha approves 25 bags

<div class="scene-grid balanced">
  <div class="stack">
    <p v-if="$clicks === 0">Asha checks East Market Wholesale, the quantity, and the KSh 7,000 total.</p>
    <p v-else>Approval resumes the graph. The receipt shows the saved order number and total.</p>
    <p class="notice">The form drafts the order. Approval authorizes the write.</p>
    <p class="appendix-navigation source-label" v-if="$clicks === 1"><Link :to="$nav.total - 1">Continue to Q&amp;A</Link></p>
  </div>
  <ShopPreview :view="$clicks === 0 ? 'approval' : 'receipt'" :quantity="25" />
</div>

<!-- 51–55. Approve the proposal and read the live receipt. Explain that the Angular approval controls are app-owned and reuse the same backend as Session 2. Once the receipt is visible, choose Continue to Q&A. -->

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

# Gemini discovers the catalog

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/5662960164beced2ab4f4ff669c6b0c1125252a1/apps/expense-agent/src/composition/catalog-tool.ts">catalog-tool.ts</a> · Catalog discovery</p>

<div class="scene-grid reversed" style="--slidev-code-font-size: 13px;">
<div>

<!-- demo-source: apps/expense-agent/src/composition/catalog-tool.ts -->
```ts {7-12|1-6}
components: components.length
  ? Object.fromEntries(
      components.map((name) => [
        name, componentSchema(renderer, name),
      ]),
    )
  : Object.fromEntries(
      Object.entries(primitiveSchemas).map(([name, schema]) => [
        name,
        schema.description,
      ]),
    ),
```

<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0">With an empty list, <code>get_ui_catalog</code> returns the names and descriptions of the available components.</p>
  <p v-else>Gemini requests the schemas for the components it wants to use. The tool also supplies the JSON Render document schema.</p>
</div>

</div>
<dl class="session-recap">
  <dt>Catalog discovery tool</dt><dd>get_ui_catalog</dd>
  <dt>Useful pieces</dt><dd>Card, Chart, Table</dd>
  <dt>Graph ID</dt><dd>shop-json-render</dd>
</dl>
</div>

<!-- Reference. Show get_ui_catalog in the editor. If the live request is still running, Shop Pulse can show the tool call. A Zod schema describes which props each component accepts. The client registry maps those names to Angular components. -->

---
class: workshop-code component-walkthrough
---

# A spec arranges the chart and table

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/5662960164beced2ab4f4ff669c6b0c1125252a1/libs/contracts/src/composition.ts">composition.ts</a> · Spec shape and resolved state</p>

<div class="scene-grid reversed" style="--slidev-code-font-size: 13px;">
<div>

<!-- demo-source: libs/contracts/src/composition.ts -->
```ts {1-4|6-8}
export const jsonSpec = z.strictObject({
  root: identifier,
  elements: z.record(identifier, jsonElement),
});
// …
root: ui.spec.root,
state: { datasets: ui.datasets, forms },
elements: Object.fromEntries(
```

<!-- demo-source: libs/contracts/src/composition.ts -->
```ts {none|1-3}{at:1}
...(node.props['source']
  ? { data: { $state: '/datasets/' + node.props['source'] } }
  : {}),
```

<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0"><code>root</code> names the first element. Each element’s child IDs decide what belongs inside it.</p>
  <p v-else>The server binds <code>Chart</code> and <code>Table</code> to the saved <code>sales_trend</code> dataset through <code>$state</code>.</p>
</div>

</div>
<ShopReport kind="sales" />
</div>

<!-- Reference. Match the root and element IDs to the live renderer payload. The model names a source ID and can choose keys such as period, revenue and gross_profit. PostgreSQL supplies the actual rows, which are stored under state.datasets. A chart and a table can use the same rows. -->

---
class: workshop-code component-walkthrough
---

# Angular renders catalog components

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/5662960164beced2ab4f4ff669c6b0c1125252a1/apps/angular-json-render/src/app/catalog.ts">catalog.ts</a> · Registry and renderer</p>

<div class="scene-grid reversed" style="--slidev-code-font-size: 14px;">
<div>

<!-- demo-source: apps/angular-json-render/src/app/catalog.ts -->
```ts {1-4|none|none}{at:1}
Table: TableElement,
Chart: ChartElement,
Button: ButtonElement,
Form: FormElement,
```

<!-- demo-source: apps/angular-json-render/src/app/json-result.ts -->
```html {none|1-5|6}{at:1}
<json-render
  [spec]="current"
  [catalog]="catalog"
  [registry]="registry"
  validate="strict"
  [onAction]="handle"
/>
```

<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0">The registry maps each catalog name to its Angular component.</p>
  <p v-else-if="$clicks === 1"><code>ngx-json-render</code> mounts the validated spec with the app’s catalog and registry.</p>
  <p v-else>Form and button events reach the app through <code>handle</code>.</p>
</div>

</div>
<dl class="session-recap">
  <dt>ChartElement</dt><dd>Resolves the bound dataset for ChartView</dd>
  <dt>TableElement</dt><dd>Renders rows from the same source</dd>
  <dt>FormElement</dt><dd>Manages an Angular Signal Form</dd>
</dl>
</div>

<!-- Reference. Open ChartElement if time permits. It parses the resolved data before passing it to ChartView. Point out that JSON Render lays out the components the app registered. -->

---
class: workshop-code component-walkthrough
---

# The visual can appear as Gemini writes

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/5662960164beced2ab4f4ff669c6b0c1125252a1/apps/expense-agent/src/composition/stream-preview.ts">stream-preview.ts</a> · Validate the preview</p>

<div class="scene-grid reversed" style="--slidev-code-font-size: 13px;">
<div>

<!-- demo-source: apps/expense-agent/src/composition/stream-preview.ts -->
```ts {1|3-7|none}{at:1}
return validateComposition(document, renderer, trace);
// …
return validateComposition(
  partialLayout(document, renderer),
  renderer,
  trace,
);
```

<!-- demo-source: apps/expense-agent/src/composition/stream-preview.ts -->
```ts {none|none|2-4}{at:1}
return {
  ...createReply(rendered.text),
  ui: rendered.ui,
  interactive: false,
};
```

<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0">Gemini streams pieces of its <code>render_ui</code> document. The server tries to validate the document so far.</p>
  <p v-else-if="$clicks === 1">If some children are still arriving, it can validate a smaller connected tree.</p>
  <p v-else>The preview is read-only. The saved reply replaces it when the turn completes.</p>
</div>

</div>
<dl class="session-recap">
  <dt>Text</dt><dd>A short explanation streams first</dd>
  <dt>Preview</dt><dd>Completed components can appear</dd>
  <dt>Saved reply</dt><dd>Full validation enables actions</dd>
</dl>
</div>

<!-- Reference. Repeat the sales question if helpful to catch the preview. Show stream-preview.ts and composition/model.ts. A parsing gap keeps the last valid view. The provider collects a complete tool call before execution. The model may finish quickly, so the exact timing of what appears varies. -->

---
class: workshop-code component-walkthrough
---

# The form submits the edited quantity

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/5662960164beced2ab4f4ff669c6b0c1125252a1/libs/contracts/src/composition.ts">composition.ts</a> · Field and submit bindings</p>

<div class="scene-grid reversed" style="--slidev-code-font-size: 14px;">
<div>

<!-- demo-source: libs/contracts/src/composition.ts -->
```ts {1-4|6-9|10-14}
value: {
  $bindState:
    '/forms/' + owner + '/' + node.props['name'],
}
// …
action: 'shop_action',
params: {
  replyId,
  actionId,
  values:
    node.type === 'Form'
      ? { $state: '/forms/' + actionId }
      : {},
}
```

<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0"><code>$bindState</code> connects the quantity control to its form’s saved initial values and local edits.</p>
  <p v-else-if="$clicks === 1">After Signal Forms validates the fields, <code>FormElement</code> emits <code>submit</code>. The spec routes it to <code>shop_action</code>.</p>
  <p v-else>The action sends the reply ID, action ID and current editable values.</p>
</div>

</div>
<ShopReport kind="rice" :quantity="25" />
</div>

<!-- Reference. Follow FormElement.send to its emit call and JsonResult.handle in the demo source. Show the three fields on the outgoing request after submitting. The saved action supplies the fixed supplier and SKU. The request carries the edited quantity. -->

---
class: workshop-code component-walkthrough
---

# The graph prepares an approval

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/5662960164beced2ab4f4ff669c6b0c1125252a1/apps/expense-agent/src/composition/operations.ts">operations.ts</a> · Dispatch the saved action</p>

<div class="scene-grid reversed" style="--slidev-code-font-size: 12px; grid-template-columns: minmax(0, 1.8fr) minmax(0, .7fr);">
<div>

<!-- demo-source: apps/expense-agent/src/composition/operations.ts -->
```ts {1|2-3|4-5}
const params = { ...action.params, ...validateFormValues(fields, values) };
if (action.kind === 'proposal')
  return proposeShopChange({ expenseId: null, ...params, kind: action.name });
readToolName.parse(action.name);
const result = await readShopTool(action.name, params);
```

<div class="notice component-steps" aria-live="polite">
  <p v-if="$clicks === 0">The graph resolves the action from the current saved reply and validates the submitted fields again.</p>
  <p v-else-if="$clicks === 1">The rice form prepares a proposal. The shared approval step shows Asha 25 bags at KSh 280 each.</p>
  <p v-else>A query action takes the read-tool branch. The month filter in Session 4 will use it.</p>
</div>

</div>
<ShopPreview view="approval" :quantity="25" />
</div>

<!-- Reference. Open the KSh 7,000 proposal. The server preserves the action’s fixed arguments and uses the submitted values as reviewed. The form submission did not need another model interpretation to draft the order. The chat’s approval card has Approve, Request changes, and Reject. -->

---
layout: center
---

<ThankYou :part="3" />

<!-- 55–58. Recap the dataset, spec and saved action. Share the QR and leave time for questions. -->

---
clicks: 2
---

<ShopHandoff :part="3" title="Next, render the report on an A2UI surface" />

<!-- 58–60. Next time, use a fresh A2UI chat and a November budget report. Change its month filter and replay the 24-bag rice draft across a server restart. -->
