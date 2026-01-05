const DEBUG = process.env.DEBUG === 'true';
function log(message, moduleName = 'gemini') {
  if (DEBUG) {
    console.error(`[${moduleName}] ${message}`);
  }
}

module.exports = {
  log,
};
