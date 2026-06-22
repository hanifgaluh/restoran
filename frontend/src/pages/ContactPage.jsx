import { useEffect, useState } from 'react';
import { api } from '../services/api.js';

export default function ContactPage() {
  const [info, setInfo] = useState(null);

  useEffect(() => {
    api.getRestaurantInfo().then(setInfo);
  }, []);

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8">
        <p className="font-semibold text-accent">Kontak</p>
        <h1 className="text-3xl font-bold text-gray-900">Lokasi dan informasi restoran</h1>
      </div>

      {!info ? (
        <p className="text-gray-600">Memuat informasi restoran...</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-4 rounded-lg border border-orange-100 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-bold text-primary">{info.name}</h2>
            <p className="text-gray-600">{info.description}</p>
            <div className="space-y-2 text-sm text-gray-700">
              <p><span className="font-semibold">Alamat:</span> {info.address}</p>
              <p><span className="font-semibold">Telepon:</span> {info.phone}</p>
              <p><span className="font-semibold">Email:</span> {info.email}</p>
              <p><span className="font-semibold">Jam operasional:</span> {info.opening_hours}</p>
              <p><span className="font-semibold">Instagram:</span> {info.instagram}</p>
            </div>
          </div>
          <iframe
            title="Lokasi Rasa Nusantara"
            src={info.maps_url}
            className="h-80 w-full rounded-lg border-0 shadow-sm"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      )}
    </section>
  );
}
