
const rateLimit = {};

const RATE_LIMIT = 60;
const WINDOW_MS = 60 * 1000; 

function rateLimiter(req, res, next) {
  const ip = req.ip;

  const currentTime = Date.now();
  if (!rateLimit[ip]) {
    rateLimit[ip] = { count: 1, startTime: currentTime };
    return next();
  }

  const elapsedTime = currentTime - rateLimit[ip].startTime;

  if (elapsedTime < WINDOW_MS) {
    if (rateLimit[ip].count >= RATE_LIMIT) {
      return res.status(429).json({ message: "Too many requests. Try again later." });
    }
    rateLimit[ip].count += 1;
  } else {
    rateLimit[ip] = { count: 1, startTime: currentTime };
  }

  next();
}

module.exports = rateLimiter;
