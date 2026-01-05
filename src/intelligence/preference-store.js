const { log } = require('../utils/logger');
const PreferencesManager = require('../data/preferences-manager');

class PreferenceStore {
  constructor() {
    this.manager = new PreferencesManager();
    this.initialized = false;
  }
  async initialize() {
    if (!this.initialized) {
      await this.manager.initialize();
      this.initialized = true;
    }
  }
  async loadPreferences() {
    try {
      await this.initialize();
      log('Loaded preferences from internal storage', 'preference-store');
    } catch (error) {
      log(`Error loading preferences: ${error.message}`, 'preference-store');
    }
  }
  async savePreferences() {
    try {
      
      log('Preferences auto-saved by internal manager', 'preference-store');
    } catch (error) {
      log(`Error in save preferences: ${error.message}`, 'preference-store');
    }
  }
  getPatterns(contextKey) {
    if (!this.initialized) {
      log('Warning: Getting patterns before initialization', 'preference-store');
      return [];
    }
    return this.manager.getPatterns(contextKey);
  }
  getPreferencesForContext(contextKey) {
    if (!this.initialized) {
      log('Warning: Getting preferences for context before initialization', 'preference-store');
      return {};
    }
    const patterns = this.manager.getPatterns(contextKey);
    if (patterns.length > 0) {
      
      return { style: 'concise', requirements: ['key points'] };
    }
    return {};
  }
  async addPattern(contextKey, pattern) {
    await this.initialize();
    await this.manager.addPattern(contextKey, pattern);
    await this.savePreferences(); 
  }
  async exportPreferences(exportPath) {
    await this.initialize();
    await this.manager.exportPreferences(exportPath);
  }
  async importPreferences(importPath) {
    await this.initialize();
    await this.manager.importPreferences(importPath);
  }
  async getStats() {
    await this.initialize();
    const preferences = this.manager.getPreferences();
    const patternCount = Object.keys(preferences.patterns).reduce((total, key) => total + (preferences.patterns[key] || []).length, 0);

    return {
      contextCount: Object.keys(preferences.patterns).length,
      totalPatterns: patternCount,
      lastUpdated: preferences.lastUpdated,
      migrationInfo: preferences.migrationInfo,
    };
  }
}

module.exports = PreferenceStore;
