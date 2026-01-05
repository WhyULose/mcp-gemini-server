function extractTextContent(candidate) {
  let responseText = '';
  if (candidate.content?.parts) {
    
    for (const part of candidate.content.parts) {
      if (part.text) {
        responseText += part.text;
      }
    }
  }
  return responseText.trim();
}
function extractImageData(candidate) {
  if (candidate.content?.parts) {
    for (const part of candidate.content.parts) {
      if (part.inlineData?.mimeType?.startsWith('image/')) {
        return part.inlineData.data;
      }
    }
  }
  return null;
}
function extractCodeExecutionResults(candidate) {
  const results = [];
  if (candidate.content?.parts) {
    for (const part of candidate.content.parts) {
      if (part.functionCall) {
        results.push(part.functionCall);
      }
      if (part.functionResponse) {
        results.push(part.functionResponse);
      }
    }
  }
  return results;
}

module.exports = {
  extractTextContent,
  extractImageData,
  extractCodeExecutionResults,
};
