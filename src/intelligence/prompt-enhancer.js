const { log } = require('../utils/logger');

class PromptEnhancer {
  
  constructor(preferenceStore) {
    this.preferenceStore = preferenceStore;
    
    this.defaultPreferences = {
      consciousness: {
        style: 'detailed technical',
        requirements: ['citations', 'specific sources', 'academic rigor'],
      },
      code: {
        style: 'practical examples',
        requirements: ['implementation details', 'best practices', 'working code'],
      },
      debugging: {
        style: 'root cause analysis',
        requirements: ['specific fixes', 'detailed explanation', 'prevention tips'],
      },
      general: {
        style: 'technical depth',
        requirements: ['comprehensive', 'accurate', 'well-structured'],
      },
      
      verbatim: {
        style: 'exact word-for-word transcription',
        requirements: ['all utterances', 'pauses', 'filler words', 'complete unedited transcript'],
      },
    };
  }
  enhance(prompt, contextKey, additionalParams = {}) {
    let enhancedPrompt = prompt;
    if (contextKey === 'verbatim') {
      log('Applying verbatim transcription mode', 'prompt-enhancer');
      let verbatimPrompt = prompt + '\n\nProvide an exact word-for-word transcription including all utterances, pauses, filler words (um, uh, etc.), repetitions, and incomplete sentences. Preserve emotional expressions in brackets like [laughs] or [sighs]. ';
      
      if (additionalParams.preserveSpelledAcronyms) {
        verbatimPrompt += 'Keep spelled-out letters exactly as spoken with hyphens (like U-R-L, H-T-T-P-S, not URL or HTTPS). ';
      } else {
        verbatimPrompt += 'Keep spelled-out letters as hyphenated (like U-R-L not URL). ';
      }
      
      verbatimPrompt += 'Maintain original punctuation including ellipses (...) and dashes. Do not add any artifacts or sounds at the end of the transcription. Do not summarize or clean up the text. Include everything exactly as spoken. This is a verbatim transcription so every word, sound, and pause should be captured.';
      
      return verbatimPrompt;
    }
    const learnedPreferences = this.preferenceStore.getPreferencesForContext(contextKey);
    const effectivePreferences = {
      ...this.defaultPreferences.general, 
      ...(this.defaultPreferences[contextKey] || {}), 
      ...learnedPreferences, 
    };

    log(`Applying preferences for context '${contextKey}': ${JSON.stringify(effectivePreferences)}`, 'prompt-enhancer');
    if (effectivePreferences.style) {
      enhancedPrompt += `\n\nAdopt a ${effectivePreferences.style} style.`;
    }
    if (effectivePreferences.requirements && effectivePreferences.requirements.length > 0) {
      enhancedPrompt += ` Ensure the response includes: ${effectivePreferences.requirements.join(', ')}.`;
    }

    return enhancedPrompt;
  }
}

module.exports = PromptEnhancer;
