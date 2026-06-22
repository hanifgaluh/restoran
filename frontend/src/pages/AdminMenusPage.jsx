import { useEffect, useState } from 'react';
import MenuForm from '../components/MenuForm.jsx';
import { api } from '../services/api.js';

const initialForm = {
  name: '',
  category: '',
  price: '',
  description: '',
  image: '',
  is_available: true,
};

export default function AdminMenusPage() {
  const [menus, setMenus] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    api
      .getMenus()
      .then(setMenus)
      .catch((fetchError) => setError(fetchError.message))
      .finally(() => setIsLoading(false));
  }, []);

  function resetForm() {
    setForm(initialForm);
    setEditingId('');
  }

  function handleEdit(menu) {
    setMessage('');
    setError('');
    setEditingId(menu.id);
    setForm({
      name: menu.name || '',
      category: menu.category || '',
      price: String(menu.price ?? ''),
      description: menu.description || '',
      image: menu.image || '',
      is_available: Boolean(menu.is_available),
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setMessage('');
    setIsSubmitting(true);

    try {
      const payload = {
        ...form,
        price: Number(form.price),
      };

      const savedMenu = editingId ? await api.updateMenu(editingId, payload) : await api.createMenu(payload);

      setMenus((current) => {
        if (editingId) {
          return current.map((menu) => (menu.id === editingId ? savedMenu : menu));
        }

        return [...current, savedMenu];
      });

      setMessage(editingId ? 'Menu berhasil diperbarui.' : 'Menu berhasil ditambahkan.');
      resetForm();
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDelete(id) {
    const confirmed = window.confirm('Hapus menu ini?');
    if (!confirmed) {
      return;
    }

    try {
      await api.deleteMenu(id);
      setMenus((current) => current.filter((menu) => menu.id !== id));
      if (editingId === id) {
        resetForm();
      }
      setMessage('Menu berhasil dihapus.');
    } catch (deleteError) {
      setError(deleteError.message);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">Kelola Menu</p>
        <h1 className="mt-2 text-3xl font-bold text-gray-900">Data menu restoran</h1>
      </div>

      {message ? <p className="rounded-2xl bg-green-50 px-4 py-3 text-sm text-green-700">{message}</p> : null}
      {error ? <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p> : null}

      <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <section className="overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm">
          <div className="border-b border-orange-100 px-5 py-4">
            <h2 className="text-xl font-bold text-gray-900">Daftar menu</h2>
            <p className="text-sm text-gray-600">Data diambil dari endpoint GET /api/menus.</p>
          </div>

          {isLoading ? (
            <p className="px-5 py-6 text-sm text-gray-600">Memuat data menu...</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-[760px] w-full text-left text-sm">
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
                  {menus.length === 0 ? (
                    <tr>
                      <td className="px-4 py-4 text-gray-500" colSpan="5">
                        Belum ada data menu.
                      </td>
                    </tr>
                  ) : (
                    menus.map((menu) => (
                      <tr key={menu.id} className="border-t align-top">
                        <td className="px-4 py-3">
                          <div className="font-semibold text-gray-900">{menu.name}</div>
                          <div className="max-w-xs text-xs leading-5 text-gray-500">{menu.description}</div>
                        </td>
                        <td className="px-4 py-3 text-gray-700">{menu.category}</td>
                        <td className="px-4 py-3 text-gray-700">Rp{Number(menu.price).toLocaleString('id-ID')}</td>
                        <td className="px-4 py-3 text-gray-700">{menu.is_available ? 'Tersedia' : 'Tidak tersedia'}</td>
                        <td className="px-4 py-3">
                          <div className="flex flex-wrap gap-2">
                            <button
                              type="button"
                              onClick={() => handleEdit(menu)}
                              className="rounded-xl border border-gray-300 px-3 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDelete(menu.id)}
                              className="rounded-xl border border-red-200 px-3 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-50"
                            >
                              Hapus
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <MenuForm
          value={form}
          onChange={setForm}
          onSubmit={handleSubmit}
          onCancel={editingId ? resetForm : undefined}
          isSubmitting={isSubmitting}
          submitLabel={editingId ? 'Simpan Perubahan' : 'Tambah Menu'}
        />
      </div>
    </div>
  );
}
