import { BaseInsightStrategy } from './BaseInsightStrategy.js';

export class FoodSpendInsightStrategy extends BaseInsightStrategy {
  generate({ currentSummary }) {
    const totalExpense = currentSummary.expense;
    const foodExpense = currentSummary.expenseByCategory.food ?? 0;

    if (!totalExpense || foodExpense / totalExpense < 0.35) {
      return null;
    }

    return {
      title: 'Food spending is dominating your budget',
      message: `Food represents ${Math.round((foodExpense / totalExpense) * 100)}% of this month's expenses. Consider meal planning or setting a weekly dining cap.`,
      severity: 'warning'
    };
  }
}
