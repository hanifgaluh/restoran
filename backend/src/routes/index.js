import { Router } from 'express';
import chatRoutes from './chatRoutes.js';
import menuRoutes from './menuRoutes.js';
import reservationRoutes from './reservationRoutes.js';
import restaurantInfoRoutes from './restaurantInfoRoutes.js';

const router = Router();

router.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'API berjalan',
    data: {
      status: 'ok',
    },
  });
});

router.use('/menus', menuRoutes);
router.use('/reservations', reservationRoutes);
router.use('/restaurant-info', restaurantInfoRoutes);
router.use('/chat', chatRoutes);

export default router;
