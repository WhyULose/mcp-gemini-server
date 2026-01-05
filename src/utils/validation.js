function validateNonEmptyString(value, paramName) {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new Error(`Invalid input: '${paramName}' must be a non-empty string.`);
  }
  return value;
}
function validateString(value, paramName, allowedValues) {
  if (typeof value !== 'string') {
    throw new Error(`Invalid input: '${paramName}' must be a string.`);
  }
  if (allowedValues && !allowedValues.includes(value)) {
    throw new Error(`Invalid input: '${paramName}' must be one of [${allowedValues.join(', ')}], but received '${value}'.`); 
  }
  return value;
}
function validateObject(value, paramName) {
  if (typeof value !== 'object' || value === null) {
    throw new Error(`Invalid input: '${paramName}' must be an object.`);
  }
  return value;
}

module.exports = {
  validateNonEmptyString,
  validateString,
  validateObject,
};
