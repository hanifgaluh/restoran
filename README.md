# Restaurant Company Profile

Website company profile restoran sederhana menggunakan React, Vite, Tailwind CSS, dan Express JS.

Tahap awal project ini memakai data dummy JSON di backend agar fitur utama bisa berjalan cepat tanpa konfigurasi PocketBase atau Gemini API asli.

## Struktur Project

```txt
.
├── frontend/
├── backend/
├── docs/
├── AGENTS.md
└── README.md
```

## Prasyarat

- Node.js 20 atau lebih baru
- npm

## Menjalankan Backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Backend berjalan di:

```txt
http://localhost:5002
```

Endpoint API memakai prefix:

```txt
http://localhost:5002/api
```

## Menjalankan Frontend

Buka terminal baru:

```bash
cd frontend
npm install
npm run dev
```

Frontend berjalan di:

```txt
http://localhost:5173
```

Jika backend memakai URL berbeda, buat file `frontend/.env`:

```txt
VITE_API_BASE_URL=http://localhost:5002/api
```

## Route Frontend

- `/`
- `/menu`
- `/reservation`
- `/contact`
- `/admin/login`
- `/admin/dashboard`
- `/admin/menus`
- `/admin/reservations`

## Catatan Tahap Awal

- Data menu dan reservasi masih memakai file JSON di `backend/src/data`.
- Endpoint `/api/chat` masih menggunakan response dummy berbasis keyword.
- PocketBase dan Gemini API belum diintegrasikan.
- API key tidak di-hardcode dan disiapkan melalui `.env`.

## Batasan Scope

Project ini tidak membuat fitur pembayaran, cart, checkout, delivery order, atau sistem order makanan penuh.
