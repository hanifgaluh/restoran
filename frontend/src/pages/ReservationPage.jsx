import { useState } from 'react';
import { api } from '../services/api.js';

const initialForm = {
  customer_name: '',
  phone: '',
  reservation_date: '',
  reservation_time: '',
  number_of_people: '',
  notes: '',
};

export default function ReservationPage() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus({ type: '', message: '' });

    if (!form.customer_name || !form.phone || !form.reservation_date || !form.reservation_time || !form.number_of_people) {
      setStatus({ type: 'error', message: 'Mohon lengkapi semua field wajib.' });
      return;
    }

    if (Number(form.number_of_people) < 1) {
      setStatus({ type: 'error', message: 'Jumlah orang harus minimal 1.' });
      return;
    }

    setIsSubmitting(true);
    try {
      await api.createReservation({
        ...form,
        number_of_people: Number(form.number_of_people),
      });
      setForm(initialForm);
      setStatus({ type: 'success', message: 'Reservasi berhasil dikirim. Tim kami akan menghubungi Anda.' });
    } catch (error) {
      setStatus({ type: 'error', message: error.message });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-10">
      <div className="mb-8">
        <p className="font-semibold text-accent">Reservasi</p>
        <h1 className="text-3xl font-bold text-gray-900">Pesan meja restoran</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5 rounded-lg border border-orange-100 bg-white p-6 shadow-sm">
        <div className="grid gap-5 md:grid-cols-2">
          <label className="space-y-2">
            <span className="text-sm font-semibold">Nama pelanggan</span>
            <input name="customer_name" value={form.customer_name} onChange={updateField} className="w-full rounded-md border border-gray-300 px-3 py-2" />
          </label>
          <label className="space-y-2">
            <span className="text-sm font-semibold">Nomor WhatsApp</span>
            <input name="phone" value={form.phone} onChange={updateField} className="w-full rounded-md border border-gray-300 px-3 py-2" />
          </label>
          <label className="space-y-2">
            <span className="text-sm font-semibold">Tanggal</span>
            <input type="date" name="reservation_date" value={form.reservation_date} onChange={updateField} className="w-full rounded-md border border-gray-300 px-3 py-2" />
          </label>
          <label className="space-y-2">
            <span className="text-sm font-semibold">Jam</span>
            <input type="time" name="reservation_time" value={form.reservation_time} onChange={updateField} className="w-full rounded-md border border-gray-300 px-3 py-2" />
          </label>
        </div>
        <label className="block space-y-2">
          <span className="text-sm font-semibold">Jumlah orang</span>
          <input type="number" min="1" name="number_of_people" value={form.number_of_people} onChange={updateField} className="w-full rounded-md border border-gray-300 px-3 py-2" />
        </label>
        <label className="block space-y-2">
          <span className="text-sm font-semibold">Catatan tambahan</span>
          <textarea name="notes" rows="4" value={form.notes} onChange={updateField} className="w-full rounded-md border border-gray-300 px-3 py-2" />
        </label>
        {status.message && (
          <p className={`rounded-md p-3 text-sm ${status.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
            {status.message}
          </p>
        )}
        <button disabled={isSubmitting} className="rounded-md bg-primary px-5 py-3 font-semibold text-white hover:bg-orange-800 disabled:opacity-60">
          {isSubmitting ? 'Mengirim...' : 'Submit Reservasi'}
        </button>
      </form>
    </section>
  );
}
