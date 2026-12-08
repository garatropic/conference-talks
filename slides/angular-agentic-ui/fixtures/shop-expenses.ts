export type Expense = { category: string; amount: number }

export const shopExpenses: Expense[] = [
  { category: 'Stock', amount: 66000 },
  { category: 'Wages', amount: 30000 },
  { category: 'Rent', amount: 18000 },
  { category: 'Utilities', amount: 6000 },
]

const colors = ['#711bae', '#dd217c', '#4b429b', '#267a72']

export function totalExpenses(expenses: readonly Expense[]) {
  return expenses.reduce((sum, expense) => sum + expense.amount, 0)
}

export function expenseSlices(expenses: readonly Expense[]) {
  const total = totalExpenses(expenses)
  let runningAmount = 0
  return expenses.map((expense, index) => {
    const start = total > 0 ? runningAmount / total * 100 : 0
    runningAmount += expense.amount
    return {
      ...expense,
      start,
      end: total > 0 ? runningAmount / total * 100 : 0,
      share: total > 0 ? expense.amount / total : 0,
      color: colors[index % colors.length],
    }
  })
}

export function expenseGradient(expenses: readonly Expense[]) {
  if (totalExpenses(expenses) <= 0) return '#e4d9ed'
  const stops = expenseSlices(expenses).map(slice => `${slice.color} ${slice.start}% ${slice.end}%`)
  return `conic-gradient(${stops.join(', ')})`
}
