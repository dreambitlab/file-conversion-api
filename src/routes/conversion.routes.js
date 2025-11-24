const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const conversionController = require('../controllers/conversion.controller');

// Audio conversions
router.post('/mp3-to-ogg', upload.single('file'), conversionController.mp3ToOgg);
router.post('/ogg-to-mp3', upload.single('file'), conversionController.oggToMp3);
router.post('/mp4-to-mp3', upload.single('file'), conversionController.mp4ToMp3);
router.post('/webm-to-gif', upload.single('file'), conversionController.webmToGif);

// Image conversions
router.post('/png-to-svg', upload.single('file'), conversionController.pngToSvg);
router.post('/png-to-webp', upload.single('file'), conversionController.pngToWebp);
router.post('/svg-to-png', upload.single('file'), conversionController.svgToPng);
router.post('/webp-to-png', upload.single('file'), conversionController.webpToPng);

// Document conversions
router.post('/heic-to-pdf', upload.single('file'), conversionController.heicToPdf);
router.post('/docx-to-pdf', upload.single('file'), conversionController.docxToPdf);

module.exports = router;
