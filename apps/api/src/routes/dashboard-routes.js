import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';

export function createDashboardRoutes(dashboardController) {
  const router = Router();

  router.use(authenticate);
  router.get('/summary', dashboardController.summary);

  return router;
}
