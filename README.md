# Restaurant Company Profile

Website company profile restoran sederhana menggunakan React, Vite, Tailwind CSS, dan Express JS.

Project ini memakai data dummy JSON di backend untuk menu, reservasi, dan informasi restoran. Chatbot sudah diarahkan ke Gemini API melalui backend Express.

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

Isi konfigurasi backend di `backend/.env`:

```env
PORT=5002
CLIENT_URL=http://localhost:5173
GEMINI_API_KEY=isi_api_key_gemini
GEMINI_MODEL=gemini-3.5-flash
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
- Endpoint `/api/chat` memanggil Gemini API dari backend dengan konteks restoran dan menu dari JSON.
- PocketBase belum diintegrasikan.
- API key tidak di-hardcode dan disiapkan melalui `.env`.

## Tes Chatbot

```bash
curl -X POST http://localhost:5002/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"Restoran buka jam berapa?"}'
```

## Batasan Scope

Project ini tidak membuat fitur pembayaran, cart, checkout, delivery order, atau sistem order makanan penuh.
