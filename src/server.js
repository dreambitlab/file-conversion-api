const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const path = require('path');
const config = require('./config/config');
const rateLimiter = require('./middleware/rateLimiter');
const errorHandler = require('./middleware/errorHandler');
const conversionRoutes = require('./routes/conversion.routes');
const healthRoutes = require('./routes/health.routes');
const { startScheduledCleanup } = require('./utils/fileCleanup');

const app = express();

// Security middleware with CSP for frontend
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
            fontSrc: ["'self'", "https://fonts.gstatic.com"],
            scriptSrc: ["'self'"],
            imgSrc: ["'self'", "data:", "blob:"]
        }
    }
}));

// CORS
app.use(cors({
    origin: config.corsOrigin,
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Store config in app for access in error handler
app.set('maxFileSize', config.maxFileSize);

// Serve static files from public directory
app.use(express.static(path.join(__dirname, '../public')));

// Rate limiting
app.use('/api/convert', rateLimiter);

// Routes
app.use('/api/health', healthRoutes);
app.use('/api/convert', conversionRoutes);

// API info endpoint
app.get('/api', (req, res) => {
    res.json({
        name: 'File Conversion API',
        version: '1.0.0',
        status: 'running',
        endpoints: {
            health: '/api/health',
            healthDependencies: '/api/health/dependencies',
            conversions: {
                'mp3-to-ogg': 'POST /api/convert/mp3-to-ogg',
                'ogg-to-mp3': 'POST /api/convert/ogg-to-mp3',
                'mp4-to-mp3': 'POST /api/convert/mp4-to-mp3',
                'png-to-svg': 'POST /api/convert/png-to-svg',
                'png-to-webp': 'POST /api/convert/png-to-webp',
                'svg-to-png': 'POST /api/convert/svg-to-png',
                'webp-to-png': 'POST /api/convert/webp-to-png',
                'webm-to-gif': 'POST /api/convert/webm-to-gif',
                'heic-to-pdf': 'POST /api/convert/heic-to-pdf',
                'docx-to-pdf': 'POST /api/convert/docx-to-pdf'
            }
        },
        usage: 'Send POST request with multipart/form-data containing "file" field'
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        error: 'Not found',
        message: 'The requested endpoint does not exist',
        code: 'NOT_FOUND'
    });
});

// Error handler (must be last)
app.use(errorHandler);

// Start server
const PORT = config.port;
const server = app.listen(PORT, () => {
    console.log(`\n🚀 File Conversion API running on port ${PORT}`);
    console.log(`📝 Environment: ${config.nodeEnv}`);
    console.log(`📦 Max file size: ${config.maxFileSize / 1048576}MB`);
    console.log(`🔒 Rate limit: ${config.rateLimit.maxRequests} requests per ${config.rateLimit.windowMs / 60000} minutes`);
    console.log(`\n🌐 Web Interface: http://localhost:${PORT}/`);
    console.log(`📍 API Info: http://localhost:${PORT}/api`);
    console.log(`💚 Health Check: http://localhost:${PORT}/api/health\n`);

    // Start scheduled file cleanup
    startScheduledCleanup();
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('\n🛑 SIGTERM received, shutting down gracefully...');
    server.close(() => {
        console.log('✅ Server closed');
        process.exit(0);
    });
});

process.on('SIGINT', () => {
    console.log('\n🛑 SIGINT received, shutting down gracefully...');
    server.close(() => {
        console.log('✅ Server closed');
        process.exit(0);
    });
});

module.exports = app;
