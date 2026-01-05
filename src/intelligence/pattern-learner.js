const { log } = require('../utils/logger');

class PatternLearner {
  constructor(preferenceStore) {
    this.preferenceStore = preferenceStore;
  }
  async learnFromInteraction(originalPrompt, enhancedPrompt, result, contextKey, toolName = null) {
    log(`Learning from interaction: context=${contextKey}, tool=${toolName || 'N/A'}`, 'pattern-learner');

    const pattern = {
      original: originalPrompt,
      enhanced: enhancedPrompt,
      context: contextKey,
      tool: toolName, 
      timestamp: new Date().toISOString(),
      success: true, 
    };

    this.preferenceStore.addPattern(contextKey, pattern);
    
    log(`Stored interaction pattern for context: ${contextKey}`, 'pattern-learner');
  }
}

module.exports = PatternLearner;
