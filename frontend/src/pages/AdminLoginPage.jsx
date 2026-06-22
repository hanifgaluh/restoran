import { useEffect, useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { isAdminAuthenticated, loginAdmin } from '../services/adminAuth.js';

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    if (isAdminAuthenticated()) {
      navigate('/admin/dashboard', { replace: true });
    }
  }, [navigate]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (form.username === 'admin' && form.password === 'admin123') {
      loginAdmin();
      navigate('/admin/dashboard', { replace: true, state: { from: location } });
      return;
    }

    setError('Username/email atau password salah.');
  }

  if (isAdminAuthenticated()) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-orange-100 via-amber-50 to-white px-4">
      <section className="w-full max-w-md rounded-3xl border border-orange-100 bg-white p-8 shadow-xl shadow-orange-100/60">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">Admin</p>
        <h1 className="mt-2 text-3xl font-bold text-gray-900">Login Admin</h1>
        <p className="mt-2 text-sm leading-6 text-gray-600">Gunakan credential dummy untuk masuk ke dashboard.</p>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <label className="grid gap-2 text-sm font-medium text-gray-700">
            Username atau email
            <input
              name="username"
              value={form.username}
              onChange={handleChange}
              className="rounded-xl border border-gray-300 px-3 py-2 focus:border-primary focus:outline-none"
              placeholder="admin"
            />
          </label>
          <label className="grid gap-2 text-sm font-medium text-gray-700">
            Password
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              className="rounded-xl border border-gray-300 px-3 py-2 focus:border-primary focus:outline-none"
              placeholder="admin123"
            />
          </label>
          {error ? <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p> : null}
          <button
            type="submit"
            className="w-full rounded-xl bg-primary px-5 py-3 font-semibold text-white transition hover:bg-orange-800"
          >
            Masuk
          </button>
        </form>
      </section>
    </main>
  );
}
