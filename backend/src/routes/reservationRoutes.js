import { Router } from 'express';
import { index, store } from '../controllers/reservationController.js';
import { validateReservation } from '../middlewares/validateReservation.js';

const router = Router();

router.get('/', index);
router.post('/', validateReservation, store);

export default router;
