const path = require('path');
const os = require('os');

const config = {
  
  API_KEY: process.env.GEMINI_API_KEY || '',
  GEMINI_API_KEY_FALLBACKS: process.env.GEMINI_API_KEY_FALLBACKS 
    ? process.env.GEMINI_API_KEY_FALLBACKS.split(',').map(k => k.trim())
    : [],
  OPENROUTER_API_KEY: process.env.OPENROUTER_API_KEY || '',
  OPENROUTER_BASE_URL: 'https://openrouter.ai/api/v1',
  USE_OPENROUTER_FOR_ADVANCED_IMAGE: process.env.USE_OPENROUTER_FOR_ADVANCED_IMAGE !== 'false',
  OUTPUT_DIR: process.env.OUTPUT_DIR || path.join(os.homedir(), 'Claude', 'gemini-images'),
  DEBUG: process.env.DEBUG === 'true',
  DEBUG_ADVANCED_IMAGE: process.env.DEBUG_ADVANCED_IMAGE === 'true',
  DATA_DIR: path.join(__dirname, '..', 'data'),
  TOOL_INTELLIGENCE_NAME: 'gemini-chat',
  MAX_IMAGE_SIZE_MB: 20,
  MAX_AUDIO_SIZE_MB: 20,
  MAX_VIDEO_SIZE_MB: 100,
  SUPPORTED_IMAGE_MIMES: {
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.webp': 'image/webp',
    '.heic': 'image/heic',
    '.heif': 'image/heif',
    '.bmp': 'image/bmp',
    '.gif': 'image/gif',
  },
  SUPPORTED_AUDIO_MIMES: {
    '.mp3': 'audio/mpeg',
    '.wav': 'audio/wav',
    '.flac': 'audio/flac',
    '.aac': 'audio/aac',
    '.ogg': 'audio/ogg',
    '.webm': 'audio/webm',
    '.m4a': 'audio/mp4',
  },
  SUPPORTED_VIDEO_MIMES: {
    '.mp4': 'video/mp4',
    '.mov': 'video/quicktime',
    '.avi': 'video/x-msvideo',
    '.webm': 'video/webm',
    '.mkv': 'video/x-matroska',
    '.flv': 'video/x-flv',
    '.wmv': 'video/x-ms-wmv',
    '.m4v': 'video/mp4',
  },
  GEMINI_MODELS: {
    IMAGE_GENERATION: {
      model: 'gemini-3-pro-preview',
      generationConfig: {
        responseModalities: ['TEXT', 'IMAGE'],
      },
    },
    IMAGE_EDITING: {
      model: 'gemini-3-pro-preview',
      generationConfig: {
        responseModalities: ['TEXT', 'IMAGE'],
        temperature: 0.3, 
      },
    },
    CHAT: {
      model: 'gemini-3-pro-preview',
      generationConfig: {
        temperature: 0.7, 
        maxOutputTokens: 8192, 
      },
    },
    AUDIO_TRANSCRIPTION: {
      model: 'gemini-3-flash-preview', 
      generationConfig: {
        temperature: 0.1, 
        maxOutputTokens: 4096,
      },
    },
    CODE_EXECUTION: {
      model: 'gemini-3-pro-preview',
      generationConfig: {
        temperature: 0.1, 
        maxOutputTokens: 8192,
      },
      tools: [{
        codeExecution: {}, 
      }],
    },
    VIDEO_ANALYSIS: {
      model: 'gemini-3-pro-preview',
      generationConfig: {
        temperature: 0.2, 
        maxOutputTokens: 8192,
      },
    },
    IMAGE_ANALYSIS: {
      model: 'gemini-3-pro-preview',
      generationConfig: {
        temperature: 0.2, 
        maxOutputTokens: 4096,
      },
    },
    ADVANCED_IMAGE_GENERATION: {
      model: 'gemini-3-pro-preview',
      generationConfig: {
        responseModalities: ['TEXT', 'IMAGE'],
        temperature: 0.4, 
        maxOutputTokens: 4096,
      },
    },
  },
  OPENROUTER_MODELS: {
    
    ADVANCED_IMAGE_GENERATION: {
      model: 'google/gemini-2.5-flash-image',
      generationConfig: {
        temperature: 0.4,
        max_tokens: 2048,
      },
      
      modalities: ['image', 'text'],
      supports_image_generation: true,
    },
    
    NANO_BANANA_PRO: {
      model: 'google/gemini-3-pro-image-preview',
      generationConfig: {
        temperature: 0.4,
        max_tokens: 4096,
      },
      
      modalities: ['image', 'text'],
      supports_image_generation: true,
      
      max_reference_images: 14,
      supported_resolutions: ['1k', '2k', '4k'],
      supported_aspect_ratios: ['1:1', '2:3', '3:2', '3:4', '4:3', '4:5', '5:4', '9:16', '16:9', '21:9'],
    },
  },
};
Object.defineProperty(config, 'TOOL_PREFERENCES_FILE', {
  get() {
    const { log } = require('./utils/logger');
    log('Warning: TOOL_PREFERENCES_FILE is deprecated. Use internal PreferencesManager instead.', 'config');
    return path.join(config.DATA_DIR, 'tool-preferences.json');
  },
});

module.exports = config;
