import {
  createReservation,
  deleteReservation,
  getReservations,
  updateReservationStatus,
} from '../services/reservationService.js';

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

export async function updateStatus(req, res, next) {
  try {
    const { status } = req.body;

    if (!status || !['pending', 'confirmed', 'cancelled'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Status reservasi tidak valid',
        error: 'Status harus pending, confirmed, atau cancelled',
      });
    }

    const reservation = await updateReservationStatus(req.params.id, status);

    if (!reservation) {
      return res.status(404).json({
        success: false,
        message: 'Reservasi tidak ditemukan',
        error: 'NotFound',
      });
    }

    return res.json({
      success: true,
      message: 'Status reservasi berhasil diperbarui',
      data: reservation,
    });
  } catch (error) {
    return next(error);
  }
}

export async function destroy(req, res, next) {
  try {
    const deleted = await deleteReservation(req.params.id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Reservasi tidak ditemukan',
        error: 'NotFound',
      });
    }

    return res.json({
      success: true,
      message: 'Reservasi berhasil dihapus',
      data: null,
    });
  } catch (error) {
    return next(error);
  }
}
