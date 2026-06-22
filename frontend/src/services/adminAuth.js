const ADMIN_AUTH_KEY = 'restaurant_admin_auth';

export function isAdminAuthenticated() {
  return localStorage.getItem(ADMIN_AUTH_KEY) === 'true';
}

export function loginAdmin() {
  localStorage.setItem(ADMIN_AUTH_KEY, 'true');
}

export function logoutAdmin() {
  localStorage.removeItem(ADMIN_AUTH_KEY);
}