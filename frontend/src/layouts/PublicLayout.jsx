import { Link, NavLink, Outlet } from 'react-router-dom';
import ChatbotWidget from '../components/ChatbotWidget.jsx';
import Footer from '../components/Footer.jsx';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/reservation', label: 'Reservasi' },
  { to: '/contact', label: 'Kontak' },
];

export default function PublicLayout() {
  return (
    <div className="min-h-screen bg-cream">
      <header className="sticky top-0 z-30 border-b border-orange-100 bg-white/95 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <Link to="/" className="text-xl font-bold text-primary">
            Rasa Nusantara
          </Link>
          <div className="flex flex-wrap items-center gap-3 text-sm font-medium text-gray-700">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  isActive ? 'text-primary' : 'transition hover:text-primary'
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>

      <Footer />
      <ChatbotWidget />
    </div>
  );
}
