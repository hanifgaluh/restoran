import { readJson, writeJson } from './fileService.js';

export async function getMenus() {
  return readJson('menus.json');
}

export async function getMenuById(id) {
  const menus = await getMenus();
  return menus.find((menu) => menu.id === id);
}

function getNextMenuId(menus) {
  const highestNumber = menus.reduce((highest, menu) => {
    const match = typeof menu.id === 'string' ? menu.id.match(/^menu-(\d+)$/) : null;

    if (!match) {
      return highest;
    }

    return Math.max(highest, Number(match[1]));
  }, 0);

  return `menu-${String(highestNumber + 1).padStart(3, '0')}`;
}

export async function createMenu(payload) {
  const menus = await getMenus();
  const now = new Date().toISOString();
  const menu = {
    id: getNextMenuId(menus),
    name: payload.name,
    category: payload.category,
    price: Number(payload.price),
    description: payload.description,
    image: payload.image,
    is_available: payload.is_available !== false && payload.is_available !== 'false',
    created: now,
    updated: now,
  };

  menus.push(menu);
  await writeJson('menus.json', menus);

  return menu;
}

export async function updateMenu(id, payload) {
  const menus = await getMenus();
  const menuIndex = menus.findIndex((item) => item.id === id);

  if (menuIndex === -1) {
    return null;
  }

  const now = new Date().toISOString();
  const currentMenu = menus[menuIndex];
  const updatedMenu = {
    ...currentMenu,
    name: payload.name,
    category: payload.category,
    price: Number(payload.price),
    description: payload.description,
    image: payload.image,
    is_available: payload.is_available !== false && payload.is_available !== 'false',
    updated: now,
  };

  menus[menuIndex] = updatedMenu;
  await writeJson('menus.json', menus);

  return updatedMenu;
}

export async function deleteMenu(id) {
  const menus = await getMenus();
  const filteredMenus = menus.filter((menu) => menu.id !== id);

  if (filteredMenus.length === menus.length) {
    return null;
  }

  await writeJson('menus.json', filteredMenus);
  return true;
}
