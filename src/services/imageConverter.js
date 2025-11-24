const sharp = require('sharp');
const potrace = require('potrace');
const { promisify } = require('util');
const fs = require('fs').promises;
const { exec } = require('child_process');
const execPromise = promisify(exec);

/**
 * Convert PNG to WEBP
 */
async function pngToWebp(inputPath, outputPath) {
    try {
        await sharp(inputPath)
            .webp({ quality: 90 })
            .toFile(outputPath);
        return outputPath;
    } catch (err) {
        const error = new Error(`PNG to WEBP conversion failed: ${err.message}`);
        error.name = 'ConversionError';
        throw error;
    }
}

/**
 * Convert WEBP to PNG
 */
async function webpToPng(inputPath, outputPath) {
    try {
        await sharp(inputPath)
            .png({ quality: 100 })
            .toFile(outputPath);
        return outputPath;
    } catch (err) {
        const error = new Error(`WEBP to PNG conversion failed: ${err.message}`);
        error.name = 'ConversionError';
        throw error;
    }
}

/**
 * Convert PNG to SVG (trace bitmap)
 */
function pngToSvg(inputPath, outputPath) {
    return new Promise((resolve, reject) => {
        potrace.trace(inputPath, {
            threshold: 128,
            optTolerance: 0.2,
            turdSize: 100
        }, (err, svg) => {
            if (err) {
                const error = new Error(`PNG to SVG conversion failed: ${err.message}`);
                error.name = 'ConversionError';
                return reject(error);
            }

            fs.writeFile(outputPath, svg)
                .then(() => resolve(outputPath))
                .catch((writeErr) => {
                    const error = new Error(`Failed to save SVG: ${writeErr.message}`);
                    error.name = 'ConversionError';
                    reject(error);
                });
        });
    });
}

/**
 * Convert SVG to PNG (rasterize)
 * This uses Inkscape if available, otherwise falls back to sharp
 */
async function svgToPng(inputPath, outputPath) {
    try {
        // Try using Inkscape first (better quality)
        try {
            await execPromise(`inkscape "${inputPath}" --export-type=png --export-filename="${outputPath}" --export-width=1024`);
            return outputPath;
        } catch (inkscapeErr) {
            // Fallback to sharp
            console.log('Inkscape not available, using sharp for SVG to PNG conversion');
            await sharp(inputPath)
                .png()
                .resize({ width: 1024 })
                .toFile(outputPath);
            return outputPath;
        }
    } catch (err) {
        const error = new Error(`SVG to PNG conversion failed: ${err.message}`);
        error.name = 'ConversionError';
        throw error;
    }
}

module.exports = {
    pngToWebp,
    webpToPng,
    pngToSvg,
    svgToPng
};
