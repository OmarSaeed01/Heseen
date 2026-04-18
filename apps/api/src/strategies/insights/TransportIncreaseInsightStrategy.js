import { BaseInsightStrategy } from './BaseInsightStrategy.js';

export class TransportIncreaseInsightStrategy extends BaseInsightStrategy {
  generate({ currentSummary, previousSummary }) {
    const previousTransport = previousSummary.expenseByCategory.transport ?? 0;
    const currentTransport = currentSummary.expenseByCategory.transport ?? 0;

    if (!previousTransport || currentTransport <= previousTransport) {
      return null;
    }

    const increase = ((currentTransport - previousTransport) / previousTransport) * 100;

    if (increase < 15) {
      return null;
    }

    return {
      title: 'Transport costs increased',
      message: `Transport spending increased by ${Math.round(increase)}% compared with last month. Reviewing ride frequency or fuel use could help recover budget.`,
      severity: 'warning'
    };
  }
}
