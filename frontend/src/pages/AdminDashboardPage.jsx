import { useEffect, useState } from 'react';
import { api } from '../services/api.js';
import StatCard from '../components/StatCard.jsx';

export default function AdminDashboardPage() {
  const [menus, setMenus] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([api.getMenus(), api.getReservations()])
      .then(([menuData, reservationData]) => {
        setMenus(menuData);
        setReservations(reservationData);
      })
      .catch((fetchError) => setError(fetchError.message))
      .finally(() => setIsLoading(false));
  }, []);

  const availableMenus = menus.filter((menu) => menu.is_available).length;
  const pendingReservations = reservations.filter((reservation) => reservation.status === 'pending').length;
  const recentReservations = [...reservations].sort((a, b) => new Date(b.created) - new Date(a.created)).slice(0, 5);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">Dashboard</p>
        <h1 className="mt-2 text-3xl font-bold text-gray-900">Ringkasan restoran</h1>
      </div>

      {error ? <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p> : null}

      {isLoading ? (
        <p className="text-sm text-gray-600">Memuat ringkasan...</p>
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <StatCard title="Total menu" value={menus.length} description="Seluruh menu yang tersimpan di backend." />
            <StatCard title="Menu tersedia" value={availableMenus} description="Menu aktif yang bisa ditampilkan ke pelanggan." />
            <StatCard title="Total reservasi" value={reservations.length} description="Semua reservasi pelanggan yang masuk." />
            <StatCard title="Reservasi pending" value={pendingReservations} description="Reservasi yang masih menunggu konfirmasi." />
          </div>

          <section className="rounded-2xl border border-orange-100 bg-white p-5 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900">Reservasi terbaru</h2>
            <div className="mt-4 overflow-hidden rounded-xl border border-gray-100">
              <div className="overflow-x-auto">
                <table className="min-w-[720px] w-full text-left text-sm">
                  <thead className="bg-orange-50 text-gray-700">
                    <tr>
                      <th className="px-4 py-3">Pelanggan</th>
                      <th className="px-4 py-3">Jadwal</th>
                      <th className="px-4 py-3">Orang</th>
                      <th className="px-4 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentReservations.length === 0 ? (
                      <tr>
                        <td className="px-4 py-4 text-gray-500" colSpan="4">
                          Belum ada reservasi.
                        </td>
                      </tr>
                    ) : (
                      recentReservations.map((reservation) => (
                        <tr key={reservation.id} className="border-t">
                          <td className="px-4 py-3 font-semibold text-gray-900">{reservation.customer_name}</td>
                          <td className="px-4 py-3 text-gray-700">
                            {reservation.reservation_date} {reservation.reservation_time}
                          </td>
                          <td className="px-4 py-3 text-gray-700">{reservation.number_of_people}</td>
                          <td className="px-4 py-3 capitalize text-gray-700">{reservation.status}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
