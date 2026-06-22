import { createReservation, getReservations } from '../services/reservationService.js';

export async function index(req, res, next) {
  try {
    const reservations = await getReservations();
    res.json({
      success: true,
      message: 'Data reservasi berhasil diambil',
      data: reservations,
    });
  } catch (error) {
    next(error);
  }
}

export async function store(req, res, next) {
  try {
    const reservation = await createReservation(req.body);
    res.status(201).json({
      success: true,
      message: 'Reservasi berhasil dibuat',
      data: reservation,
    });
  } catch (error) {
    next(error);
  }
}
