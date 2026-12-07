<template>
  <figure class="ui-tradeoff">
    <svg viewBox="0 0 820 308" role="img" aria-label="Illustrative curve showing that a short reply with a few helpful controls can be easier to use than either extreme">
      <rect v-click="2" class="ui-band" x="280" y="33" width="260" height="231" rx="10" />
      <path class="ui-axis" d="M88 40 V264 H760" />
      <text x="88" y="27">Ease of use</text>
      <text x="88" y="293">Mostly text</text>
      <text x="760" y="293" text-anchor="end">Lots of controls</text>
      <path v-click="1" class="ui-curve-line" pathLength="1" d="M108 231 C211 219 302 86 410 86 C520 86 614 195 738 229" />
      <g v-click="2" class="ui-annotation">
        <circle cx="410" cy="86" r="8" />
        <text x="410" y="135" class="ui-annotation-title">Sweet spot</text>
        <text x="410" y="161">Short text + useful controls</text>
      </g>
    </svg>
    <figcaption>
      Illustrative curve · The best mix depends on the task.
      <a href="https://aclanthology.org/2026.findings-acl.74/">Research by Chen et al.</a>
    </figcaption>
  </figure>
</template>

<style scoped>
.ui-tradeoff { margin: 0; }
.ui-tradeoff svg { display: block; width: min(100%, 800px); margin-inline: auto; overflow: visible; }
.ui-tradeoff svg text { fill: var(--ink); font-size: 19px; font-weight: 650; }
.ui-axis { fill: none; stroke: #837188; stroke-width: 2; stroke-linecap: round; }
.ui-band { fill: #efe0ff; }
.ui-curve-line.slidev-vclick-target {
  fill: none;
  stroke: var(--deep);
  stroke-width: 4.5;
  stroke-linecap: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 0;
  transition: stroke-dashoffset 780ms cubic-bezier(.22, .61, .36, 1), opacity var(--motion);
}
.ui-curve-line.slidev-vclick-hidden { stroke-dashoffset: 1; }
.ui-annotation circle { fill: var(--deep); stroke: white; stroke-width: 3; }
.ui-annotation text { text-anchor: middle; fill: var(--deep) !important; font-size: 15px; }
.ui-annotation .ui-annotation-title { font-size: 26px; font-weight: 760; }
.ui-tradeoff figcaption { margin: 10px 0 0; font-size: 16px; color: var(--muted); }
.ui-tradeoff a { color: var(--deep); text-decoration: underline; text-underline-offset: 3px; }
</style>
