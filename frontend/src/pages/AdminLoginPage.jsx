import { Link } from 'react-router-dom';

export default function AdminLoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-cream px-4">
      <section className="w-full max-w-md rounded-lg border border-orange-100 bg-white p-6 shadow-sm">
        <p className="font-semibold text-accent">Admin</p>
        <h1 className="mb-6 text-2xl font-bold text-gray-900">Login Admin</h1>
        <form className="space-y-4">
          <label className="block space-y-2">
            <span className="text-sm font-semibold">Email atau username</span>
            <input className="w-full rounded-md border border-gray-300 px-3 py-2" placeholder="admin@restoran.test" />
          </label>
          <label className="block space-y-2">
            <span className="text-sm font-semibold">Password</span>
            <input type="password" className="w-full rounded-md border border-gray-300 px-3 py-2" placeholder="********" />
          </label>
          <Link to="/admin/dashboard" className="block rounded-md bg-primary px-5 py-3 text-center font-semibold text-white hover:bg-orange-800">
            Login Demo
          </Link>
          <p className="text-xs text-gray-500">Autentikasi asli disiapkan pada tahap berikutnya.</p>
        </form>
      </section>
    </main>
  );
}
