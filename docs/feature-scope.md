# Feature Scope

## Fitur yang Dikerjakan pada Tahap Awal

- Struktur project `frontend`, `backend`, dan `docs`
- Frontend React + Vite + Tailwind CSS
- Routing public:
  - `/`
  - `/menu`
  - `/reservation`
  - `/contact`
- Routing admin awal:
  - `/admin/login`
  - `/admin/dashboard`
  - `/admin/menus`
  - `/admin/reservations`
- Backend Express dengan CORS dan dotenv
- Endpoint dummy:
  - `GET /api/menus`
  - `GET /api/menus/:id`
  - `POST /api/reservations`
  - `GET /api/reservations`
  - `GET /api/restaurant-info`
  - `POST /api/chat`
- Data dummy JSON:
  - `backend/src/data/menus.json`
  - `backend/src/data/reservations.json`
  - `backend/src/data/restaurantInfo.json`
- Chatbot floating widget dengan response dummy
- Dokumentasi awal project dan API

## Fitur yang Belum Dikerjakan

- Integrasi PocketBase
- Login admin asli
- CRUD menu penuh dari admin
- Ubah status reservasi dari admin
- Integrasi Gemini API asli
- Upload gambar menu
- Testing otomatis

## Fitur yang Tidak Dibuat Sesuai Scope

- Pembayaran online
- Cart atau keranjang
- Checkout makanan
- Delivery order
- Multi-role kompleks
- Laporan keuangan
- Sistem stok bahan baku
- Review atau rating pelanggan
- Loyalty point
