import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';

export function createInsightRoutes(insightController) {
  const router = Router();

  router.use(authenticate);
  router.get('/monthly', insightController.monthly);

  return router;
}
