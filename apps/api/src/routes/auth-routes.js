import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';

export function createAuthRoutes(authController) {
  const router = Router();

  router.post('/register', authController.register);
  router.post('/login', authController.login);
  router.get('/profile', authenticate, authController.profile);

  return router;
}
