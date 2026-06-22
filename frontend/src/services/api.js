const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5002/api';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  const payload = await response.json();

  if (!response.ok || payload.success === false) {
    throw new Error(payload.message || 'Terjadi kesalahan saat menghubungi server');
  }

  return payload.data;
}

export const api = {
  getMenus: () => request('/menus'),
  getMenuById: (id) => request(`/menus/${id}`),
  createMenu: (menu) =>
    request('/menus', {
      method: 'POST',
      body: JSON.stringify(menu),
    }),
  updateMenu: (id, menu) =>
    request(`/menus/${id}`, {
      method: 'PUT',
      body: JSON.stringify(menu),
    }),
  deleteMenu: (id) =>
    request(`/menus/${id}`, {
      method: 'DELETE',
    }),
  getReservations: () => request('/reservations'),
  createReservation: (reservation) =>
    request('/reservations', {
      method: 'POST',
      body: JSON.stringify(reservation),
    }),
  updateReservationStatus: (id, status) =>
    request(`/reservations/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    }),
  deleteReservation: (id) =>
    request(`/reservations/${id}`, {
      method: 'DELETE',
    }),
  getRestaurantInfo: () => request('/restaurant-info'),
  sendChatMessage: (message) =>
    request('/chat', {
      method: 'POST',
      body: JSON.stringify({ message }),
    }),
};
