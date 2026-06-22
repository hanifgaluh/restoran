# Task 03 - Admin Pages

## Context

Project awal sudah dibuat dan public website sudah memiliki halaman dasar.

Frontend menggunakan:

* React
* Vite
* Tailwind CSS
* React Router DOM

Backend menggunakan:

* Express JS
* Dummy JSON sebagai mock database awal

Backend berjalan di port:

```txt
5002
```

Frontend harus menggunakan API base URL:

```txt
http://localhost:5002/api
```

Data dummy backend berada di:

```txt
backend/src/data/menus.json
backend/src/data/reservations.json
backend/src/data/restaurantInfo.json
```

Jangan buat ulang project dari awal. Lanjutkan dari struktur yang sudah ada.

## Goal

Buat halaman admin sederhana agar admin bisa login, melihat dashboard, mengelola menu, dan mengelola reservasi.

Untuk tahap ini, gunakan login dummy terlebih dahulu. Jangan integrasi PocketBase auth dulu.

## Admin Routes

Gunakan route berikut:

```txt
/admin/login
/admin/dashboard
/admin/menus
/admin/reservations
```

## 1. Admin Login `/admin/login`

Buat halaman login admin sederhana.

Field:

* username atau email
* password

Gunakan credential dummy:

```txt
username: admin
password: admin123
```

Rules:

* Jika login berhasil, simpan status login ke `localStorage`.
* Redirect ke `/admin/dashboard`.
* Jika login gagal, tampilkan pesan error.
* Jika admin sudah login dan membuka `/admin/login`, arahkan ke `/admin/dashboard`.

## 2. Admin Route Protection

Buat proteksi route admin sederhana.

Rules:

* Jika belum login, user tidak boleh mengakses:

  * `/admin/dashboard`
  * `/admin/menus`
  * `/admin/reservations`
* Jika belum login, redirect ke `/admin/login`.
* Tambahkan tombol logout di layout admin.
* Saat logout, hapus status login dari `localStorage` dan redirect ke `/admin/login`.

## 3. Admin Dashboard `/admin/dashboard`

Tampilkan ringkasan sederhana:

* Total menu dari endpoint `GET /api/menus`
* Total reservasi dari endpoint `GET /api/reservations`
* Total menu tersedia
* Total reservasi pending jika datanya tersedia
* Daftar beberapa reservasi terbaru

Tampilan harus rapi, sederhana, dan responsif.

## 4. Manage Menu `/admin/menus`

Buat halaman kelola menu.

Fitur:

* Tampilkan daftar menu dari `GET /api/menus`
* Tambah menu baru
* Edit menu
* Hapus menu

Field menu:

* `name`
* `category`
* `price`
* `description`
* `image`
* `is_available`

Jika endpoint POST, PUT, DELETE menu belum tersedia di backend, tambahkan endpoint berikut:

```txt
POST   /api/menus
PUT    /api/menus/:id
DELETE /api/menus/:id
```

Untuk tahap dummy JSON:

* Data boleh disimpan ke file `backend/src/data/menus.json`.
* Pastikan format JSON tetap valid.
* Generate id sederhana seperti `menu-005`, `menu-006`, atau gunakan timestamp-based id.
* Set field `created` dan `updated`.

## 5. Manage Reservations `/admin/reservations`

Buat halaman kelola reservasi.

Fitur:

* Tampilkan daftar reservasi dari `GET /api/reservations`
* Tampilkan detail ringkas reservasi
* Ubah status reservasi menjadi:

  * `pending`
  * `confirmed`
  * `cancelled`
* Hapus reservasi jika endpoint tersedia atau mudah ditambahkan

Jika endpoint update status belum tersedia, tambahkan:

```txt
PUT /api/reservations/:id/status
```

Request body:

```json
{
  "status": "confirmed"
}
```

Untuk tahap dummy JSON:

* Update data ke file `backend/src/data/reservations.json`.
* Pastikan format JSON tetap valid.
* Set field `updated`.

## UI Requirements

Gunakan tampilan:

* Bersih
* Sederhana
* Responsif
* Cocok untuk dashboard admin akademik
* Tidak terlalu kompleks

Komponen yang boleh dibuat atau dirapikan:

* AdminLayout
* AdminSidebar
* AdminNavbar
* ProtectedRoute
* StatCard
* MenuForm
* ReservationTable

## Rules

* Jangan integrasi PocketBase dulu.
* Jangan integrasi Gemini API asli dulu.
* Jangan buat fitur pembayaran.
* Jangan buat cart.
* Jangan buat checkout.
* Jangan buat delivery order.
* Jangan buat laporan keuangan.
* Jangan buat multi role kompleks.
* Jangan ubah stack utama.
* Jangan buat ulang project dari 0.
* Jangan hapus halaman public yang sudah ada.
* Jangan hardcode API key.

## Expected Output

Setelah selesai, jelaskan:

1. File apa saja yang dibuat atau diubah.
2. Endpoint backend apa saja yang ditambah atau diubah.
3. Cara menjalankan backend.
4. Cara menjalankan frontend.
5. Cara login admin.
6. Cara mengetes CRUD menu.
7. Cara mengetes kelola reservasi.
8. Hasil build atau lint jika tersedia.