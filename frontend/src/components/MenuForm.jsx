const initialMenu = {
  name: '',
  category: '',
  price: '',
  description: '',
  image: '',
  is_available: true,
};

export default function MenuForm({ value = initialMenu, onChange, onSubmit, onCancel, isSubmitting, submitLabel }) {
  function handleChange(event) {
    const { name, type, value: inputValue, checked } = event.target;
    onChange({
      ...value,
      [name]: type === 'checkbox' ? checked : inputValue,
    });
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-orange-100 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-accent">Form Menu</p>
          <h3 className="text-xl font-bold text-gray-900">{submitLabel === 'Simpan Perubahan' ? 'Edit menu' : 'Tambah menu baru'}</h3>
        </div>
      </div>

      <div className="mt-5 grid gap-4">
        <label className="grid gap-2 text-sm font-medium text-gray-700">
          Nama
          <input
            name="name"
            value={value.name}
            onChange={handleChange}
            className="rounded-xl border border-gray-300 px-3 py-2 focus:border-primary focus:outline-none"
          />
        </label>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="grid gap-2 text-sm font-medium text-gray-700">
            Kategori
            <input
              name="category"
              value={value.category}
              onChange={handleChange}
              className="rounded-xl border border-gray-300 px-3 py-2 focus:border-primary focus:outline-none"
            />
          </label>
          <label className="grid gap-2 text-sm font-medium text-gray-700">
            Harga
            <input
              type="number"
              min="0"
              name="price"
              value={value.price}
              onChange={handleChange}
              className="rounded-xl border border-gray-300 px-3 py-2 focus:border-primary focus:outline-none"
            />
          </label>
        </div>
        <label className="grid gap-2 text-sm font-medium text-gray-700">
          Deskripsi
          <textarea
            name="description"
            rows="4"
            value={value.description}
            onChange={handleChange}
            className="rounded-xl border border-gray-300 px-3 py-2 focus:border-primary focus:outline-none"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-gray-700">
          Gambar
          <input
            name="image"
            value={value.image}
            onChange={handleChange}
            className="rounded-xl border border-gray-300 px-3 py-2 focus:border-primary focus:outline-none"
          />
        </label>
        <label className="flex items-center gap-3 rounded-xl border border-gray-200 bg-orange-50 px-4 py-3 text-sm font-medium text-gray-700">
          <input
            type="checkbox"
            name="is_available"
            checked={Boolean(value.is_available)}
            onChange={handleChange}
            className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
          />
          Menu tersedia
        </label>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? 'Menyimpan...' : submitLabel}
        </button>
        {onCancel ? (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
          >
            Batal
          </button>
        ) : null}
      </div>
    </form>
  );
}