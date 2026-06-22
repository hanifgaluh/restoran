import { useEffect, useState } from 'react';
import { api } from '../services/api.js';

export default function AdminMenusPage() {
  const [menus, setMenus] = useState([]);

  useEffect(() => {
    api.getMenus().then(setMenus);
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <p className="font-semibold text-accent">Kelola Menu</p>
        <h1 className="text-3xl font-bold text-gray-900">Data menu restoran</h1>
      </div>
      <section className="overflow-hidden rounded-lg border bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="bg-orange-50 text-gray-700">
              <tr>
                <th className="px-4 py-3">Nama</th>
                <th className="px-4 py-3">Kategori</th>
                <th className="px-4 py-3">Harga</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {menus.map((menu) => (
                <tr key={menu.id} className="border-t">
                  <td className="px-4 py-3 font-semibold">{menu.name}</td>
                  <td className="px-4 py-3">{menu.category}</td>
                  <td className="px-4 py-3">Rp{Number(menu.price).toLocaleString('id-ID')}</td>
                  <td className="px-4 py-3">{menu.is_available ? 'Tersedia' : 'Tidak tersedia'}</td>
                  <td className="px-4 py-3 text-gray-500">CRUD disiapkan tahap berikutnya</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
