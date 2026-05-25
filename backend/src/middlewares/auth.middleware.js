const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ statusCode: 401, message: "Tizimga kiring" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    if (err.name === "TokenExpiredError") {
      return res.status(401).json({ statusCode: 401, message: "Token muddati tugagan" });
    }
    return res.status(401).json({ statusCode: 401, message: "Tizimga kiring" });
  }
};

module.exports = authMiddleware;
