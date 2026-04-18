import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';

export function createTransactionRoutes(transactionController) {
  const router = Router();

  router.use(authenticate);
  router.get('/', transactionController.listRecent);
  router.post('/', transactionController.create);
  router.put('/:id', transactionController.update);
  router.delete('/:id', transactionController.remove);

  return router;
}
