import { asyncHandler } from '../utils/errors.js';

export class InsightController {
  constructor({ insightService }) {
    this.monthly = asyncHandler(async (request, response) => {
      const insights = await insightService.generateMonthlyInsights(
        request.user.sub,
        request.query.month
      );
      response.status(200).json(insights);
    });
  }
}
