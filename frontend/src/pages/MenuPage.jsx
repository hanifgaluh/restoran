import { useEffect, useMemo, useState } from 'react';
import MenuCard from '../components/MenuCard.jsx';
import { api } from '../services/api.js';

export default function MenuPage() {
  const [menus, setMenus] = useState([]);
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .getMenus()
      .then(setMenus)
      .catch((err) => setError(err.message))
      .finally(() => setIsLoading(false));
  }, []);

  const categories = useMemo(() => ['Semua', ...new Set(menus.map((menu) => menu.category))], [menus]);
  const filteredMenus =
    activeCategory === 'Semua' ? menus : menus.filter((menu) => menu.category === activeCategory);

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8">
        <p className="font-semibold text-accent">Menu</p>
        <h1 className="text-3xl font-bold text-gray-900">Daftar makanan dan minuman</h1>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`rounded-full px-4 py-2 text-sm font-semibold ${
              activeCategory === category ? 'bg-primary text-white' : 'bg-white text-gray-700 hover:bg-orange-50'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {isLoading && <p className="text-gray-600">Memuat menu...</p>}
      {error && <p className="rounded-md bg-red-50 p-4 text-red-700">{error}</p>}
      {!isLoading && !error && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredMenus.map((menu) => (
            <MenuCard key={menu.id} menu={menu} />
          ))}
        </div>
      )}
    </section>
  );
}
