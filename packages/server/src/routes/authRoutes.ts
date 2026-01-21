import { Router } from 'express';
import { syncUser } from '../controllers/authController';
import { checkAuth } from '../middleware/checkAuth';

const router = Router();

// Endpoint: POST /api/auth/sync
// Protegido por 'checkAuth'. Solo entra quien tenga token.
router.post('/sync', checkAuth, syncUser);

export default router;