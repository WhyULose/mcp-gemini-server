function formatTextPrompt(prompt) {
  return [{ text: prompt }];
}
function formatImagePrompt(prompt, mimeType, base64Data) {
  return [{
    parts: [
      { text: prompt },
      {
        inlineData: {
          mimeType,
          data: base64Data,
        },
      },
    ],
  }];
}
function formatAudioPrompt(_prompt, mimeType, base64Data) {
  return [{
    parts: [
      {
        inlineData: {
          mimeType,
          data: base64Data,
        },
      },
    ],
  }];
}
function formatVideoPrompt(prompt, mimeType, base64Data) {
  return [{
    parts: [
      { text: prompt },
      {
        inlineData: {
          mimeType,
          data: base64Data,
        },
      },
    ],
  }];
}

module.exports = {
  formatTextPrompt,
  formatImagePrompt,
  formatAudioPrompt,
  formatVideoPrompt,
};
