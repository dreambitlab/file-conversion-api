const express = require('express');
const router = express.Router();
const { exec } = require('child_process');
const { promisify } = require('util');
const execPromise = promisify(exec);

/**
 * Basic health check
 */
router.get('/', (req, res) => {
    res.json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

/**
 * Check system dependencies
 */
router.get('/dependencies', async (req, res) => {
    const dependencies = {
        ffmpeg: false,
        inkscape: false,
        imagemagick: false,
        libreoffice: false
    };

    // Check FFmpeg
    try {
        await execPromise('ffmpeg -version');
        dependencies.ffmpeg = true;
    } catch (err) {
        dependencies.ffmpeg = false;
    }

    // Check Inkscape
    try {
        await execPromise('inkscape --version');
        dependencies.inkscape = true;
    } catch (err) {
        dependencies.inkscape = false;
    }

    // Check ImageMagick
    try {
        await execPromise('magick -version');
        dependencies.imagemagick = true;
    } catch (err) {
        // Try 'convert' command (older ImageMagick)
        try {
            await execPromise('convert -version');
            dependencies.imagemagick = true;
        } catch (err2) {
            dependencies.imagemagick = false;
        }
    }

    // Check LibreOffice
    try {
        await execPromise('libreoffice --version');
        dependencies.libreoffice = true;
    } catch (err) {
        // Try soffice command
        try {
            await execPromise('soffice --version');
            dependencies.libreoffice = true;
        } catch (err2) {
            dependencies.libreoffice = false;
        }
    }

    const allInstalled = Object.values(dependencies).every(v => v === true);

    res.json({
        status: allInstalled ? 'ok' : 'warning',
        dependencies,
        message: allInstalled
            ? 'All dependencies are installed'
            : 'Some dependencies are missing. Install them for full functionality.'
    });
});

module.exports = router;
