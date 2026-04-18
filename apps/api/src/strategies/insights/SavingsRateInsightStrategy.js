import { BaseInsightStrategy } from './BaseInsightStrategy.js';

export class SavingsRateInsightStrategy extends BaseInsightStrategy {
  generate({ currentSummary }) {
    const income = currentSummary.income;
    const balance = currentSummary.income - currentSummary.expense;

    if (!income) {
      return {
        title: 'Track income sources for better insight quality',
        message: 'Add income transactions to unlock more accurate savings recommendations and trend comparisons.',
        severity: 'info'
      };
    }

    const savingsRate = balance / income;

    if (savingsRate < 0.1) {
      return {
        title: 'Savings rate is below your target',
        message: `You saved ${Math.max(0, Math.round(savingsRate * 100))}% of income this month. Try automating a transfer right after payday to protect savings first.`,
        severity: 'warning'
      };
    }

    return {
      title: 'Savings trend is healthy',
      message: `You kept ${Math.round(savingsRate * 100)}% of income after expenses. Keeping this pace supports a stronger emergency fund.`,
      severity: 'success'
    };
  }
}
