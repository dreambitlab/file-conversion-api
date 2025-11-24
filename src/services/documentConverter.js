const libre = require('libreoffice-convert');
const { promisify } = require('util');
const fs = require('fs').promises;
const { exec } = require('child_process');
const execPromise = promisify(exec);
const path = require('path');

const libreConvert = promisify(libre.convert);

/**
 * Convert HEIC to PDF
 * Uses ImageMagick's convert command
 */
async function heicToPdf(inputPath, outputPath) {
    try {
        // Using ImageMagick to convert HEIC to PDF
        await execPromise(`magick convert "${inputPath}" "${outputPath}"`);
        return outputPath;
    } catch (err) {
        const error = new Error(`HEIC to PDF conversion failed: ${err.message}. Make sure ImageMagick is installed.`);
        error.name = 'ConversionError';
        throw error;
    }
}

/**
 * Convert DOCX to PDF
 * Uses LibreOffice
 */
async function docxToPdf(inputPath, outputPath) {
    try {
        const docxBuf = await fs.readFile(inputPath);

        // Convert using libreoffice-convert
        const pdfBuf = await libreConvert(docxBuf, '.pdf', undefined);

        // Write the PDF
        await fs.writeFile(outputPath, pdfBuf);

        return outputPath;
    } catch (err) {
        const error = new Error(`DOCX to PDF conversion failed: ${err.message}. Make sure LibreOffice is installed.`);
        error.name = 'ConversionError';
        throw error;
    }
}

module.exports = {
    heicToPdf,
    docxToPdf
};
