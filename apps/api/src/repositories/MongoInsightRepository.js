import { InsightRepository } from '../domain/repositories/insight-repository.js';
import { InsightModel } from '../models/Insight.js';

export class MongoInsightRepository extends InsightRepository {
  async upsertMonthlyInsights(userId, month, insights) {
    return InsightModel.findOneAndUpdate(
      { userId, month },
      { insights },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    ).lean();
  }

  async findMonthlyInsights(userId, month) {
    return InsightModel.findOne({ userId, month }).lean();
  }
}
