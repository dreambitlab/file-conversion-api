const fs = require('fs').promises;
const path = require('path');
const config = require('../config/config');

/**
 * Delete a single file safely
 */
async function deleteFile(filePath) {
    try {
        await fs.unlink(filePath);
        console.log(`Deleted file: ${filePath}`);
    } catch (error) {
        if (error.code !== 'ENOENT') {
            console.error(`Error deleting file ${filePath}:`, error.message);
        }
    }
}

/**
 * Delete multiple files safely
 */
async function deleteFiles(filePaths) {
    const deletePromises = filePaths.map(filePath => deleteFile(filePath));
    await Promise.allSettled(deletePromises);
}

/**
 * Clean up old files in upload directory
 */
async function cleanupOldFiles() {
    try {
        const uploadDir = config.uploadDir;
        const files = await fs.readdir(uploadDir);
        const now = Date.now();

        for (const file of files) {
            const filePath = path.join(uploadDir, file);

            try {
                const stats = await fs.stat(filePath);
                const age = now - stats.mtimeMs;

                if (age > config.fileCleanup.maxAge) {
                    await deleteFile(filePath);
                }
            } catch (error) {
                console.error(`Error checking file ${filePath}:`, error.message);
            }
        }
    } catch (error) {
        console.error('Error during cleanup:', error.message);
    }
}

/**
 * Start scheduled cleanup
 */
function startScheduledCleanup() {
    setInterval(() => {
        console.log('Running scheduled file cleanup...');
        cleanupOldFiles();
    }, config.fileCleanup.interval);

    console.log(`Scheduled file cleanup every ${config.fileCleanup.interval / 1000 / 60} minutes`);
}

module.exports = {
    deleteFile,
    deleteFiles,
    cleanupOldFiles,
    startScheduledCleanup
};
