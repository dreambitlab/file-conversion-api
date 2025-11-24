const ffmpeg = require('fluent-ffmpeg');
const path = require('path');

/**
 * Convert MP3 to OGG
 * Uses variable bitrate (quality 3) for smaller file size
 * Quality 3 ≈ 112-128kbps, excellent quality with smaller files
 */
function mp3ToOgg(inputPath, outputPath) {
    return new Promise((resolve, reject) => {
        ffmpeg(inputPath)
            .audioCodec('libvorbis')
            .audioQuality(3) // Quality scale 0-10, 3 gives smaller files
            .format('ogg')
            .on('end', () => resolve(outputPath))
            .on('error', (err) => {
                const error = new Error(`MP3 to OGG conversion failed: ${err.message}`);
                error.name = 'ConversionError';
                reject(error);
            })
            .save(outputPath);
    });
}

/**
 * Convert OGG to MP3
 * Uses VBR quality 2 (equivalent to ~190kbps average)
 */
function oggToMp3(inputPath, outputPath) {
    return new Promise((resolve, reject) => {
        ffmpeg(inputPath)
            .audioCodec('libmp3lame')
            .audioQuality(2) // VBR quality: 0=best, 9=worst, 2=~190kbps
            .format('mp3')
            .on('end', () => resolve(outputPath))
            .on('error', (err) => {
                const error = new Error(`OGG to MP3 conversion failed: ${err.message}`);
                error.name = 'ConversionError';
                reject(error);
            })
            .save(outputPath);
    });
}

/**
 * Convert MP4 to MP3 (extract audio)
 * Uses VBR quality 2 for optimal file size
 */
function mp4ToMp3(inputPath, outputPath) {
    return new Promise((resolve, reject) => {
        ffmpeg(inputPath)
            .audioCodec('libmp3lame')
            .audioQuality(2) // VBR quality
            .format('mp3')
            .noVideo()
            .on('end', () => resolve(outputPath))
            .on('error', (err) => {
                const error = new Error(`MP4 to MP3 conversion failed: ${err.message}`);
                error.name = 'ConversionError';
                reject(error);
            })
            .save(outputPath);
    });
}

/**
 * Convert WEBM to GIF
 */
function webmToGif(inputPath, outputPath) {
    return new Promise((resolve, reject) => {
        ffmpeg(inputPath)
            .fps(15)
            .size('480x?')
            .format('gif')
            .on('end', () => resolve(outputPath))
            .on('error', (err) => {
                const error = new Error(`WEBM to GIF conversion failed: ${err.message}`);
                error.name = 'ConversionError';
                reject(error);
            })
            .save(outputPath);
    });
}

module.exports = {
    mp3ToOgg,
    oggToMp3,
    mp4ToMp3,
    webmToGif
};
