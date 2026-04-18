import { resolveMonthRange } from '../utils/date.js';

function summarizeTransactions(transactions) {
  return transactions.reduce(
    (summary, transaction) => {
      summary[transaction.type] += transaction.amount;

      if (transaction.type === 'expense') {
        summary.expenseByCategory[transaction.category] =
          (summary.expenseByCategory[transaction.category] ?? 0) + transaction.amount;
      }

      return summary;
    },
    {
      income: 0,
      expense: 0,
      expenseByCategory: {}
    }
  );
}

export class InsightService {
  constructor({ transactionRepository, insightRepository, strategies }) {
    this.transactionRepository = transactionRepository;
    this.insightRepository = insightRepository;
    this.strategies = strategies;
  }

  async generateMonthlyInsights(userId, monthValue) {
    const range = resolveMonthRange(monthValue);
    const cachedInsights = await this.insightRepository.findMonthlyInsights(userId, range.monthKey);

    if (cachedInsights) {
      return {
        month: range.monthKey,
        insights: cachedInsights.insights
      };
    }

    const [currentTransactions, previousTransactions] = await Promise.all([
      this.transactionRepository.findByUserIdInRange(userId, range.startDate, range.endDate),
      this.transactionRepository.findByUserIdInRange(
        userId,
        range.previousStartDate,
        range.previousEndDate
      )
    ]);

    const currentSummary = summarizeTransactions(currentTransactions);
    const previousSummary = summarizeTransactions(previousTransactions);
    const insights = this.strategies
      .map((strategy) => strategy.generate({ currentSummary, previousSummary }))
      .filter(Boolean);

    if (!insights.length) {
      insights.push({
        title: 'Your spending looks stable',
        message: 'No major budget risks were detected this month. Keep logging transactions to maintain reliable insights.',
        severity: 'success'
      });
    }

    await this.insightRepository.upsertMonthlyInsights(userId, range.monthKey, insights);

    return {
      month: range.monthKey,
      insights
    };
  }
}
