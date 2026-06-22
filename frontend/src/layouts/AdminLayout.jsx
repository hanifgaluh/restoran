import { NavLink, Outlet } from 'react-router-dom';

const adminNavItems = [
  { to: '/admin/dashboard', label: 'Dashboard' },
  { to: '/admin/menus', label: 'Menu' },
  { to: '/admin/reservations', label: 'Reservasi' },
];

export default function AdminLayout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <aside className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-gray-500">Admin Restoran</p>
            <h1 className="text-xl font-bold text-primary">Rasa Nusantara</h1>
          </div>
          <nav className="flex flex-wrap gap-3 text-sm font-medium">
            {adminNavItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2 ${isActive ? 'bg-primary text-white' : 'text-gray-700 hover:bg-orange-50'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </aside>
      <main className="mx-auto max-w-6xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
}
