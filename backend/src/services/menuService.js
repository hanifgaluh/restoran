import { readJson } from './fileService.js';

export async function getMenus() {
  return readJson('menus.json');
}

export async function getMenuById(id) {
  const menus = await getMenus();
  return menus.find((menu) => menu.id === id);
}
