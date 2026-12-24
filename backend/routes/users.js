import { Router } from 'express';
import { listUsers, addUser, patchUser, removeUser } from '../controllers/userController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router();

router.use(authMiddleware);

router.get('/',        listUsers);
router.post('/',       addUser);
router.patch('/:id',   patchUser);
router.delete('/:id',  removeUser);

export default router;
