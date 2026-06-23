# Task 04 - Chatbot Gemini Integration

## Context

Project sudah memiliki:

* Frontend React + Vite + Tailwind CSS
* Backend Express JS
* Dummy JSON sebagai mock database awal
* Public website
* Admin pages sederhana
* Endpoint chatbot dummy `POST /api/chat`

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

Integrasikan chatbot dengan Gemini API asli melalui backend Express.

Frontend tidak boleh langsung memanggil Gemini API. Frontend hanya boleh memanggil endpoint backend:

```txt
POST /api/chat
```

Backend bertugas:

1. Menerima pesan dari frontend.
2. Membaca data restoran dan menu dari dummy JSON.
3. Membuat prompt/context untuk Gemini.
4. Mengirim request ke Gemini API.
5. Mengembalikan jawaban chatbot ke frontend.

## Environment Variables

Tambahkan ke `backend/.env.example`:

```env
PORT=5002
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-3.5-flash
```

Pastikan `backend/.env` tidak masuk Git.

Jika `GEMINI_API_KEY` belum ada atau kosong, backend tidak boleh crash. Endpoint `/api/chat` harus mengembalikan pesan error yang rapi.

Contoh response jika API key belum tersedia:

```json
{
  "success": false,
  "message": "Gemini API key belum dikonfigurasi",
  "error": "Missing GEMINI_API_KEY"
}
```

## Backend Requirements

### 1. Install Gemini SDK

Gunakan Google GenAI SDK untuk JavaScript:

```bash
npm install @google/genai
```

Jika package sudah ada, jangan install ulang secara agresif.

### 2. File Structure

Buat atau rapikan struktur backend untuk chatbot:

```txt
backend/src/
├── controllers/
│   └── chatController.js
├── routes/
│   └── chatRoutes.js
├── services/
│   └── geminiService.js
└── data/
    ├── menus.json
    ├── reservations.json
    └── restaurantInfo.json
```

Jika file sudah ada, update file tersebut tanpa merusak struktur yang lama.

### 3. Endpoint Chatbot

Gunakan endpoint:

```txt
POST /api/chat
```

Request body:

```json
{
  "message": "Restoran buka jam berapa?"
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

Response gagal:

```json
{
  "success": false,
  "message": "Gagal memproses pesan chatbot",
  "error": "Detail error"
}
```

### 4. Validation

Tambahkan validasi backend:

* `message` wajib ada.
* `message` harus string.
* `message` tidak boleh kosong.
* Batasi panjang pesan, misalnya maksimal 500 karakter.

Jika validasi gagal, kembalikan response error yang rapi.

Contoh:

```json
{
  "success": false,
  "message": "Pesan tidak boleh kosong",
  "error": "Invalid message"
}
```

### 5. Gemini Context

Gemini harus diberi konteks dari data restoran dan menu.

Ambil data dari:

* `backend/src/data/restaurantInfo.json`
* `backend/src/data/menus.json`

Context minimal:

* Nama restoran
* Deskripsi restoran
* Alamat
* Nomor telepon
* Email
* Jam operasional
* Instagram
* Maps URL
* Daftar menu
* Harga menu
* Status ketersediaan menu

Chatbot hanya boleh menjawab berdasarkan konteks restoran.

Jika user bertanya di luar konteks restoran, jawab secara sopan bahwa chatbot hanya membantu informasi restoran.

Contoh:

* User: "Siapa presiden Amerika?"
* Bot: "Maaf, saya hanya dapat membantu informasi terkait restoran, seperti menu, reservasi, jam buka, dan lokasi."

### 6. Prompt Rules

Buat prompt Gemini dengan aturan berikut:

* Jawab dalam Bahasa Indonesia.
* Jawab singkat, jelas, dan ramah.
* Jangan mengarang informasi yang tidak ada di data restoran.
* Jika informasi tidak tersedia, katakan bahwa informasi tersebut belum tersedia.
* Jangan menjawab pertanyaan di luar konteks restoran.
* Bantu user untuk:

  * Melihat menu.
  * Menanyakan harga menu.
  * Menanyakan jam buka.
  * Menanyakan lokasi.
  * Menanyakan kontak restoran.
  * Menanyakan cara reservasi.

### 7. Error Handling

Tangani error berikut:

* API key kosong.
* Gemini API error.
* Request timeout.
* Data JSON gagal dibaca.
* Response Gemini kosong.

Jika Gemini gagal, kembalikan fallback response yang rapi.

Contoh:

```json
{
  "success": false,
  "message": "Chatbot sedang tidak tersedia. Silakan coba lagi nanti.",
  "error": "Gemini API error"
}
```

## Frontend Requirements

### 1. Chatbot Widget

Rapikan chatbot widget yang sudah ada.

Fitur:

* Floating button di halaman public.
* Bisa dibuka dan ditutup.
* Input pesan.
* Tombol kirim.
* Tekan Enter untuk kirim pesan.
* Menampilkan riwayat percakapan selama halaman aktif.
* Menampilkan loading saat menunggu balasan.
* Menampilkan error message jika backend gagal.
* Auto scroll ke pesan terbaru jika memungkinkan.

### 2. Chatbot UI

Tampilan chatbot harus:

* Sederhana.
* Responsif.
* Tidak mengganggu tampilan halaman.
* Cocok untuk desktop dan mobile.
* Menggunakan gaya visual yang konsisten dengan tema restoran.

### 3. API Call

Frontend harus memanggil:

```txt
POST http://localhost:5002/api/chat
```

Gunakan API service frontend jika sudah tersedia.

Jangan menaruh `GEMINI_API_KEY` di frontend.

## Optional Chat Logs

Jika mudah, tambahkan penyimpanan log chat ke file JSON:

```txt
backend/src/data/chatLogs.json
```

Field:

* id
* user_message
* bot_reply
* created

Jika implementasi log membuat task terlalu besar, lewati dulu. Prioritas utama adalah chatbot Gemini berjalan.

## Testing Checklist

### Backend

Tes endpoint:

```bash
curl -X POST http://localhost:5002/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"Restoran buka jam berapa?"}'
```

Expected:

* Response `success: true`
* Ada `data.reply`

Tes pertanyaan menu:

```bash
curl -X POST http://localhost:5002/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"Menu apa saja yang tersedia?"}'
```

Tes pertanyaan di luar konteks:

```bash
curl -X POST http://localhost:5002/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"Jelaskan teori relativitas"}'
```

Expected:

* Bot menolak secara sopan dan mengarahkan ke informasi restoran.

Tes validasi kosong:

```bash
curl -X POST http://localhost:5002/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":""}'
```

Expected:

* Response error validasi.

### Frontend

Tes:

* Chatbot widget muncul di halaman public.
* Chatbot bisa dibuka dan ditutup.
* User bisa mengirim pesan.
* Bot membalas dari Gemini API.
* Loading state muncul.
* Error state muncul jika backend mati.
* Tampilan mobile tetap rapi.

## Rules

* Jangan buat ulang project dari 0.
* Jangan ubah stack utama.
* Jangan integrasi PocketBase dulu.
* Jangan buat fitur pembayaran.
* Jangan buat cart.
* Jangan buat checkout.
* Jangan buat delivery order.
* Jangan buat sistem order makanan.
* Jangan buat laporan keuangan.
* Jangan taruh Gemini API key di frontend.
* Jangan hardcode API key di kode.
* Jangan menghapus fitur public/admin yang sudah ada.
* Jangan mengubah port backend dari 5002 kecuali diminta.

## Expected Output

Setelah selesai, jelaskan:

1. File apa saja yang dibuat atau diubah.
2. Package apa yang ditambahkan.
3. Environment variable apa yang perlu diisi.
4. Cara menjalankan backend.
5. Cara menjalankan frontend.
6. Cara mengetes endpoint `/api/chat`.
7. Cara mengetes chatbot widget di frontend.
8. Hasil build atau lint jika tersedia.
