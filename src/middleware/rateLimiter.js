const rateLimit = require('express-rate-limit');
const config = require('../config/config');

const limiter = rateLimit({
    windowMs: config.rateLimit.windowMs,
    max: config.rateLimit.maxRequests,
    message: {
        error: 'Too many requests from this IP, please try again later.',
        retryAfter: config.rateLimit.windowMs / 1000
    },
    standardHeaders: true,
    legacyHeaders: false,
    // Skip successful requests that are less than 1MB
    skip: (req, res) => {
        return res.statusCode < 400 && req.file && req.file.size < 1048576;
    }
});

module.exports = limiter;
