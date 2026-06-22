import { Router } from 'express';
import { show } from '../controllers/restaurantInfoController.js';

const router = Router();

router.get('/', show);

export default router;
