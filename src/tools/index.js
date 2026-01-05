const { log } = require('../utils/logger');
const { validateNonEmptyString, validateObject } = require('../utils/validation');
const IntelligenceSystem = require('../intelligence'); 
const GeminiService = require('../gemini/gemini-service'); 
const ImageGenerationTool = require('./image-generation');
const ImageEditingTool = require('./image-editing');
const AdvancedImageTool = require('./advanced-image');
const NanoBananaProTool = require('./nano-banana-pro');
const ChatTool = require('./chat');
const AudioTranscriptionTool = require('./audio-transcription');
const CodeExecutionTool = require('./code-execution');
const VideoAnalysisTool = require('./video-analysis');
const ImageAnalysisTool = require('./image-analysis');
const FileUploadTool = require('./file-upload');
const registeredTools = new Map();
const intelligenceSystem = IntelligenceSystem; 
const geminiService = new GeminiService();
function registerTool(toolInstance) {
  validateObject(toolInstance, 'toolInstance');
  validateNonEmptyString(toolInstance.name, 'toolInstance.name');

  if (registeredTools.has(toolInstance.name)) {
    log(`Tool '${toolInstance.name}' is already registered. Overwriting.`, 'tool-registry');
  }
  registeredTools.set(toolInstance.name, toolInstance);
  log(`Tool '${toolInstance.name}' registered successfully.`, 'tool-registry');
}
function getToolListMetadata() {
  return Array.from(registeredTools.values()).map((tool) => tool.getToolMetadata());
}
async function dispatchToolCall(toolName, args) {
  validateNonEmptyString(toolName, 'toolName');
  validateObject(args, 'args');

  const tool = registeredTools.get(toolName);
  if (!tool) {
    throw new Error(`Tool '${toolName}' not found.`);
  }

  log(`Dispatching call to tool '${toolName}' with args: ${JSON.stringify(args)}`, 'tool-registry');
  return tool.execute(args);
}
registerTool(new ImageGenerationTool(intelligenceSystem, geminiService));
registerTool(new ImageEditingTool(intelligenceSystem, geminiService));
registerTool(new AdvancedImageTool(intelligenceSystem, geminiService));
registerTool(new NanoBananaProTool(intelligenceSystem, geminiService));
registerTool(new ChatTool(intelligenceSystem, geminiService));
registerTool(new AudioTranscriptionTool(intelligenceSystem, geminiService));
registerTool(new CodeExecutionTool(intelligenceSystem, geminiService));
registerTool(new VideoAnalysisTool(intelligenceSystem, geminiService));
registerTool(new ImageAnalysisTool(intelligenceSystem, geminiService));
registerTool(new FileUploadTool(intelligenceSystem, geminiService));

module.exports = {
  registerTool,
  getToolListMetadata,
  dispatchToolCall,
  intelligenceSystem, 
};
