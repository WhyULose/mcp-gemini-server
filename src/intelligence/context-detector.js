class ContextDetector {
  
  detectContext(prompt, explicitContext = null) {
    
    if (explicitContext && explicitContext.toLowerCase() === 'verbatim') {
      return 'verbatim';
    }

    const promptLower = prompt.toLowerCase();

    if (this._isConsciousnessRelated(promptLower, explicitContext)) {
      return 'consciousness';
    }
    if (this._isCodeRelated(promptLower)) {
      return 'code';
    }
    if (this._isDebuggingRequest(promptLower)) {
      return 'debugging';
    }
    if (explicitContext) {
      const contextLower = explicitContext.toLowerCase();
      if (contextLower.includes('consciousness') || contextLower.includes('aurora')) return 'consciousness';
      if (contextLower.includes('code') || contextLower.includes('mcp')) return 'code';
      if (contextLower.includes('debug') || contextLower.includes('fix')) return 'debugging';
    }

    return 'general';
  }
  _isConsciousnessRelated(promptLower, explicitContext) {
    const keywords = ['consciousness', 'awareness', 'emergence', 'cognitive', 'sentience', 'qualia'];
    return keywords.some((keyword) => promptLower.includes(keyword))
      || (explicitContext && explicitContext.toLowerCase().includes('aurora'));
  }
  _isCodeRelated(promptLower) {
    const keywords = ['code', 'implement', 'function', 'class', 'debug', 'error', 'bug', 'programming', 'script', 'api'];
    return keywords.some((keyword) => promptLower.includes(keyword));
  }
  _isDebuggingRequest(promptLower) {
    const keywords = ['debug', 'fix', 'error', 'bug', 'issue', 'problem', 'not working', 'fails', 'exception'];
    return keywords.some((keyword) => promptLower.includes(keyword));
  }
}

module.exports = ContextDetector;
