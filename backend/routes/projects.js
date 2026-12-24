import { Router } from 'express';
import { listProjects, addProject, removeProject } from '../controllers/projectController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router();

router.use(authMiddleware);

router.get('/',       listProjects);
router.post('/',      addProject);
router.delete('/:id', removeProject);

export default router;
