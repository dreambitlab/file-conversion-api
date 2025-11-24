const multer = require('multer');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const config = require('../config/config');
const fs = require('fs');

// Ensure upload directory exists
if (!fs.existsSync(config.uploadDir)) {
    fs.mkdirSync(config.uploadDir, { recursive: true });
}

// Configure storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, config.uploadDir);
    },
    filename: (req, file, cb) => {
        const uniqueId = uuidv4();
        const ext = path.extname(file.originalname);
        cb(null, `${uniqueId}${ext}`);
    }
});

// File filter function
const fileFilter = (req, file, cb) => {
    // Extract expected format from route
    const conversionType = req.path.split('/').pop(); // e.g., "mp3-to-ogg"

    // Map conversion types to allowed MIME types
    const mimeTypeMap = {
        'mp3-to-ogg': config.mimeTypes.mp3,
        'ogg-to-mp3': config.mimeTypes.ogg,
        'mp4-to-mp3': config.mimeTypes.mp4,
        'png-to-svg': config.mimeTypes.png,
        'png-to-webp': config.mimeTypes.png,
        'svg-to-png': config.mimeTypes.svg,
        'webp-to-png': config.mimeTypes.webp,
        'webm-to-gif': config.mimeTypes.webm,
        'heic-to-pdf': config.mimeTypes.heic,
        'docx-to-pdf': config.mimeTypes.docx
    };

    const allowedTypes = mimeTypeMap[conversionType];

    if (!allowedTypes) {
        return cb(new Error('Invalid conversion type'), false);
    }

    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error(`Invalid file type. Expected: ${allowedTypes.join(', ')}`), false);
    }
};

// Configure multer
const upload = multer({
    storage: storage,
    limits: {
        fileSize: config.maxFileSize
    },
    fileFilter: fileFilter
});

module.exports = upload;
