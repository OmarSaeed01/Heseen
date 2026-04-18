import { describe, expect, it } from 'vitest';
import { InsightService } from '../../src/services/InsightService.js';
import { FoodSpendInsightStrategy } from '../../src/strategies/insights/FoodSpendInsightStrategy.js';
import { SavingsRateInsightStrategy } from '../../src/strategies/insights/SavingsRateInsightStrategy.js';
import { TransportIncreaseInsightStrategy } from '../../src/strategies/insights/TransportIncreaseInsightStrategy.js';

function createTransactionRepositoryStub(dataset) {
  return {
    async findByUserIdInRange(_userId, startDate) {
      return startDate.getUTCMonth() === 2 ? dataset.current : dataset.previous;
    }
  };
}

function createInsightRepositoryStub() {
  let snapshot = null;

  return {
    async findMonthlyInsights() {
      return snapshot;
    },
    async upsertMonthlyInsights(_userId, month, insights) {
      snapshot = { month, insights };
      return snapshot;
    }
  };
}

describe('InsightService', () => {
  it('generates smart financial insights from monthly behavior', async () => {
    const transactionRepository = createTransactionRepositoryStub({
      current: [
        { type: 'income', amount: 4000, category: 'salary' },
        { type: 'expense', amount: 1500, category: 'food' },
        { type: 'expense', amount: 600, category: 'transport' },
        { type: 'expense', amount: 1500, category: 'bills' }
      ],
      previous: [
        { type: 'income', amount: 3800, category: 'salary' },
        { type: 'expense', amount: 300, category: 'transport' }
      ]
    });

    const service = new InsightService({
      transactionRepository,
      insightRepository: createInsightRepositoryStub(),
      strategies: [
        new FoodSpendInsightStrategy(),
        new TransportIncreaseInsightStrategy(),
        new SavingsRateInsightStrategy()
      ]
    });

    const result = await service.generateMonthlyInsights('user-1', '2026-03');

    expect(result.month).toBe('2026-03');
    expect(result.insights).toHaveLength(3);
    expect(result.insights.map((insight) => insight.title)).toContain(
      'Transport costs increased'
    );
  });

  it('returns a stable message when no risks are detected', async () => {
    const service = new InsightService({
      transactionRepository: createTransactionRepositoryStub({
        current: [
          { type: 'income', amount: 5000, category: 'salary' },
          { type: 'expense', amount: 500, category: 'food' },
          { type: 'expense', amount: 1000, category: 'housing' }
        ],
        previous: [
          { type: 'income', amount: 4800, category: 'salary' },
          { type: 'expense', amount: 450, category: 'food' }
        ]
      }),
      insightRepository: createInsightRepositoryStub(),
      strategies: [new FoodSpendInsightStrategy(), new TransportIncreaseInsightStrategy()]
    });

    const result = await service.generateMonthlyInsights('user-1', '2026-03');

    expect(result.insights).toHaveLength(1);
    expect(result.insights[0].severity).toBe('success');
  });
});
