import { Component, computed, input } from '@angular/core';
import { expenseGradient, type Expense } from '../../fixtures/shop-expenses';

const chartStyles = `.donut { width: 12rem; aspect-ratio: 1; border-radius: 50%;
  mask-image: radial-gradient(circle, transparent 46%, black 47%); }`;

// #region chart-example
@Component({
  template: `<div class="donut" role="img"
    aria-label="Expense breakdown"
    [style.background]="pie()"></div>`,
  styles: chartStyles,
})
export class ExpenseBreakdownCard {
  readonly expenses =
    input.required<Expense[]>();
  readonly pie = computed(() =>
    expenseGradient(this.expenses()),
  );
}
// #endregion chart-example
