# API Contract

Base URL:

```txt
http://localhost:5002/api
```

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

## Health Check

### GET `/health`

Mengecek status API.

## Menu

### GET `/menus`

Mengambil semua data menu.

### GET `/menus/:id`

Mengambil detail menu berdasarkan `id`.

## Reservation

### GET `/reservations`

Mengambil semua data reservasi.

### POST `/reservations`

Membuat reservasi baru.

Request body:

```json
{
  "customer_name": "Budi",
  "phone": "081234567890",
  "reservation_date": "2026-06-25",
  "reservation_time": "19:00",
  "number_of_people": 4,
  "notes": "Meja dekat jendela"
}
```

Validasi:

- `customer_name` wajib diisi
- `phone` wajib diisi
- `reservation_date` wajib diisi
- `reservation_time` wajib diisi
- `number_of_people` wajib angka minimal 1

## Restaurant Info

### GET `/restaurant-info`

Mengambil informasi profil, kontak, jam operasional, dan lokasi restoran.

## Chatbot

### POST `/chat`

Mengirim pesan ke chatbot restoran. Frontend hanya memanggil endpoint backend ini; Gemini API dipanggil dari backend.

Request body:

```json
{
  "message": "Apakah restoran buka hari ini?"
}
```

Response sukses:

```json
{
  "success": true,
  "message": "Chatbot berhasil membalas pesan",
  "data": {
    "reply": "Restoran buka setiap hari pukul 10.00 sampai 22.00."
  }
}
```

Response gagal jika API key belum diisi:

```json
{
  "success": false,
  "message": "Gemini API key belum dikonfigurasi",
  "error": "Missing GEMINI_API_KEY"
}
```

Validasi:

- `message` wajib ada
- `message` harus string
- `message` tidak boleh kosong
- `message` maksimal 500 karakter
