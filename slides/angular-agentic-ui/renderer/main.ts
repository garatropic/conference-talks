import { BasicCatalog, provideA2UI } from '@a2ui/angular';
import { injectBasicCatalogStyles } from '@a2ui/web_core/v1_0';
import { Injector, inject } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { DemoApp } from './demo-app';
import { Rehearsal } from './rehearsal';

injectBasicCatalogStyles();
void bootstrapApplication(DemoApp, {
  providers: [
    // #region a2ui-provider
    provideA2UI(() => {
      const injector = inject(Injector);
      return {
        catalogs: [new BasicCatalog()],
        actionHandler(action) {
          void injector.get(Rehearsal).select(action);
        },
      };
    }),
    // #endregion a2ui-provider
  ],
});
