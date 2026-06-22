import { readJson, writeJson } from './fileService.js';

export async function getReservations() {
  return readJson('reservations.json');
}

export async function createReservation(payload) {
  const reservations = await getReservations();
  const now = new Date().toISOString();
  const reservation = {
    id: `reservation-${Date.now()}`,
    customer_name: payload.customer_name,
    phone: payload.phone,
    reservation_date: payload.reservation_date,
    reservation_time: payload.reservation_time,
    number_of_people: Number(payload.number_of_people),
    notes: payload.notes || '',
    status: 'pending',
    created: now,
    updated: now,
  };

  reservations.push(reservation);
  await writeJson('reservations.json', reservations);

  return reservation;
}
