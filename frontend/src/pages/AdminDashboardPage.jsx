import { useEffect, useState } from 'react';
import { api } from '../services/api.js';

export default function AdminDashboardPage() {
  const [menus, setMenus] = useState([]);
  const [reservations, setReservations] = useState([]);

  useEffect(() => {
    Promise.all([api.getMenus(), api.getReservations()]).then(([menuData, reservationData]) => {
      setMenus(menuData);
      setReservations(reservationData);
    });
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <p className="font-semibold text-accent">Dashboard</p>
        <h1 className="text-3xl font-bold text-gray-900">Ringkasan restoran</h1>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total menu</p>
          <p className="text-3xl font-bold text-primary">{menus.length}</p>
        </div>
        <div className="rounded-lg border bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total reservasi</p>
          <p className="text-3xl font-bold text-primary">{reservations.length}</p>
        </div>
      </div>
      <section className="rounded-lg border bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-xl font-bold">Reservasi terbaru</h2>
        <div className="space-y-3">
          {reservations.slice(0, 5).map((reservation) => (
            <div key={reservation.id} className="flex flex-col justify-between gap-2 border-b pb-3 text-sm sm:flex-row">
              <span className="font-semibold">{reservation.customer_name}</span>
              <span>{reservation.reservation_date} {reservation.reservation_time}</span>
              <span className="capitalize text-primary">{reservation.status}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
