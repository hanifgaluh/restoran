import { NavLink } from 'react-router-dom';

const adminNavItems = [
  { to: '/admin/dashboard', label: 'Dashboard' },
  { to: '/admin/menus', label: 'Menu' },
  { to: '/admin/reservations', label: 'Reservasi' },
];

export default function AdminSidebar() {
  return (
    <aside className="rounded-2xl border border-orange-100 bg-white p-4 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">Admin Panel</p>
      <h1 className="mt-1 text-xl font-bold text-gray-900">Rasa Nusantara</h1>
      <p className="mt-2 text-sm leading-6 text-gray-600">Kelola menu dan reservasi dengan tampilan yang sederhana.</p>
      <nav className="mt-5 grid gap-2">
        {adminNavItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              [
                'rounded-xl px-4 py-3 text-sm font-semibold transition',
                isActive ? 'bg-primary text-white shadow-sm' : 'bg-orange-50 text-gray-700 hover:bg-orange-100',
              ].join(' ')
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}