export default function AdminNavbar({ onLogout }) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-orange-100 bg-white px-5 py-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-sm font-semibold text-accent">Dashboard Admin</p>
        <h2 className="text-2xl font-bold text-gray-900">Panel pengelolaan restoran</h2>
      </div>
      <button
        type="button"
        onClick={onLogout}
        className="inline-flex items-center justify-center rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-800"
      >
        Logout
      </button>
    </div>
  );
}