import cors from 'cors';
import express from 'express';
import morgan from 'morgan';
import { errorHandler } from './middleware/error-handler.js';
import { createServices } from './services/ServiceFactory.js';
import { AuthController } from './controllers/AuthController.js';
import { TransactionController } from './controllers/TransactionController.js';
import { DashboardController } from './controllers/DashboardController.js';
import { InsightController } from './controllers/InsightController.js';
import { createAuthRoutes } from './routes/auth-routes.js';
import { createTransactionRoutes } from './routes/transaction-routes.js';
import { createDashboardRoutes } from './routes/dashboard-routes.js';
import { createInsightRoutes } from './routes/insight-routes.js';

export function createApp() {
  const services = createServices();
  const authController = new AuthController(services);
  const transactionController = new TransactionController(services);
  const dashboardController = new DashboardController(services);
  const insightController = new InsightController(services);
  const app = express();

  app.use(
    cors({
      origin: true,
      credentials: true
    })
  );
  app.use(express.json());
  app.use(morgan('dev'));

  app.get('/health', (_request, response) => {
    response.status(200).json({ status: 'ok' });
  });

  app.use('/api/auth', createAuthRoutes(authController));
  app.use('/api/transactions', createTransactionRoutes(transactionController));
  app.use('/api/dashboard', createDashboardRoutes(dashboardController));
  app.use('/api/insights', createInsightRoutes(insightController));
  app.use(errorHandler);

  return app;
}
