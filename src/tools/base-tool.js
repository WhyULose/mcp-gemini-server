class BaseTool {
  
  constructor(name, description, inputSchema, intelligenceSystem, geminiService) {
    if (new.target === BaseTool) {
      throw new TypeError('Cannot construct BaseTool instances directly.');
    }

    if (!name || typeof name !== 'string') {
      throw new Error("Tool must have a valid 'name'.");
    }
    if (!description || typeof description !== 'string') {
      throw new Error("Tool must have a valid 'description'.");
    }
    if (!inputSchema || typeof inputSchema !== 'object') {
      throw new Error("Tool must have a valid 'inputSchema'.");
    }
    if (!intelligenceSystem) {
      throw new Error("Tool must be provided with an 'intelligenceSystem' instance.");
    }
    if (!geminiService) {
      throw new Error("Tool must be provided with a 'geminiService' instance.");
    }

    this.name = name;
    this.description = description;
    this.inputSchema = inputSchema;
    this.intelligenceSystem = intelligenceSystem;
    this.geminiService = geminiService;
  }
  async execute(_args) { 
    throw new Error(`Method 'execute(args)' must be implemented by ${this.constructor.name}.`);
  }
  getToolMetadata() {
    return {
      name: this.name,
      description: this.description,
      inputSchema: this.inputSchema,
    };
  }
}

module.exports = BaseTool;
