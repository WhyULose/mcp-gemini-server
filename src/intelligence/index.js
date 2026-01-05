const { log } = require('../utils/logger');
const ContextDetector = require('./context-detector');
const PromptEnhancer = require('./prompt-enhancer');
const PatternLearner = require('./pattern-learner');
const PreferenceStore = require('./preference-store');

class IntelligenceSystem {
  constructor() {
    if (IntelligenceSystem.instance) {
      
      return IntelligenceSystem.instance;
    }

    this.preferenceStore = new PreferenceStore();
    this.contextDetector = new ContextDetector();
    this.promptEnhancer = new PromptEnhancer(this.preferenceStore); 
    this.patternLearner = new PatternLearner(this.preferenceStore);
    this.initialized = false;

    IntelligenceSystem.instance = this;
  }
  async initialize() {
    if (this.initialized) {
      log('Intelligence System already initialized.', 'intelligence-system');
      return;
    }
    try {
      await this.preferenceStore.loadPreferences();
      this.initialized = true;
      log('Intelligence System initialized.', 'intelligence-system');
    } catch (error) {
      log(`Failed to initialize Intelligence System: ${error.message}`, 'intelligence-system');
      this.initialized = false;
    }
  }
  async enhancePrompt(originalPrompt, explicitContext = null) {
    if (!this.initialized) {
      log('Intelligence System not initialized. Skipping prompt enhancement.', 'intelligence-system');
      return originalPrompt;
    }

    log(
      `Enhancing prompt: "${originalPrompt}" with explicit context: ${explicitContext || 'none'}`,
      'intelligence-system',
    );

    const contextKey = this.contextDetector.detectContext(originalPrompt, explicitContext);
    const enhancedPrompt = this.promptEnhancer.enhance(originalPrompt, contextKey);

    log(
      `Enhanced prompt from: "${originalPrompt}" to: "${enhancedPrompt}" (Context: ${contextKey})`,
      'intelligence-system',
    );
    return enhancedPrompt;
  }
  async learnFromInteraction(originalPrompt, enhancedPrompt, result, explicitContext = null, toolName = null) {
    if (!this.initialized) {
      log('Intelligence System not initialized. Skipping learning.', 'intelligence-system');
      return;
    }

    const contextKey = this.contextDetector.detectContext(originalPrompt, explicitContext);
    await this.patternLearner.learnFromInteraction(originalPrompt, enhancedPrompt, result, contextKey, toolName);
  }
}
const intelligenceSystemInstance = new IntelligenceSystem();
module.exports = intelligenceSystemInstance;
