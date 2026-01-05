const { getGeminiClient } = require('./client');
const { getGeminiModelConfig } = require('./models');
const { formatTextPrompt, formatImagePrompt } = require('./request-handler');
const { extractTextContent, extractImageData } = require('./response-parser');
const { log } = require('../utils/logger');

class GeminiService {
  constructor() {
    this.genAI = getGeminiClient();
  }
  async generateText(modelType, prompt) {
    try {
      const modelConfig = getGeminiModelConfig(modelType);
      
      const modelOptions = { model: modelConfig.model };
      if (modelConfig.tools) {
        modelOptions.tools = modelConfig.tools;
      }
      const model = this.genAI.getGenerativeModel(modelOptions);
      const content = formatTextPrompt(prompt);
      const request = { contents: [{ parts: content }] };
      if (modelConfig.generationConfig) {
        request.generationConfig = modelConfig.generationConfig;
      }

      const result = await model.generateContent(request);
      log(`Text generation response received from Gemini API for model type: ${modelType}`, 'gemini-service');
      return extractTextContent(result.response?.candidates?.[0]);
    } catch (error) {
      log(`Error generating text with Gemini API for model type ${modelType}: ${error.message}`, 'gemini-service');
      throw new Error(`Gemini text generation failed: ${error.message}`);
    }
  }
  async generateImage(modelType, prompt) {
    try {
      const modelConfig = getGeminiModelConfig(modelType);
      
      const model = this.genAI.getGenerativeModel({ model: modelConfig.model });
      const content = formatTextPrompt(prompt); 
      const result = await model.generateContent({
        contents: [{ parts: content }],
        generationConfig: modelConfig.generationConfig,
      });
      log(`Image generation response received from Gemini API for model type: ${modelType}`, 'gemini-service');
      return extractImageData(result.response?.candidates?.[0]);
    } catch (error) {
      log(`Error generating image with Gemini API for model type ${modelType}: ${error.message}`, 'gemini-service');
      throw new Error(`Gemini image generation failed: ${error.message}`);
    }
  }
  async analyzeImage(modelType, prompt, imageBase64, mimeType) {
    try {
      const modelConfig = getGeminiModelConfig(modelType);
      
      const model = this.genAI.getGenerativeModel({ model: modelConfig.model });
      const content = formatImagePrompt(prompt, mimeType, imageBase64);
      const request = { contents: content };
      if (modelConfig.generationConfig) {
        request.generationConfig = modelConfig.generationConfig;
      }

      const result = await model.generateContent(request);
      log(`Image analysis response received from Gemini API for model type: ${modelType}`, 'gemini-service');
      if (modelType === 'IMAGE_EDITING') {
        return extractImageData(result.response?.candidates?.[0]);
      }
      return extractTextContent(result.response?.candidates?.[0]);
    } catch (error) {
      log(`Error analyzing image with Gemini API for model type ${modelType}: ${error.message}`, 'gemini-service');
      throw new Error(`Gemini image analysis failed: ${error.message}`);
    }
  }
  async transcribeAudio(modelType, audioBase64, mimeType, prompt = null) {
    try {
      const modelConfig = getGeminiModelConfig(modelType);
      const model = this.genAI.getGenerativeModel({ model: modelConfig.model });
      const parts = [];
      if (prompt) {
        parts.push({ text: prompt });
      }
      parts.push({
        inlineData: {
          data: audioBase64,
          mimeType,
        },
      });
      
      const content = [{ parts }];
      const request = { contents: content };
      if (modelConfig.generationConfig) {
        request.generationConfig = modelConfig.generationConfig;
      }

      const result = await model.generateContent(request);
      log(`Audio transcription response received from Gemini API for model type: ${modelType}`, 'gemini-service');
      return extractTextContent(result.response?.candidates?.[0]);
    } catch (error) {
      log(`Error transcribing audio with Gemini API for model type ${modelType}: ${error.message}`, 'gemini-service');
      throw new Error(`Gemini audio transcription failed: ${error.message}`);
    }
  }
  async analyzeVideo(modelType, prompt, videoBase64, mimeType) {
    try {
      const modelConfig = getGeminiModelConfig(modelType);
      const model = this.genAI.getGenerativeModel({ model: modelConfig.model });
      const content = [{
        parts: [
          { text: prompt },
          {
            inlineData: {
              data: videoBase64,
              mimeType,
            },
          },
        ],
      }];

      const result = await model.generateContent({ contents: content });
      log(`Video analysis response received from Gemini API for model type: ${modelType}`, 'gemini-service');
      return extractTextContent(result.response?.candidates?.[0]);
    } catch (error) {
      log(`Error analyzing video with Gemini API for model type ${modelType}: ${error.message}`, 'gemini-service');
      throw new Error(`Gemini video analysis failed: ${error.message}`);
    }
  }
  async analyzeVideoFromUri(modelType, prompt, fileUri, mimeType) {
    try {
      const modelConfig = getGeminiModelConfig(modelType);
      const model = this.genAI.getGenerativeModel({ model: modelConfig.model });
      const content = [{
        parts: [
          { text: prompt },
          {
            file_data: {
              mime_type: mimeType,
              file_uri: fileUri
            }
          },
        ],
      }];

      const result = await model.generateContent({ contents: content });
      log(`Video analysis (from URI) response received from Gemini API for model type: ${modelType}`, 'gemini-service');
      return extractTextContent(result.response?.candidates?.[0]);
    } catch (error) {
      log(`Error analyzing video from URI with Gemini API for model type ${modelType}: ${error.message}`, 'gemini-service');
      throw new Error(`Gemini video analysis from URI failed: ${error.message}`);
    }
  }
  async analyzeImageFromUri(modelType, prompt, fileUri, mimeType) {
    try {
      const modelConfig = getGeminiModelConfig(modelType);
      const model = this.genAI.getGenerativeModel({ model: modelConfig.model });
      const content = [{
        parts: [
          { text: prompt },
          {
            file_data: {
              mime_type: mimeType,
              file_uri: fileUri
            }
          },
        ],
      }];

      const request = { contents: content };
      if (modelConfig.generationConfig) {
        request.generationConfig = modelConfig.generationConfig;
      }

      const result = await model.generateContent(request);
      log(`Image analysis (from URI) response received from Gemini API for model type: ${modelType}`, 'gemini-service');
      
      if (modelType === 'IMAGE_EDITING') {
        return extractImageData(result.response?.candidates?.[0]);
      }
      return extractTextContent(result.response?.candidates?.[0]);
    } catch (error) {
      log(`Error analyzing image from URI with Gemini API for model type ${modelType}: ${error.message}`, 'gemini-service');
      throw new Error(`Gemini image analysis from URI failed: ${error.message}`);
    }
  }
  async transcribeAudioFromUri(modelType, fileUri, mimeType, prompt = null) {
    try {
      const modelConfig = getGeminiModelConfig(modelType);
      const model = this.genAI.getGenerativeModel({ model: modelConfig.model });
      
      const parts = [];
      if (prompt) {
        parts.push({ text: prompt });
      }
      parts.push({
        file_data: {
          mime_type: mimeType,
          file_uri: fileUri
        }
      });
      
      const content = [{ parts }];

      const request = { contents: content };
      if (modelConfig.generationConfig) {
        request.generationConfig = modelConfig.generationConfig;
      }

      const result = await model.generateContent(request);
      log(`Audio transcription (from URI) response received from Gemini API for model type: ${modelType}`, 'gemini-service');
      return extractTextContent(result.response?.candidates?.[0]);
    } catch (error) {
      log(`Error transcribing audio from URI with Gemini API for model type ${modelType}: ${error.message}`, 'gemini-service');
      throw new Error(`Gemini audio transcription from URI failed: ${error.message}`);
    }
  }
}

module.exports = GeminiService;
