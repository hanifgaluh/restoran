# Database Schema

Tahap awal belum memakai PocketBase. File ini mencatat rencana field agar migrasi ke PocketBase lebih mudah pada tahap berikutnya.

## menus

- `id`
- `name`
- `category`
- `price`
- `description`
- `image`
- `is_available`
- `created`
- `updated`

## reservations

- `id`
- `customer_name`
- `phone`
- `reservation_date`
- `reservation_time`
- `number_of_people`
- `notes`
- `status`
- `created`
- `updated`

## restaurant_info

- `id`
- `name`
- `description`
- `address`
- `phone`
- `email`
- `opening_hours`
- `instagram`
- `maps_url`

## chat_logs

Opsional untuk tahap integrasi chatbot.

- `id`
- `user_message`
- `bot_reply`
- `created`
