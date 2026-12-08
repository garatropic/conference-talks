---
theme: default
layout: default
colorSchema: light
title: Dynamically rendering structured payloads as Angular components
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

<ShopCover :part="2" title="Dynamically rendering structured payloads as Angular components" />

---

# Where did Asha’s money go?

<div class="scene-grid balanced">
  <div class="stack">
    <p class="question">Where did the shop’s money go in November?</p>
    <p>Last time, we checked a structured flight reply. This time, Asha uses the same idea to investigate her shop’s expenses.</p>
  </div>
  <ShopPreview />
</div>

<ShopDemoLink renderer="Native Angular" :port="4200" />

<!-- 00–10. Open the native app and click November expenses. Point out the inline chart and the figures in the side rail. Open Inspect messages and find monthly_expenses. -->

---

# The ledger has the answer

<div class="scene-grid balanced">
  <div class="stack">
    <span class="label">What Gemini chooses</span>
    <p>The tools to run and the kind of reply to show.</p>
    <span class="label">What the backend calculates</span>
    <p>The total, amounts, and percentages from PostgreSQL.</p>
    <p v-click>The reply names <code>ExpenseChart</code> and supplies its inputs.</p>
  </div>
  <ShopFlow scene="calculate" />
</div>

<!-- 10–15. In the browser, use the query trace and the wire reply together. Gemini chooses the view. The expense query and percentage calculation supply the numbers. -->

---
class: workshop-code
---

# Stock accounts for 55%

<div class="scene-grid balanced">
  <div class="stack">
    <p class="label">Native Angular reply · excerpt</p>
    <pre class="code-box reply-json"><code>{
  "component": "ExpenseChart",
  "inputs": {
    "data": {
      "month": "2026-11",
      "total": 120000,
      "categories": [
        { "category": "Stock",
          "amount": 66000, "share": 0.55 }
      ]
    },
    "interactive": true
  }
}</code></pre>
  </div>
  <ShopPreview selected />
</div>

<!-- 15–20. The slide excerpt shows one category. The running trace shows all four. Attribute the 55% display to formatting the numeric share. -->

---
class: workshop-code component-walkthrough
---

# Check the amount before drawing

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/apps/angular-native/src/app/native-result.ts">native-result.ts</a> · Excerpt</p>

<div class="scene-grid reversed">
<div>

```ts {1|2-5|all}
const instruction = native.parse(response.wire);
const decoded = view.parse({
  kind: componentKinds[instruction.component],
  data: instruction.inputs.data,
});
```

<p>What if Stock arrives as <code>"KSh 66,000"</code>?</p>

</div>
<div v-click><ShopFlow scene="validate" /></div>
</div>

<!-- 20–29. Ask the audience to predict what the numeric schema does with the display string. Reveal the parse call, then open the approved component registry. -->

---
class: workshop-code component-walkthrough
---

# Asha opens Stock

<p class="label">native-result.ts · Excerpt</p>

<div class="scene-grid reversed">
<div>

```ts {1-3|4-15|16-18|all}
const bindings = [
  inputBinding('data', () => decoded.data),
];
if (decoded.kind === 'breakdown') {
  bindings.push(outputBinding(
    'categorySelected', category => {
      this.selected.emit({
        action: 'open_category',
        replyId: response.id,
        month: decoded.data.month,
        category,
      });
    },
  ));
}
outlet.createComponent<unknown>(
  registry[instruction.component], { bindings },
);
```

</div>
<ShopPreview view="stock" />
</div>

<!-- 29–41. Open the complete handler in the source. Show the chart inline, use the keyboard to choose Stock, and inspect the resulting action and rows. The slide focuses on the data input and the category output. The complete source also binds whether the chart is interactive. -->

---

# Asha needs to restock rice

<div class="scene-grid balanced">
  <div class="stack">
    <p>Ask which products need replenishing, then compare rice suppliers.</p>
    <p class="question">What should Asha check before approving this order?</p>
    <p v-click class="notice">Check the supplier, quantity, unit price, and total.</p>
  </div>
  <ShopPreview view="approval" />
</div>

<!-- 41–54. Run Low stock, Compare rice suppliers, and Draft rice order. Leave the approval card open. The chart and the proposal are attachments in the conversation. -->

---
layout: center
---

<ThankYou :part="2" />

<!-- 54–58. Take questions and share the demo source. -->

---
clicks: 2
---

<ShopHandoff :part="2" title="From a click to the next agent turn" />

<!-- 58–60. Replay the three steps. The next session traces the same action through json-render and a queued run. -->
