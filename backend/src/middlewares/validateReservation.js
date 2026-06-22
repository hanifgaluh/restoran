export function validateReservation(req, res, next) {
  const { customer_name, phone, reservation_date, reservation_time, number_of_people } = req.body;

  if (!customer_name || !phone || !reservation_date || !reservation_time || !number_of_people) {
    return res.status(400).json({
      success: false,
      message: 'Field reservasi wajib tidak boleh kosong',
      error: 'customer_name, phone, reservation_date, reservation_time, dan number_of_people wajib diisi',
    });
  }

  if (Number.isNaN(Number(number_of_people)) || Number(number_of_people) < 1) {
    return res.status(400).json({
      success: false,
      message: 'Jumlah orang tidak valid',
      error: 'number_of_people harus berupa angka minimal 1',
    });
  }

  return next();
}
