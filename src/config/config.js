require('dotenv').config();

const config = {
  // Server settings
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  
  // File upload settings
  maxFileSize: parseInt(process.env.MAX_FILE_SIZE) || 52428800, // 50MB default
  uploadDir: process.env.UPLOAD_DIR || './uploads',
  
  // Rate limiting
  rateLimit: {
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15 minutes
    maxRequests: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 20
  },
  
  // CORS
  corsOrigin: process.env.CORS_ORIGIN || '*',
  
  // File cleanup
  fileCleanup: {
    interval: parseInt(process.env.FILE_CLEANUP_INTERVAL_MS) || 60 * 60 * 1000, // 1 hour
    maxAge: parseInt(process.env.FILE_MAX_AGE_MS) || 60 * 60 * 1000 // 1 hour
  },
  
  // Allowed MIME types for each conversion
  mimeTypes: {
    mp3: ['audio/mpeg', 'audio/mp3'],
    ogg: ['audio/ogg', 'application/ogg'],
    mp4: ['video/mp4'],
    webm: ['video/webm'],
    png: ['image/png'],
    svg: ['image/svg+xml'],
    webp: ['image/webp'],
    heic: ['image/heic', 'image/heif'],
    docx: ['application/vnd.openxmlformats-officedocument.wordprocessingml.document']
  }
};

// Validate required configuration
if (!config.port) {
  throw new Error('PORT is required in environment configuration');
}

module.exports = config;
