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
  getReservations: () => request('/reservations'),
  createReservation: (reservation) =>
    request('/reservations', {
      method: 'POST',
      body: JSON.stringify(reservation),
    }),
  getRestaurantInfo: () => request('/restaurant-info'),
  sendChatMessage: (message) =>
    request('/chat', {
      method: 'POST',
      body: JSON.stringify({ message }),
    }),
};
