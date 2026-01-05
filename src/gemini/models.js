const config = require('../config');
function getGeminiModelConfig(modelType) {
  const modelConfig = config.GEMINI_MODELS[modelType];
  if (!modelConfig) {
    throw new Error(`Gemini model configuration not found for type: ${modelType}`);
  }
  return modelConfig;
}

module.exports = {
  getGeminiModelConfig,
};
