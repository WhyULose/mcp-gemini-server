const fs = require('fs');
const path = require('path');
const { log } = require('./logger');
function ensureDirectoryExists(dirPath, moduleName = 'file-utils') {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    log(`Created directory: ${dirPath}`, moduleName);
  }
}
function readFileAsBuffer(filePath) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`File not found: ${filePath}`);
  }
  return fs.readFileSync(filePath);
}
function validateFileSize(filePath, maxSizeMB) {
  const stats = fs.statSync(filePath);
  const maxSize = maxSizeMB * 1024 * 1024; 
  if (stats.size > maxSize) {
    throw new Error(`File too large. Maximum size is ${maxSizeMB}MB, file is ${(stats.size / 1024 / 1024).toFixed(2)}MB`);
  }
}
function getMimeType(filePath, supportedMimes) {
  const extension = path.extname(filePath).toLowerCase();
  const mimeType = supportedMimes[extension];
  if (!mimeType) {
    throw new Error(`Unsupported file format: ${extension}. Supported formats: ${Object.keys(supportedMimes).map((ext) => ext.substring(1).toUpperCase()).join(', ')}`); 
  }
  return mimeType;
}

module.exports = {
  ensureDirectoryExists,
  readFileAsBuffer,
  validateFileSize,
  getMimeType,
};
