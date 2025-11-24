const path = require('path');
const config = require('../config/config');

/**
 * Validate MIME type against allowed types for a specific format
 */
function validateMimeType(mimetype, format) {
    const allowedTypes = config.mimeTypes[format];
    if (!allowedTypes) {
        return false;
    }
    return allowedTypes.includes(mimetype);
}

/**
 * Validate file extension
 */
function validateFileExtension(filename, expectedExtension) {
    const ext = path.extname(filename).toLowerCase().replace('.', '');
    return ext === expectedExtension.toLowerCase();
}

/**
 * Sanitize filename to prevent path traversal attacks
 */
function sanitizeFilename(filename) {
    // Remove path separators and null bytes
    return filename.replace(/[\/\\]/g, '').replace(/\0/g, '');
}

/**
 * Get safe output filename
 */
function getSafeOutputFilename(originalName, outputExtension) {
    const basename = path.basename(originalName, path.extname(originalName));
    const sanitized = sanitizeFilename(basename);
    return `${sanitized}.${outputExtension}`;
}

/**
 * Validate file size
 */
function validateFileSize(size) {
    return size <= config.maxFileSize;
}

module.exports = {
    validateMimeType,
    validateFileExtension,
    sanitizeFilename,
    getSafeOutputFilename,
    validateFileSize
};
