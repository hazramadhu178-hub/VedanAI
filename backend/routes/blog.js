import { Router } from 'express';
import { listPosts, publishPost, removePost } from '../controllers/blogController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router();

router.use(authMiddleware);

router.get('/',       listPosts);
router.post('/',      publishPost);
router.delete('/:id', removePost);

export default router;
