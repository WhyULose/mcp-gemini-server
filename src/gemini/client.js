const { GoogleGenerativeAI } = require('@google/generative-ai');
const config = require('../config');
const { log } = require('../utils/logger');

let geminiClient = null;
function getGeminiClient() {
  if (!geminiClient) {
    geminiClient = new GoogleGenerativeAI(config.API_KEY);
    log(`Initialized Gemini API with key: ${config.API_KEY.substring(0, 8)}...`, 'gemini-client');
  }
  return geminiClient;
}

module.exports = {
  getGeminiClient,
};
