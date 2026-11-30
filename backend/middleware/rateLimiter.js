const rateLimit = require("express-rate-limit");
exports.chatLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 20,
  message: { message: "There are too many Requests, Try again after a while." },
});
exports.authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  message: { message: "Too many Login Attempts, Try again in 15 minutes." },
});