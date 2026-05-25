const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Server xatosi";
  res.status(statusCode).json({ statusCode, message });
};

module.exports = errorHandler;
