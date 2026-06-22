export default function MenuCard({ menu }) {
  return (
    <article className="overflow-hidden rounded-lg border border-orange-100 bg-white shadow-sm">
      <img src={menu.image} alt={menu.name} className="h-48 w-full object-cover" />
      <div className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-accent">{menu.category}</p>
            <h3 className="text-lg font-bold text-gray-900">{menu.name}</h3>
          </div>
          <span className="whitespace-nowrap font-semibold text-primary">
            Rp{Number(menu.price).toLocaleString('id-ID')}
          </span>
        </div>
        <p className="text-sm text-gray-600">{menu.description}</p>
        <span
          className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
            menu.is_available ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
          }`}
        >
          {menu.is_available ? 'Tersedia' : 'Tidak tersedia'}
        </span>
      </div>
    </article>
  );
}
