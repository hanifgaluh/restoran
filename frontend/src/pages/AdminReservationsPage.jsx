import { useEffect, useState } from 'react';
import ReservationTable from '../components/ReservationTable.jsx';
import { api } from '../services/api.js';

export default function AdminReservationsPage() {
  const [reservations, setReservations] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    api
      .getReservations()
      .then(setReservations)
      .catch((fetchError) => setError(fetchError.message))
      .finally(() => setIsLoading(false));
  }, []);

  async function handleStatusChange(id, status) {
    setError('');
    setMessage('');

    try {
      const updatedReservation = await api.updateReservationStatus(id, status);
      setReservations((current) => current.map((reservation) => (reservation.id === id ? updatedReservation : reservation)));
      setMessage('Status reservasi berhasil diperbarui.');
    } catch (updateError) {
      setError(updateError.message);
    }
  }

  async function handleDelete(id) {
    const confirmed = window.confirm('Hapus reservasi ini?');
    if (!confirmed) {
      return;
    }

    setError('');
    setMessage('');

    try {
      await api.deleteReservation(id);
      setReservations((current) => current.filter((reservation) => reservation.id !== id));
      setMessage('Reservasi berhasil dihapus.');
    } catch (deleteError) {
      setError(deleteError.message);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">Kelola Reservasi</p>
        <h1 className="mt-2 text-3xl font-bold text-gray-900">Data reservasi pelanggan</h1>
      </div>

      {message ? <p className="rounded-2xl bg-green-50 px-4 py-3 text-sm text-green-700">{message}</p> : null}
      {error ? <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p> : null}

      {isLoading ? (
        <p className="text-sm text-gray-600">Memuat data reservasi...</p>
      ) : (
        <ReservationTable reservations={reservations} onStatusChange={handleStatusChange} onDelete={handleDelete} />
      )}
    </div>
  );
}
