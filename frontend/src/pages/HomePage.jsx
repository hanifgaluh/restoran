import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import MenuCard from '../components/MenuCard.jsx';
import { api } from '../services/api.js';

export default function HomePage() {
  const [menus, setMenus] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    api
      .getMenus()
      .then((data) => setMenus(data.slice(0, 3)))
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <div>
      <section className="bg-primary text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 md:grid-cols-[1.1fr_0.9fr] md:items-center">
          <div className="space-y-6">
            <p className="font-semibold uppercase tracking-wide text-orange-100">Company Profile Restoran</p>
            <h1 className="text-4xl font-bold leading-tight md:text-5xl">Rasa Nusantara</h1>
            <p className="max-w-xl text-lg text-orange-50">
              Restoran keluarga dengan menu khas Indonesia, suasana hangat, dan reservasi yang mudah.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/menu" className="rounded-md bg-white px-5 py-3 font-semibold text-primary">
                Lihat Menu
              </Link>
              <Link to="/reservation" className="rounded-md border border-white px-5 py-3 font-semibold">
                Buat Reservasi
              </Link>
            </div>
          </div>
          <img
            src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80"
            alt="Suasana restoran"
            className="h-80 w-full rounded-lg object-cover shadow-lg"
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="font-semibold text-accent">Menu Unggulan</p>
            <h2 className="text-2xl font-bold text-gray-900">Pilihan favorit pelanggan</h2>
          </div>
          <Link to="/menu" className="text-sm font-semibold text-primary hover:underline">
            Semua menu
          </Link>
        </div>
        {isLoading ? (
          <p className="text-gray-600">Memuat menu...</p>
        ) : (
          <div className="grid gap-5 md:grid-cols-3">
            {menus.map((menu) => (
              <MenuCard key={menu.id} menu={menu} />
            ))}
          </div>
        )}
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <div className="max-w-3xl space-y-3">
            <p className="font-semibold text-accent">Tentang Kami</p>
            <h2 className="text-2xl font-bold text-gray-900">Sederhana, hangat, dan cocok untuk makan bersama.</h2>
            <p className="text-gray-600">
              Website ini disiapkan sebagai company profile restoran dengan fitur inti: profil, menu, reservasi,
              kontak, chatbot, dan halaman admin sederhana.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
