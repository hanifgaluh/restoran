export default function Footer() {
  return (
    <footer className="border-t border-orange-100 bg-white">
      <div className="mx-auto grid max-w-6xl gap-4 px-4 py-8 text-sm text-gray-600 md:grid-cols-3">
        <div>
          <p className="font-semibold text-primary">Rasa Nusantara</p>
          <p>Company profile restoran dengan reservasi sederhana.</p>
        </div>
        <div>
          <p className="font-semibold text-gray-900">Jam Buka</p>
          <p>Senin - Minggu, 10.00 - 22.00</p>
        </div>
        <div>
          <p className="font-semibold text-gray-900">Kontak</p>
          <p>Jl. Kuliner No. 8, Yogyakarta</p>
          <p>WhatsApp: 0812-3456-7890</p>
        </div>
      </div>
    </footer>
  );
}
