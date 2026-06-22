import { Outlet, useNavigate } from 'react-router-dom';
import AdminNavbar from '../components/AdminNavbar.jsx';
import AdminSidebar from '../components/AdminSidebar.jsx';
import { logoutAdmin } from '../services/adminAuth.js';

export default function AdminLayout() {
  const navigate = useNavigate();

  function handleLogout() {
    logoutAdmin();
    navigate('/admin/login', { replace: true });
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-white">
      <div className="mx-auto grid min-h-screen max-w-7xl gap-6 px-4 py-4 lg:grid-cols-[280px_minmax(0,1fr)] lg:px-6">
        <div className="lg:sticky lg:top-4 lg:self-start">
          <AdminSidebar />
        </div>

        <main className="space-y-5">
          <AdminNavbar onLogout={handleLogout} />
          <Outlet />
        </main>
      </div>
    </div>
  );
}
