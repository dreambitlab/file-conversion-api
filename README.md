# File Conversion Backend API

> **Production-ready RESTful API for file conversion** - Convert audio, video, images, and documents with ease.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![Docker](https://img.shields.io/badge/Docker-Ready-blue.svg)](https://www.docker.com/)

## 🚀 Features

- **10 Conversion Types**: Audio (MP3, OGG, MP4), Images (PNG, WEBP, SVG), Documents (HEIC, DOCX to PDF)
- **Optimized Performance**: VBR encoding for 30-50% smaller audio files
- **Production Ready**: Rate limiting, security headers, error handling, auto-cleanup
- **Docker Support**: Complete containerization with all dependencies
- **Modern Frontend**: Beautiful web interface included
- **RESTful API**: Clean, well-documented endpoints

## 📋 Supported Conversions

### Audio / Video
- 🎵 **MP3 → OGG** - Optimized VBR encoding
- 🎶 **OGG → MP3** - Universal format conversion
- 🎬 **MP4 → MP3** - Audio extraction
- 🎞️ **WEBM → GIF** - Animated GIF creation

### Images
- 🖼️ **PNG → WEBP** - 70-85% size reduction
- 🎨 **WEBP → PNG** - Standard format conversion
- ✨ **PNG → SVG** - Bitmap to vector tracing
- 🎯 **SVG → PNG** - Vector rasterization

### Documents
- 📸 **HEIC → PDF** - iPhone photos to PDF
- 📄 **DOCX → PDF** - Word to PDF conversion

## 🏃 Quick Start

### Prerequisites

- Node.js 18+ ([Download](https://nodejs.org/))
- FFmpeg ([Download](https://ffmpeg.org/download.html))
- Optional: ImageMagick, LibreOffice (for full functionality)

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/file-conversion-backend.git
cd file-conversion-backend

# Install dependencies
npm install

# Create environment file
copy .env.example .env

# Start the server
npm start
```

Access the application at **http://localhost:3000/**

## 🐳 Docker Deployment (Recommended)

Docker includes **all dependencies** (FFmpeg, ImageMagick, LibreOffice, Inkscape):

```bash
# Build and run with Docker Compose
docker-compose up --build

# Or use the interactive script
powershell -ExecutionPolicy Bypass -File docker-setup.ps1
```

See [DOCKER_GUIDE.md](DOCKER_GUIDE.md) for detailed instructions.

## ☁️ Coolify Deployment (One-Click Production)

Deploy to production with [Coolify](https://coolify.io) in just a few clicks!

**Prerequisites:**
- Code pushed to Git repository (GitHub/GitLab)
- Coolify instance set up

**Quick Deploy:**
1. Create new Application in Coolify
2. Connect your Git repository
3. Set environment variables (see [COOLIFY_DEPLOY.md](COOLIFY_DEPLOY.md))
4. Configure persistent storage for uploads
5. Click **Deploy** 🚀

See **[COOLIFY_DEPLOY.md](COOLIFY_DEPLOY.md)** for complete step-by-step instructions.

**Features:**
- ✅ Automatic builds on Git push
- ✅ Built-in SSL certificates
- ✅ Health monitoring
- ✅ Auto-restarts
- ✅ Easy scaling


## 📡 API Usage

### Basic Example

```bash
# Convert MP3 to OGG
curl -X POST \
  -F "file=@audio.mp3" \
  http://localhost:3000/api/convert/mp3-to-ogg \
  -o output.ogg
```

### JavaScript (Fetch API)

```javascript
const formData = new FormData();
formData.append('file', fileInput.files[0]);

const response = await fetch('http://localhost:3000/api/convert/png-to-webp', {
  method: 'POST',
  body: formData
});

const blob = await response.blob();
// Download or use the converted file
```

## 🎯 API Endpoints

All endpoints accept `POST` requests with `multipart/form-data`:

| Endpoint | Input | Output | Description |
|----------|-------|--------|-------------|
| `/api/convert/mp3-to-ogg` | MP3 | OGG | Convert MP3 to OGG |
| `/api/convert/ogg-to-mp3` | OGG | MP3 | Convert OGG to MP3 |
| `/api/convert/mp4-to-mp3` | MP4 | MP3 | Extract audio from MP4 |
| `/api/convert/png-to-webp` | PNG | WEBP | Compress PNG to WEBP |
| `/api/convert/webp-to-png` | WEBP | PNG | Convert WEBP to PNG |
| `/api/convert/png-to-svg` | PNG | SVG | Trace bitmap to vector |
| `/api/convert/svg-to-png` | SVG | PNG | Rasterize vector to bitmap |
| `/api/convert/webm-to-gif` | WEBM | GIF | Create animated GIF |
| `/api/convert/heic-to-pdf` | HEIC | PDF | Convert HEIC to PDF |
| `/api/convert/docx-to-pdf` | DOCX | PDF | Convert Word to PDF |

### Health Checks

- `GET /api/health` - Server status
- `GET /api/health/dependencies` - System dependencies status

## ⚙️ Configuration

Configure via environment variables (`.env` file):

```env
PORT=3000                        # Server port
NODE_ENV=development             # Environment (development/production)
MAX_FILE_SIZE=52428800          # Max file size (50MB)
RATE_LIMIT_MAX_REQUESTS=20      # Max requests per window
RATE_LIMIT_WINDOW_MS=900000     # Rate limit window (15 minutes)
CORS_ORIGIN=*                   # Allowed CORS origins
FILE_CLEANUP_INTERVAL_MS=3600000 # Cleanup interval (1 hour)
```

## 🔒 Security Features

- ✅ **Rate Limiting** - Prevents abuse (20 requests/15 min)
- ✅ **File Validation** - MIME type and size checks
- ✅ **Auto Cleanup** - Temporary files deleted after 1 hour
- ✅ **Helmet.js** - Security headers enabled
- ✅ **CORS** - Configurable cross-origin access
- ✅ **Input Sanitization** - Path traversal prevention

## 🎨 Frontend Interface

Modern, responsive web interface included in `public/`:

- **Homepage** with tool grid organized by category
- **Individual converter pages** for each tool
- **Drag & drop** file upload
- **Progress indicators** and error handling
- **Fully responsive** design

See [public/FRONTEND_README.md](public/FRONTEND_README.md) for frontend documentation.

## 📁 Project Structure

```
file-conversion-backend/
├── src/
│   ├── server.js              # Main server
│   ├── config/                # Configuration
│   ├── middleware/            # Upload, rate limiting, errors
│   ├── services/              # Conversion logic
│   ├── controllers/           # Request handlers
│   ├── routes/                # API routes
│   └── utils/                 # Validators, cleanup
├── public/                    # Frontend interface
│   ├── index.html            # Homepage
│   ├── converter.html        # Converter page
│   ├── css/                  # Styles
│   └── js/                   # Client-side logic
├── Dockerfile                # Docker configuration
├── docker-compose.yml        # Docker Compose setup
├── package.json              # Dependencies
└── README.md                 # This file
```

## 🛠️ Development

```bash
# Install dependencies
npm install

# Run in development mode (with nodemon)
npm run dev

# Run tests (if configured)
npm test

# Lint code
npm run lint
```

## 🚢 Production Deployment

### Environment Setup

1. Set `NODE_ENV=production`
2. Configure `CORS_ORIGIN` to your domain
3. Adjust rate limits as needed
4. Set appropriate `MAX_FILE_SIZE`

### Using Docker (Recommended)

```bash
docker-compose up -d
```

### Using Node.js

```bash
npm start
```

### With Process Manager (PM2)

```bash
npm install -g pm2
pm2 start src/server.js --name file-converter
pm2 save
```

### Reverse Proxy (Nginx)

```nginx
location /api {
    proxy_pass http://localhost:3000/api;
    client_max_body_size 50M;
}
```

## 📊 Performance

- **Audio Conversion**: Optimized VBR encoding (50% smaller files)
- **Image Conversion**: PNG to WEBP achieves 70-85% compression
- **Processing Speed**: Depends on file size and system resources
- **Concurrent Requests**: Handled via Express.js async/await

## 🐛 Troubleshooting

### Common Issues

**Port already in use:**
```bash
# Change PORT in .env file
PORT=3001
```

**FFmpeg not found:**
```bash
# Install FFmpeg
# Windows: choco install ffmpeg
# Linux: sudo apt install ffmpeg
# macOS: brew install ffmpeg
```

**Conversion fails:**
- Check file type matches endpoint
- Verify file size under 50MB
- Check dependency status: `GET /api/health/dependencies`

## 📝 License

MIT License - see [LICENSE](LICENSE) file for details

## 🤝 Contributing

Contributions welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing`)
5. Open a Pull Request

## 📧 Support

- **Issues**: [GitHub Issues](https://github.com/yourusername/file-conversion-backend/issues)
- **Documentation**: [Wiki](https://github.com/yourusername/file-conversion-backend/wiki)

## 🙏 Acknowledgments

- **FFmpeg** - Audio/video processing
- **Sharp** - Image processing
- **Potrace** - Bitmap tracing
- **LibreOffice** - Document conversion
- **Express.js** - Web framework

## 📈 Roadmap

- [ ] Add more conversion types
- [ ] Implement batch conversion
- [ ] Add conversion queue system
- [ ] Support for larger files (streaming)
- [ ] Add conversion progress tracking
- [ ] Implement user authentication
- [ ] Add API key management

---

**Made with ❤️ for easy file conversion**
