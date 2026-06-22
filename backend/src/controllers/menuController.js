import { getMenuById, getMenus } from '../services/menuService.js';

export async function index(req, res, next) {
  try {
    const menus = await getMenus();
    res.json({
      success: true,
      message: 'Data menu berhasil diambil',
      data: menus,
    });
  } catch (error) {
    next(error);
  }
}

export async function show(req, res, next) {
  try {
    const menu = await getMenuById(req.params.id);

    if (!menu) {
      return res.status(404).json({
        success: false,
        message: 'Menu tidak ditemukan',
        error: 'NotFound',
      });
    }

    return res.json({
      success: true,
      message: 'Detail menu berhasil diambil',
      data: menu,
    });
  } catch (error) {
    return next(error);
  }
}
