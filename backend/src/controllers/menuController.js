import { createMenu, deleteMenu, getMenuById, getMenus, updateMenu } from '../services/menuService.js';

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

export async function store(req, res, next) {
  try {
    const menu = await createMenu(req.body);

    return res.status(201).json({
      success: true,
      message: 'Menu berhasil ditambahkan',
      data: menu,
    });
  } catch (error) {
    return next(error);
  }
}

export async function update(req, res, next) {
  try {
    const menu = await updateMenu(req.params.id, req.body);

    if (!menu) {
      return res.status(404).json({
        success: false,
        message: 'Menu tidak ditemukan',
        error: 'NotFound',
      });
    }

    return res.json({
      success: true,
      message: 'Menu berhasil diperbarui',
      data: menu,
    });
  } catch (error) {
    return next(error);
  }
}

export async function destroy(req, res, next) {
  try {
    const deleted = await deleteMenu(req.params.id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Menu tidak ditemukan',
        error: 'NotFound',
      });
    }

    return res.json({
      success: true,
      message: 'Menu berhasil dihapus',
      data: null,
    });
  } catch (error) {
    return next(error);
  }
}
