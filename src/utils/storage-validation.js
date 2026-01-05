const fs = require('fs');
const path = require('path');
const validStorageTypes = ['json', 'memory'];
function validateStorageType(storageType) {
  if (!validStorageTypes.includes(storageType)) {
    throw new Error(`Unsupported storage type: ${storageType}. Supported types: ${validStorageTypes.join(', ')}`);
  }
}
function ensureStoragePathProvided(storagePath, storageType) {
  if (storageType === 'json' && (!storagePath || storagePath.trim() === '')) {
    throw new Error(`A storage path must be provided for JSON storage`);
  }
}
function validateStoragePath(storagePath) {
  if (!fs.existsSync(storagePath)) {
    fs.mkdirSync(path.dirname(storagePath), { recursive: true });
  }
}

module.exports = {
  validateStorageType,
  ensureStoragePathProvided,
  validateStoragePath,
};
