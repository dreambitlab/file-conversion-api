const { deleteFile } = require('../utils/fileCleanup');

/**
 * Global error handler middleware
 */
function errorHandler(err, req, res, next) {
    console.error('Error:', err);

    // Clean up uploaded file if it exists
    if (req.file && req.file.path) {
        deleteFile(req.file.path).catch(console.error);
    }

    // Multer errors
    if (err.name === 'MulterError') {
        if (err.code === 'LIMIT_FILE_SIZE') {
            return res.status(413).json({
                error: 'File too large',
                message: `File size exceeds the maximum allowed size of ${req.app.get('maxFileSize') / 1048576}MB`,
                code: 'FILE_TOO_LARGE'
            });
        }

        return res.status(400).json({
            error: 'Upload error',
            message: err.message,
            code: 'UPLOAD_ERROR'
        });
    }

    // File type validation errors
    if (err.message && err.message.includes('Invalid file type')) {
        return res.status(400).json({
            error: 'Invalid file type',
            message: err.message,
            code: 'INVALID_FILE_TYPE'
        });
    }

    // Conversion errors
    if (err.name === 'ConversionError') {
        return res.status(500).json({
            error: 'Conversion failed',
            message: err.message,
            code: 'CONVERSION_ERROR'
        });
    }

    // File system errors
    if (err.code === 'ENOENT') {
        return res.status(404).json({
            error: 'File not found',
            message: 'The requested file does not exist',
            code: 'FILE_NOT_FOUND'
        });
    }

    // Default error
    res.status(500).json({
        error: 'Internal server error',
        message: process.env.NODE_ENV === 'development' ? err.message : 'An unexpected error occurred',
        code: 'INTERNAL_ERROR'
    });
}

module.exports = errorHandler;
