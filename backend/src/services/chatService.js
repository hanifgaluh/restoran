import { getMenus } from './menuService.js';
import { getRestaurantInfo } from './restaurantInfoService.js';

export async function getChatReply(message = '') {
  const normalizedMessage = message.toLowerCase();
  const info = await getRestaurantInfo();

  if (normalizedMessage.includes('menu') || normalizedMessage.includes('makan') || normalizedMessage.includes('minum')) {
    const menus = await getMenus();
    const menuNames = menus
      .filter((menu) => menu.is_available)
      .slice(0, 3)
      .map((menu) => menu.name)
      .join(', ');

    return `Beberapa menu yang tersedia saat ini: ${menuNames}. Silakan buka halaman Menu untuk daftar lengkap.`;
  }

  if (normalizedMessage.includes('jam') || normalizedMessage.includes('buka')) {
    return `Restoran buka ${info.opening_hours}.`;
  }

  if (normalizedMessage.includes('lokasi') || normalizedMessage.includes('alamat')) {
    return `Lokasi restoran berada di ${info.address}.`;
  }

  if (normalizedMessage.includes('reservasi') || normalizedMessage.includes('booking')) {
    return 'Reservasi bisa dibuat melalui halaman Reservasi dengan mengisi nama, kontak, tanggal, jam, dan jumlah orang.';
  }

  return 'Saya bisa membantu menjawab pertanyaan seputar menu, jam buka, lokasi, dan reservasi restoran.';
}
