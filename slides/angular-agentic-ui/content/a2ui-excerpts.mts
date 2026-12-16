export const demoSource = 'https://github.com/skein-js/angular-a2ui-demo/blob/5662960164beced2ab4f4ff669c6b0c1125252a1/'

export const a2uiExcerpts = {
  surfaceOutlet: {
    file: 'apps/angular-a2ui/src/app/a2ui-result.ts',
    language: 'html',
    code: '<a2ui-v09-surface [surfaceId]="surfaceId()" />',
  },
  createSurface: {
    file: 'libs/contracts/src/composition.ts',
    code: `createSurface: {
  surfaceId, catalogId: primitiveCatalogId,
},`,
  },
  chartRegistration: {
    file: 'apps/angular-a2ui/src/app/catalog.ts',
    code: `createComponentImplementation(
  primitiveDefinition('Chart'),
  ChartElement,
),`,
  },
  chartTemplate: {
    file: 'apps/angular-a2ui/src/app/primitives/chart-element.ts',
    language: 'html',
    code: `<shop-chart-view
  [options]="values()" [data]="data()" />`,
  },
  previewUpdate: {
    file: 'apps/angular-a2ui/src/app/a2ui-result.ts',
    code: `const updating = id === this.mountedSurface;
if (!updating) this.removeSurface();
// …
this.renderer.processMessages(
  updating ? reply.wire.slice(1) : reply.wire,
);`,
  },
  actionBinding: {
    file: 'libs/contracts/src/composition.ts',
    code: `name: 'shop_action',
context: {
  replyId, actionId,
  values: node.type === 'Form'
    ? { '@path': '/forms/' + actionId }
    : {},
},`,
  },
  sendAction: {
    file: 'apps/angular-a2ui/src/app/chat/chat.ts',
    code: `turn: { kind: 'ui-action',
  detail: action.data },`,
  },
  interrupt: {
    file: 'apps/expense-agent/src/workflow/approval.ts',
    code: `const choice = decision.parse(
  interrupt({
    approvalId: pending.approvalId,
    title: pending.title,
    details: pending.details,
  }),
);`,
  },
  restoreThread: {
    file: 'apps/angular-a2ui/src/app/chat/chat-session.ts',
    code: `const id = this.location.fromUrl();
const changed = id !== this.connection.threadId();
void this.changeThread(id, true);`,
  },
  resume: {
    file: 'apps/angular-a2ui/src/app/chat/chat-connection.ts',
    code: `await this.stream.respond(operation.decision,
  { interruptId });`,
  },
  approvalReceipt: {
    file: 'apps/expense-agent/src/approval.ts',
    code: `const existing = rows[0]?.receipt;
if (existing) {
  await client.query('COMMIT');
  return receipt.parse(existing);
}`,
  },
} as const
