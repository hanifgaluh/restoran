export function notFoundHandler(req, res) {
  res.status(404).json({
    success: false,
    message: 'Endpoint tidak ditemukan',
    error: `${req.method} ${req.originalUrl}`,
  });
}

export function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  const statusCode = err.statusCode || 500;

  return res.status(statusCode).json({
    success: false,
    message: err.message || 'Terjadi kesalahan',
    error: err.details || err.name || 'InternalServerError',
  });
}
