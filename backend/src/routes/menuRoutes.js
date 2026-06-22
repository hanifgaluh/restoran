import { Router } from 'express';
import { destroy, index, show, store, update } from '../controllers/menuController.js';

const router = Router();

router.get('/', index);
router.post('/', store);
router.get('/:id', show);
router.put('/:id', update);
router.delete('/:id', destroy);

export default router;
