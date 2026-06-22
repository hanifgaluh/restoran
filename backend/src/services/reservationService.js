import { readJson, writeJson } from './fileService.js';

export async function getReservations() {
  return readJson('reservations.json');
}

function getNextReservationId(reservations) {
  const highestNumber = reservations.reduce((highest, reservation) => {
    const match = typeof reservation.id === 'string' ? reservation.id.match(/^reservation-(\d+)$/) : null;

    if (!match) {
      return highest;
    }

    return Math.max(highest, Number(match[1]));
  }, 0);

  return `reservation-${String(highestNumber + 1).padStart(3, '0')}`;
}

export async function createReservation(payload) {
  const reservations = await getReservations();
  const now = new Date().toISOString();
  const reservation = {
    id: getNextReservationId(reservations),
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

export async function updateReservationStatus(id, status) {
  const reservations = await getReservations();
  const reservationIndex = reservations.findIndex((item) => item.id === id);

  if (reservationIndex === -1) {
    return null;
  }

  const now = new Date().toISOString();
  const updatedReservation = {
    ...reservations[reservationIndex],
    status,
    updated: now,
  };

  reservations[reservationIndex] = updatedReservation;
  await writeJson('reservations.json', reservations);

  return updatedReservation;
}

export async function deleteReservation(id) {
  const reservations = await getReservations();
  const filteredReservations = reservations.filter((reservation) => reservation.id !== id);

  if (filteredReservations.length === reservations.length) {
    return null;
  }

  await writeJson('reservations.json', filteredReservations);
  return true;
}
