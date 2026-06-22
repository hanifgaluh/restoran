import { useEffect, useState } from 'react';
import { api } from '../services/api.js';

export default function AdminReservationsPage() {
  const [reservations, setReservations] = useState([]);

  useEffect(() => {
    api.getReservations().then(setReservations);
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <p className="font-semibold text-accent">Kelola Reservasi</p>
        <h1 className="text-3xl font-bold text-gray-900">Data reservasi pelanggan</h1>
      </div>
      <section className="overflow-hidden rounded-lg border bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-orange-50 text-gray-700">
              <tr>
                <th className="px-4 py-3">Nama</th>
                <th className="px-4 py-3">Kontak</th>
                <th className="px-4 py-3">Tanggal</th>
                <th className="px-4 py-3">Orang</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {reservations.map((reservation) => (
                <tr key={reservation.id} className="border-t">
                  <td className="px-4 py-3 font-semibold">{reservation.customer_name}</td>
                  <td className="px-4 py-3">{reservation.phone}</td>
                  <td className="px-4 py-3">{reservation.reservation_date} {reservation.reservation_time}</td>
                  <td className="px-4 py-3">{reservation.number_of_people}</td>
                  <td className="px-4 py-3 capitalize text-primary">{reservation.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
