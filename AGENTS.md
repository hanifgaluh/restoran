# AGENTS.md

## Project Overview

Project ini adalah website company profile restoran yang dibangun dari awal menggunakan React untuk frontend dan Express JS untuk backend.

Website ini bertujuan untuk menampilkan informasi restoran secara responsif, user-friendly, dan interaktif. Sistem juga memiliki fitur reservasi sederhana, pengelolaan menu oleh admin, serta asisten virtual berbasis Gemini API untuk membantu menjawab pertanyaan pengunjung.

Project ini mengikuti ruang lingkup proposal:

* Website company profile restoran
* Frontend menggunakan React JS dan Tailwind CSS
* Backend menggunakan Express JS
* Database menggunakan PocketBase
* Integrasi chatbot menggunakan Gemini API
* Metode pengembangan mengacu pada Waterfall

## Main Goal

Bangun aplikasi website restoran yang sederhana, rapi, dan dapat berjalan end-to-end dari frontend sampai backend.

Prioritaskan fitur yang benar-benar dibutuhkan:

1. Menampilkan profil restoran
2. Menampilkan daftar menu
3. Membuat reservasi
4. Menampilkan kontak dan lokasi restoran
5. Chatbot untuk informasi restoran
6. Admin dapat login dan mengelola data menu serta reservasi

Jangan menambahkan fitur besar di luar scope tanpa alasan yang jelas.

## Tech Stack

### Frontend

* React JS
* Vite
* Tailwind CSS
* React Router DOM
* Axios atau Fetch API

### Backend

* Node.js
* Express JS
* CORS
* dotenv
* PocketBase sebagai database/backend storage
* Gemini API untuk chatbot

### Database

Gunakan PocketBase sebagai penyimpanan data utama.

Collection minimal:

* users/admin
* menus
* reservations
* restaurant_info
* chat_logs, opsional

## Project Structure

Gunakan struktur folder berikut:

```txt
restaurant-company-profile/
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── routes/
│   │   └── App.jsx
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── middlewares/
│   │   └── server.js
│   ├── package.json
│   └── .env.example
│
├── docs/
│   ├── api-contract.md
│   ├── database-schema.md
│   └── feature-scope.md
│
├── AGENTS.md
└── README.md
```

## Frontend Pages

### Public Pages

#### 1. Home Page

Route: `/`

Isi halaman:

* Hero section restoran
* Nama restoran
* Deskripsi singkat
* CTA ke halaman Menu dan Reservasi
* Preview beberapa menu unggulan
* Section singkat tentang restoran

#### 2. Menu Page

Route: `/menu`

Isi halaman:

* Daftar menu makanan dan minuman
* Kategori menu
* Nama menu
* Harga
* Deskripsi singkat
* Gambar menu
* Status tersedia atau tidak tersedia jika dibutuhkan

#### 3. Reservation Page

Route: `/reservation`

Isi halaman:

* Form reservasi
* Nama pelanggan
* Nomor WhatsApp atau kontak
* Tanggal reservasi
* Jam reservasi
* Jumlah orang
* Catatan tambahan
* Tombol submit

Validasi:

* Field wajib tidak boleh kosong
* Jumlah orang harus angka
* Tanggal tidak boleh kosong

#### 4. Contact Page

Route: `/contact`

Isi halaman:

* Alamat restoran
* Nomor telepon atau WhatsApp
* Email jika ada
* Jam operasional
* Link sosial media
* Embed Google Maps jika tersedia

### Chatbot Widget

Chatbot tidak perlu dibuat sebagai halaman terpisah.

Buat chatbot sebagai floating widget yang muncul di semua halaman public.

Fungsi chatbot:

* Menjawab pertanyaan tentang menu
* Menjawab pertanyaan tentang jam buka
* Menjawab pertanyaan tentang lokasi
* Menjawab pertanyaan tentang reservasi
* Jangan menjawab hal di luar konteks restoran secara berlebihan

### Admin Pages

#### 1. Admin Login

Route: `/admin/login`

Isi halaman:

* Form email/username
* Form password
* Tombol login

#### 2. Admin Dashboard

Route: `/admin/dashboard`

Isi halaman:

* Total menu
* Total reservasi
* Reservasi terbaru
* Ringkasan sederhana

#### 3. Manage Menu

Route: `/admin/menus`

Fitur:

* Lihat daftar menu
* Tambah menu
* Edit menu
* Hapus menu
* Upload atau input gambar menu jika memungkinkan

Field menu:

* name
* category
* price
* description
* image
* is_available

#### 4. Manage Reservation

Route: `/admin/reservations`

Fitur:

* Lihat daftar reservasi
* Lihat detail reservasi
* Ubah status reservasi

Status reservasi:

* pending
* confirmed
* cancelled

## Backend API

Gunakan prefix route `/api`.

Endpoint minimal:

### Menu

```txt
GET    /api/menus
GET    /api/menus/:id
POST   /api/menus
PUT    /api/menus/:id
DELETE /api/menus/:id
```

### Reservation

```txt
GET    /api/reservations
GET    /api/reservations/:id
POST   /api/reservations
PUT    /api/reservations/:id/status
DELETE /api/reservations/:id
```

### Restaurant Info

```txt
GET /api/restaurant-info
```

### Chatbot

```txt
POST /api/chat
```

Request body chatbot:

```json
{
  "message": "Apakah restoran buka hari ini?"
}
```

Response chatbot:

```json
{
  "reply": "Restoran buka hari ini pukul 10.00 sampai 22.00."
}
```

## Backend Rules

* Semua route Express harus dipisah berdasarkan modul.
* Controller tidak boleh terlalu penuh dengan logic.
* Logic bisnis diletakkan di service.
* Gunakan `.env` untuk menyimpan konfigurasi seperti:

  * PORT
  * POCKETBASE_URL
  * GEMINI_API_KEY
* Jangan hardcode API key.
* Gunakan error handling yang rapi.
* Response API harus konsisten.

Format response sukses:

```json
{
  "success": true,
  "message": "Data berhasil diambil",
  "data": []
}
```

Format response gagal:

```json
{
  "success": false,
  "message": "Terjadi kesalahan",
  "error": "Detail error"
}
```

## Database Collections

### menus

Field:

* id
* name
* category
* price
* description
* image
* is_available
* created
* updated

### reservations

Field:

* id
* customer_name
* phone
* reservation_date
* reservation_time
* number_of_people
* notes
* status
* created
* updated

### restaurant_info

Field:

* id
* name
* description
* address
* phone
* email
* opening_hours
* instagram
* maps_url

### chat_logs, optional

Field:

* id
* user_message
* bot_reply
* created

## UI Guidelines

Gunakan tampilan yang sederhana, modern, dan responsif.

Style yang disarankan:

* Layout bersih
* Warna hangat khas restoran
* Card untuk menu
* Button jelas
* Form mudah digunakan
* Navbar sederhana
* Footer berisi kontak singkat

Jangan membuat desain terlalu kompleks.

Gunakan Tailwind CSS utility class secara konsisten.

## Coding Rules

* Gunakan nama file dan folder yang jelas.
* Gunakan komponen reusable untuk elemen yang dipakai berulang.
* Jangan menaruh semua kode di satu file.
* Pisahkan API service frontend di folder `services`.
* Gunakan loading state saat fetch data.
* Gunakan error message jika API gagal.
* Validasi form di frontend dan backend.
* Jangan membuat fitur tambahan seperti pembayaran online jika tidak diminta.
* Jangan membuat sistem order makanan penuh karena scope utama adalah company profile dan reservasi.

## Feature Scope

Fitur yang harus dibuat:

* Public website restoran
* Menu restoran
* Reservasi
* Kontak/lokasi
* Chatbot Gemini
* Login admin
* CRUD menu
* Kelola reservasi

Fitur yang tidak dibuat dulu:

* Pembayaran online
* Cart/keranjang
* Checkout makanan
* Delivery order
* Multi role kompleks
* Laporan keuangan
* Sistem stok bahan baku
* Review/rating pelanggan
* Loyalty point

## Development Order

Kerjakan project dengan urutan berikut:

1. Setup struktur folder project
2. Setup frontend React + Vite + Tailwind
3. Setup backend Express
4. Setup PocketBase collection
5. Buat API menu
6. Buat API reservasi
7. Buat halaman Home
8. Buat halaman Menu
9. Buat halaman Reservasi
10. Buat halaman Contact
11. Buat login admin
12. Buat dashboard admin
13. Buat CRUD menu admin
14. Buat kelola reservasi admin
15. Integrasi chatbot Gemini API
16. Testing semua fitur
17. Rapikan README dan dokumentasi

## Testing Checklist

Lakukan pengujian minimal berikut:

### Public Website

* Home dapat dibuka
* Menu tampil dari API
* Reservasi berhasil dikirim
* Contact tampil
* Chatbot dapat membalas pertanyaan

### Admin

* Admin dapat login
* Admin dapat melihat dashboard
* Admin dapat menambah menu
* Admin dapat mengedit menu
* Admin dapat menghapus menu
* Admin dapat melihat reservasi
* Admin dapat mengubah status reservasi

### Responsive

* Tampilan desktop rapi
* Tampilan tablet rapi
* Tampilan mobile rapi

## Important Notes for AI Agent

* Jangan langsung membuat fitur besar tanpa melihat scope.
* Jangan mengganti stack utama.
* Jangan memakai framework lain seperti Next.js kecuali diminta.
* Jangan menghapus struktur folder tanpa alasan.
* Jangan membuat database baru selain PocketBase kecuali diminta.
* Jangan memasukkan API key ke dalam kode.
* Jangan membuat pembayaran online.
* Fokus pada versi sederhana yang selesai dan bisa didemokan.
* Setiap perubahan besar harus tetap sesuai dengan proposal penelitian.

## Development Strategy

Untuk tahap awal, gunakan JSON dummy sebagai mock database agar project cepat berjalan.
PocketBase digunakan pada tahap final setelah fitur utama stabil.
Jangan langsung mengintegrasikan PocketBase sebelum frontend dan backend dasar berjalan.