const path = require('path');
const { v4: uuidv4 } = require('uuid');
const { deleteFiles } = require('../utils/fileCleanup');
const { getSafeOutputFilename } = require('../utils/validators');
const audioConverter = require('../services/audioConverter');
const imageConverter = require('../services/imageConverter');
const documentConverter = require('../services/documentConverter');
const config = require('../config/config');

/**
 * Generic conversion handler
 */
async function handleConversion(req, res, conversionFunction, outputExtension) {
    let inputPath = null;
    let outputPath = null;

    try {
        // Check if file was uploaded
        if (!req.file) {
            return res.status(400).json({
                error: 'No file uploaded',
                message: 'Please upload a file to convert',
                code: 'NO_FILE'
            });
        }

        inputPath = req.file.path;

        // Generate output filename
        const outputFilename = `${uuidv4()}.${outputExtension}`;
        outputPath = path.join(config.uploadDir, outputFilename);

        // Perform conversion
        await conversionFunction(inputPath, outputPath);

        // Send the converted file
        const originalBasename = path.basename(req.file.originalname, path.extname(req.file.originalname));
        const downloadFilename = getSafeOutputFilename(req.file.originalname, outputExtension);

        res.download(outputPath, downloadFilename, async (err) => {
            // Clean up files after download
            await deleteFiles([inputPath, outputPath]);

            if (err && !res.headersSent) {
                console.error('Download error:', err);
                return res.status(500).json({
                    error: 'Download failed',
                    message: 'Failed to send converted file',
                    code: 'DOWNLOAD_ERROR'
                });
            }
        });

    } catch (error) {
        // Clean up files on error
        if (inputPath || outputPath) {
            await deleteFiles([inputPath, outputPath].filter(Boolean));
        }

        throw error;
    }
}

/**
 * MP3 to OGG conversion
 */
async function mp3ToOgg(req, res, next) {
    try {
        await handleConversion(req, res, audioConverter.mp3ToOgg, 'ogg');
    } catch (error) {
        next(error);
    }
}

/**
 * OGG to MP3 conversion
 */
async function oggToMp3(req, res, next) {
    try {
        await handleConversion(req, res, audioConverter.oggToMp3, 'mp3');
    } catch (error) {
        next(error);
    }
}

/**
 * MP4 to MP3 conversion
 */
async function mp4ToMp3(req, res, next) {
    try {
        await handleConversion(req, res, audioConverter.mp4ToMp3, 'mp3');
    } catch (error) {
        next(error);
    }
}

/**
 * WEBM to GIF conversion
 */
async function webmToGif(req, res, next) {
    try {
        await handleConversion(req, res, audioConverter.webmToGif, 'gif');
    } catch (error) {
        next(error);
    }
}

/**
 * PNG to SVG conversion
 */
async function pngToSvg(req, res, next) {
    try {
        await handleConversion(req, res, imageConverter.pngToSvg, 'svg');
    } catch (error) {
        next(error);
    }
}

/**
 * PNG to WEBP conversion
 */
async function pngToWebp(req, res, next) {
    try {
        await handleConversion(req, res, imageConverter.pngToWebp, 'webp');
    } catch (error) {
        next(error);
    }
}

/**
 * SVG to PNG conversion
 */
async function svgToPng(req, res, next) {
    try {
        await handleConversion(req, res, imageConverter.svgToPng, 'png');
    } catch (error) {
        next(error);
    }
}

/**
 * WEBP to PNG conversion
 */
async function webpToPng(req, res, next) {
    try {
        await handleConversion(req, res, imageConverter.webpToPng, 'png');
    } catch (error) {
        next(error);
    }
}

/**
 * HEIC to PDF conversion
 */
async function heicToPdf(req, res, next) {
    try {
        await handleConversion(req, res, documentConverter.heicToPdf, 'pdf');
    } catch (error) {
        next(error);
    }
}

/**
 * DOCX to PDF conversion
 */
async function docxToPdf(req, res, next) {
    try {
        await handleConversion(req, res, documentConverter.docxToPdf, 'pdf');
    } catch (error) {
        next(error);
    }
}

module.exports = {
    mp3ToOgg,
    oggToMp3,
    mp4ToMp3,
    webmToGif,
    pngToSvg,
    pngToWebp,
    svgToPng,
    webpToPng,
    heicToPdf,
    docxToPdf
};
