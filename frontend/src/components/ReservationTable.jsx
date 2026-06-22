const statusClasses = {
  pending: 'bg-amber-100 text-amber-800',
  confirmed: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
};

export default function ReservationTable({ reservations, onStatusChange, onDelete }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-[920px] w-full text-left text-sm">
          <thead className="bg-orange-50 text-gray-700">
            <tr>
              <th className="px-4 py-3">Pelanggan</th>
              <th className="px-4 py-3">Kontak</th>
              <th className="px-4 py-3">Jadwal</th>
              <th className="px-4 py-3">Detail</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {reservations.map((reservation) => (
              <tr key={reservation.id} className="border-t align-top">
                <td className="px-4 py-3">
                  <div className="font-semibold text-gray-900">{reservation.customer_name}</div>
                  <div className="text-xs text-gray-500">{reservation.id}</div>
                </td>
                <td className="px-4 py-3 text-gray-700">{reservation.phone}</td>
                <td className="px-4 py-3 text-gray-700">
                  <div>{reservation.reservation_date}</div>
                  <div>{reservation.reservation_time}</div>
                </td>
                <td className="px-4 py-3 text-gray-700">
                  <div>{reservation.number_of_people} orang</div>
                  <div className="max-w-xs text-xs leading-5 text-gray-500">{reservation.notes || '-'}</div>
                </td>
                <td className="px-4 py-3">
                  <select
                    value={reservation.status}
                    onChange={(event) => onStatusChange(reservation.id, event.target.value)}
                    className={`rounded-xl border border-transparent px-3 py-2 text-sm font-semibold capitalize ${statusClasses[reservation.status] || 'bg-gray-100 text-gray-700'}`}
                  >
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </td>
                <td className="px-4 py-3">
                  <button
                    type="button"
                    onClick={() => onDelete(reservation.id)}
                    className="rounded-xl border border-red-200 px-3 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-50"
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}