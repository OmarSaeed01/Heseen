import { env } from '../config/env.js';
import { MongoInsightRepository } from '../repositories/MongoInsightRepository.js';
import { MongoTransactionRepository } from '../repositories/MongoTransactionRepository.js';
import { MongoUserRepository } from '../repositories/MongoUserRepository.js';
import { AuthService } from './AuthService.js';
import { DashboardService } from './DashboardService.js';
import { InsightService } from './InsightService.js';
import { TransactionService } from './TransactionService.js';
import { FoodSpendInsightStrategy } from '../strategies/insights/FoodSpendInsightStrategy.js';
import { SavingsRateInsightStrategy } from '../strategies/insights/SavingsRateInsightStrategy.js';
import { TransportIncreaseInsightStrategy } from '../strategies/insights/TransportIncreaseInsightStrategy.js';

export function createServices() {
  const userRepository = new MongoUserRepository();
  const transactionRepository = new MongoTransactionRepository();
  const insightRepository = new MongoInsightRepository();
  const strategies = [
    new FoodSpendInsightStrategy(),
    new TransportIncreaseInsightStrategy(),
    new SavingsRateInsightStrategy()
  ];

  return {
    authService: new AuthService({
      userRepository,
      jwtSecret: env.JWT_SECRET
    }),
    transactionService: new TransactionService({ transactionRepository }),
    dashboardService: new DashboardService({ transactionRepository }),
    insightService: new InsightService({
      transactionRepository,
      insightRepository,
      strategies
    })
  };
}
