import "dotenv/config";
import jwt from "jsonwebtoken";
import rateLimit from "express-rate-limit";

import { Member } from "../models/index.models.js";
import { writeToLog } from "../utils/loggin.js";

// ================== 404 Handler ==================

export const notFoundHandler = (req, res) => {
  writeToLog(`ERROR 404 : Route ${req.originalUrl} not found`);
  return res.status(404).json({
    status: 404,
    error: "Not Found",
    message: `Route ${req.method} ${req.originalUrl} not found`,
  });
};

// ================== 500 Handler ==================

export const errorHandler = (err, req, res, next) => {
  const statusCode = err.status || err.statusCode || 500;

  // Log serveur
  writeToLog(`ERROR 500 : ${err.message}`);

  return res.status(statusCode).json({
    status: statusCode,
    error: statusCode === 500 ? "Internal Server Error" : err.name || "Error",
    message:
      process.env.NODE_ENV === "production" && statusCode === 500
        ? "An unexpected error occurred"
        : err.message || "Something went wrong",
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
};

// ================== Authenticate Check ==================

export const authenticate = async (req, res, next) => {
  if (!process.env.JWT_SECRET) {
    return res.status(500).json({ error: "JWT_SECRET missing or invalid" });
  }
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res
      .status(401)
      .json({ error: "Authorization token missing or invalid" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.member = decoded;
    // In case member's account have been deleted but tokken still active :
    if (!(await Member.findByPk(req.member.member_id))) {
      return res.status(401).json({ error: "Invalid user" });
    }
    next();
  } catch (error) {
    writeToLog(`ERROR 401 : ${error.message}`);
    return res.status(401).json({ error: "Invalid or expired token" });
  }
};

// Rate limiter : to prevent too many login/register attempts
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 min
  max: 5, // 5 tentatives max
  message: "Too many attempts, try again later",
});
