---
theme: default
layout: default
colorSchema: light
title: Capturing user interactions and feeding state back into the AI loop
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

<ShopCover :part="3" title="Capturing user interactions and feeding state back into the AI loop" />

---

# Asha wants to see what she bought

<div class="scene-grid balanced">
  <div class="stack">
    <p class="question">What should happen after Asha clicks Stock?</p>
    <p class="subtitle">Follow the click through json-render, the queue, and the next reply.</p>
  </div>
  <ShopPreview selected />
</div>

<ShopDemoLink renderer="json-render" :port="4201" />

<!-- 00–09. Reopen the question in the json-render app. Click Show Stock after asking the audience to predict where the action goes. -->

---
class: workshop-code component-walkthrough
---

# What does the Stock button send?

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/apps/expense-agent/src/wire.ts">wire.ts</a> · Category button excerpt</p>

<div class="scene-grid reversed">
<div>

```ts {1-4|5-9|all}
const button = {
  type: 'CategoryButton',
  props: { label: 'Show Stock' },
  children: [],
  on: {
    press: {
      action: 'open_category', params: detail,
    },
  },
};
```

<p>The catalog renders the button. The spec binds its action.</p>

</div>
<ShopPreview selected />
</div>

<!-- 09–18. Open the catalog and follow the button’s context.emit('press') call. In the inspector identify detail.category, detail.month, and detail.replyId. -->

---

# The click answers her next question

<div class="scene-grid balanced">
  <div class="stack">
    <span class="label">Action received</span>
    <pre class="code-box"><code>{
  "action": "open_category",
  "category": "Stock",
  "month": "2026-11",
  "replyId": "…"
}</code></pre>
  </div>
  <div v-click><ShopPreview view="stock" /></div>
</div>

<!-- 18–25. Check the originating reply before treating the action as a follow-up. Then show the three database rows in a new inline table. -->

---

# What if Asha closes the tab?

<div class="scene-grid balanced">
  <div class="stack">
    <p><strong>Redis queues the run.</strong> The app keeps the returned run ID and follows its progress.</p>
    <p><strong>PostgreSQL saves the thread.</strong> Reopening the chat restores its messages and current result.</p>
  </div>
  <ShopFlow scene="queue" />
</div>

<!-- 25–32. Submit a request and reload the tab. Match the outgoing request, queued run, and restored result. Do not confuse the live event stream with the durable checkpoint. -->

---
class: workshop-code component-walkthrough
---

# The rice order waits for Asha

<p class="label"><a href="https://github.com/skein-js/angular-a2ui-demo/blob/main/apps/expense-agent/src/graph.ts">graph.ts</a> · Approval excerpt</p>

<div class="scene-grid reversed">
<div>

```ts {1-7|8-13|all}
const choice = decision.parse(
  interrupt({
    approvalId: pending.approvalId,
    title: pending.title,
    details: pending.details,
  }),
);
if (choice.approvalId !== pending.approvalId) {
  throw new Error(
    'That approval no longer matches ' +
      'the pending change.',
  );
}
```

</div>
<ShopPreview view="approval" />
</div>

<!-- 32–41. Tap Draft rice order and inspect the proposal. Follow interrupt() and the resumed decision in source. The graph reads the proposal from the checkpoint when it applies a write. -->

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

<!-- 41–53. Enter the revision in the app. Show the old 24-bag proposal still in chat, the new 25-bag approval, and the saved receipt after approval. -->

---
layout: center
---

<ThankYou :part="3" />

<!-- 53–58. Discuss stale actions, duplicate approvals, and recovery. -->

---
clicks: 2
---

<ShopHandoff :part="3" title="The same interaction over A2UI" />

<!-- 58–60. Replay the handoff and bring the audience back to the same shop workflow. -->
