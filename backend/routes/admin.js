import { Router } from 'express';
import { adminLogin, adminMe, adminLogout } from '../controllers/adminController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router();

router.post('/login',  adminLogin);
router.get('/me',      authMiddleware, adminMe);
router.post('/logout', authMiddleware, adminLogout);

export default router;
