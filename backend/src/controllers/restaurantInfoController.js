import { getRestaurantInfo } from '../services/restaurantInfoService.js';

export async function show(req, res, next) {
  try {
    const info = await getRestaurantInfo();
    res.json({
      success: true,
      message: 'Informasi restoran berhasil diambil',
      data: info,
    });
  } catch (error) {
    next(error);
  }
}
