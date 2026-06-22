import { Router } from 'express';
import { destroy, index, store, updateStatus } from '../controllers/reservationController.js';
import { validateReservation } from '../middlewares/validateReservation.js';

const router = Router();

router.get('/', index);
router.post('/', validateReservation, store);
router.put('/:id/status', updateStatus);
router.delete('/:id', destroy);

export default router;
