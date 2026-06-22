import { Router } from 'express';
import { reply } from '../controllers/chatController.js';

const router = Router();

router.post('/', reply);

export default router;
