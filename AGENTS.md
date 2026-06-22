# AGENTS.md

## Project Overview

Project ini adalah website company profile restoran yang dibangun dari awal menggunakan React untuk frontend dan Express JS untuk backend.

Website bertujuan menampilkan informasi restoran secara responsif, user-friendly, dan interaktif. Sistem memiliki fitur utama berupa halaman company profile, daftar menu, form reservasi, informasi kontak/lokasi, admin sederhana, serta asisten virtual berbasis Gemini API.

Project mengikuti ruang lingkup proposal:

* Website company profile restoran
* Frontend menggunakan React JS dan Tailwind CSS
* Backend menggunakan Express JS
* Database final menggunakan PocketBase
* Integrasi chatbot menggunakan Gemini API
* Pengembangan mengacu pada metode Waterfall

## Current Development Status

Project sudah memiliki pondasi awal:

* Frontend React + Vite + Tailwind sudah dibuat.
* Backend Express sudah dibuat.
* Data sementara menggunakan dummy JSON.
* PocketBase belum digunakan pada tahap awal.
* Gemini API asli belum diintegrasikan pada tahap awal.

Untuk saat ini, jangan membuat ulang project dari nol. Lanjutkan dari struktur yang sudah ada.

## Main Goal

Bangun aplikasi website restoran yang sederhana, rapi, responsif, dan dapat berjalan end-to-end dari frontend sampai backend.

Prioritaskan fitur yang benar-benar dibutuhkan:

1. Menampilkan profil restoran.
2. Menampilkan daftar menu restoran.
3. Membuat reservasi.
4. Menampilkan kontak dan lokasi restoran.
5. Menyediakan chatbot untuk informasi restoran.
6. Admin dapat login dan mengelola menu serta reservasi.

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
* Dummy JSON sebagai mock database awal
* PocketBase sebagai database final
* Gemini API untuk chatbot final

## Local Development Config

Backend berjalan di port:

```txt
5002
```

Frontend harus menggunakan API base URL:

```txt
http://localhost:5002/api
```

Jika terdapat konfigurasi lama yang mengarah ke port `5000` atau `5001`, ubah ke `5002`.

Gunakan file `.env` untuk konfigurasi lokal.

Contoh backend `.env`:

```env
PORT=5002
```

Contoh frontend `.env` jika dibutuhkan:

```env
VITE_API_BASE_URL=http://localhost:5002/api
```

Jangan hardcode API key atau konfigurasi sensitif ke dalam kode.

## Project Structure

Gunakan dan pertahankan struktur project berikut:

```txt
restaurant-company-profile/
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   └── App.jsx
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── data/
│   │   │   ├── menus.json
│   │   │   ├── reservations.json
│   │   │   └── restaurantInfo.json
│   │   ├── middlewares/
│   │   ├── routes/
│   │   ├── services/
│   │   └── server.js
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   └── package-lock.json
│
├── docs/
│   ├── tasks/
│   │   ├── 02-public-website.md
│   │   ├── 03-admin-pages.md
│   │   ├── 04-chatbot-gemini.md
│   │   └── 05-pocketbase-integration.md
│   ├── api-contract.md
│   ├── database-schema.md
│   └── feature-scope.md
│
├── AGENTS.md
├── README.md
└── .gitignore
```

Jangan menghapus struktur folder yang sudah ada tanpa alasan jelas.

## Data Strategy

Tahap awal menggunakan dummy JSON agar project cepat berjalan dan minim konfigurasi.

Data dummy berada di:

```txt
backend/src/data/menus.json
backend/src/data/reservations.json
backend/src/data/restaurantInfo.json
```

Gunakan data dummy ini untuk:

* Menampilkan menu.
* Membuat dan melihat reservasi.
* Menampilkan informasi restoran.
* Membuat chatbot dummy.

PocketBase digunakan pada tahap final setelah frontend, backend, admin, dan alur utama stabil.

Jangan langsung mengintegrasikan PocketBase sebelum task integrasi PocketBase diminta secara eksplisit.

## Frontend Pages

### Public Pages

#### 1. Home Page

Route:

```txt
/
```

Isi halaman:

* Hero section restoran.
* Nama restoran.
* Deskripsi singkat restoran.
* CTA ke halaman Menu dan Reservasi.
* Preview beberapa menu unggulan.
* Section singkat tentang restoran.

#### 2. Menu Page

Route:

```txt
/menu
```

Isi halaman:

* Daftar menu makanan dan minuman.
* Kategori menu.
* Nama menu.
* Harga.
* Deskripsi singkat.
* Gambar menu.
* Status tersedia atau tidak tersedia.

#### 3. Reservation Page

Route:

```txt
/reservation
```

Isi halaman:

* Form reservasi.
* Nama pelanggan.
* Nomor WhatsApp atau kontak.
* Tanggal reservasi.
* Jam reservasi.
* Jumlah orang.
* Catatan tambahan.
* Tombol submit.

Validasi:

* Field wajib tidak boleh kosong.
* Jumlah orang harus angka.
* Tanggal tidak boleh kosong.

#### 4. Contact Page

Route:

```txt
/contact
```

Isi halaman:

* Alamat restoran.
* Nomor telepon atau WhatsApp.
* Email jika ada.
* Jam operasional.
* Link sosial media.
* Link Google Maps atau embed Google Maps jika tersedia.

## Chatbot Widget

Chatbot tidak perlu dibuat sebagai halaman terpisah.

Chatbot dibuat sebagai floating widget yang muncul di halaman public.

Fungsi chatbot:

* Menjawab pertanyaan tentang menu.
* Menjawab pertanyaan tentang jam buka.
* Menjawab pertanyaan tentang lokasi.
* Menjawab pertanyaan tentang reservasi.
* Jangan menjawab hal di luar konteks restoran secara berlebihan.

Tahap awal boleh menggunakan chatbot dummy.
Integrasi Gemini API asli dilakukan pada task khusus setelah UI dan backend utama stabil.

## Admin Pages

### 1. Admin Login

Route:

```txt
/admin/login
```

Isi halaman:

* Form email/username.
* Form password.
* Tombol login.

Untuk tahap awal, login dummy diperbolehkan.

### 2. Admin Dashboard

Route:

```txt
/admin/dashboard
```

Isi halaman:

* Total menu.
* Total reservasi.
* Reservasi terbaru.
* Ringkasan sederhana.

### 3. Manage Menu

Route:

```txt
/admin/menus
```

Fitur:

* Lihat daftar menu.
* Tambah menu.
* Edit menu.
* Hapus menu.
* Upload atau input gambar menu jika memungkinkan.

Field menu:

* id
* name
* category
* price
* description
* image
* is_available
* created
* updated

### 4. Manage Reservation

Route:

```txt
/admin/reservations
```

Fitur:

* Lihat daftar reservasi.
* Lihat detail reservasi.
* Ubah status reservasi.

Status reservasi:

* pending
* confirmed
* cancelled

## Backend API

Gunakan prefix route:

```txt
/api
```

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
* Gunakan `.env` untuk konfigurasi.
* Jangan hardcode API key.
* Gunakan error handling yang rapi.
* Response API harus konsisten.
* Untuk tahap dummy JSON, service boleh membaca dan menulis ke file JSON sederhana.
* Jika menulis ke JSON, pastikan format JSON tetap valid.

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

## Database Final

Database final menggunakan PocketBase.

Collection minimal saat integrasi final:

* users/admin
* menus
* reservations
* restaurant_info
* chat_logs, opsional

Jangan membuat database lain seperti MySQL kecuali diminta secara eksplisit.

## UI Guidelines

Gunakan tampilan yang sederhana, modern, bersih, dan responsif.

Style yang disarankan:

* Layout bersih.
* Warna hangat khas restoran.
* Card untuk menu.
* Button jelas.
* Form mudah digunakan.
* Navbar sederhana.
* Footer berisi kontak singkat.
* Tampilan mobile harus rapi.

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
* Jangan memakai Next.js.
* Jangan mengganti stack utama tanpa instruksi eksplisit.

## Feature Scope

Fitur yang harus dibuat:

* Public website restoran.
* Menu restoran.
* Reservasi.
* Kontak/lokasi.
* Chatbot Gemini.
* Login admin.
* CRUD menu.
* Kelola reservasi.

Fitur yang tidak dibuat dulu:

* Pembayaran online.
* Cart/keranjang.
* Checkout makanan.
* Delivery order.
* Multi role kompleks.
* Laporan keuangan.
* Sistem stok bahan baku.
* Review/rating pelanggan.
* Loyalty point.

## Development Order

Kerjakan project secara bertahap agar tidak melebar dari scope.

1. Setup struktur folder project.
2. Setup frontend React + Vite + Tailwind.
3. Setup backend Express.
4. Gunakan dummy JSON sebagai mock database awal.
5. Buat API menu dari dummy JSON.
6. Buat API reservasi dari dummy JSON.
7. Buat API restaurant info dari dummy JSON.
8. Buat halaman Home.
9. Buat halaman Menu.
10. Buat halaman Reservasi.
11. Buat halaman Contact.
12. Rapikan UI public website agar siap demo.
13. Buat login admin dummy.
14. Buat dashboard admin.
15. Buat CRUD menu admin.
16. Buat kelola reservasi admin.
17. Buat chatbot dummy widget.
18. Integrasi Gemini API asli.
19. Integrasi PocketBase sebagai database final.
20. Testing semua fitur.
21. Rapikan README dan dokumentasi.

## Task Files

Task detail per tahap disimpan di folder:

```txt
docs/tasks/
```

Gunakan task file untuk pekerjaan spesifik agar instruksi tidak terlalu panjang di chat.

Contoh:

* `docs/tasks/02-public-website.md`
* `docs/tasks/03-admin-pages.md`
* `docs/tasks/04-chatbot-gemini.md`
* `docs/tasks/05-pocketbase-integration.md`

Saat mengerjakan task, baca:

1. `AGENTS.md`
2. Task file yang relevan
3. Dokumentasi di folder `docs/`

## Testing Checklist

### Public Website

* Home dapat dibuka.
* Menu tampil dari API.
* Reservasi berhasil dikirim.
* Contact tampil.
* Chatbot dapat membalas pertanyaan.

### Admin

* Admin dapat login.
* Admin dapat melihat dashboard.
* Admin dapat menambah menu.
* Admin dapat mengedit menu.
* Admin dapat menghapus menu.
* Admin dapat melihat reservasi.
* Admin dapat mengubah status reservasi.

### Responsive

* Tampilan desktop rapi.
* Tampilan tablet rapi.
* Tampilan mobile rapi.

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
* Untuk tahap awal, gunakan dummy JSON.
* PocketBase hanya digunakan saat task integrasi final diminta.