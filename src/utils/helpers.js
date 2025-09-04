/**
 * Helper Utilities
 * A collection of common, reusable utility functions used across the application.
 */

/**
 * Formats a date object or string into a readable format.
 * @param {Date|string} date - The date to format.
 * @param {object} options - Formatting options for Intl.DateTimeFormat.
 * @returns {string} The formatted date string (e.g., "Aug 28, 2025").
 */
export const formatDate = (date, options) => {
  const dateOptions = options || {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  };
  try {
    return new Intl.DateTimeFormat('en-US', dateOptions).format(new Date(date));
  } catch (error) {
    console.error("Failed to format date:", date, error);
    return "Invalid Date";
  }
};

/**
 * Truncates a string to a specified length and appends a suffix.
 * @param {string} text - The text to truncate.
 * @param {number} maxLength - The maximum length of the text.
 * @param {string} [suffix='...'] - The suffix to append if truncated.
 * @returns {string} The truncated text.
 */
export const truncateText = (text, maxLength, suffix = "...") => {
  if (!text || typeof text !== 'string' || text.length <= maxLength) {
    return text;
  }
  return text.substring(0, maxLength).trimEnd() + suffix;
};

/**
 * Generates initials from a full name.
 * @param {string} name - The full name (e.g., "John Doe").
 * @returns {string} The initials (e.g., "JD").
 */
export const getInitials = (name) => {
  if (!name || typeof name !== 'string') return "?";
  return name
    .split(' ')
    .map((word) => word[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
};

/**
 * Debounces a function to limit the rate at which it gets called.
 * @param {Function} func - The function to debounce.
 * @param {number} delay - The debounce delay in milliseconds.
 * @returns {Function} The debounced function.
 */
export const debounce = (func, delay) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
};

/**
 * Copies a given text to the user's clipboard.
 * @param {string} text - The text to copy.
 * @returns {Promise<boolean>} A promise that resolves to true on success, false on failure.
 */
export const copyToClipboard = async (text) => {
  if (!navigator.clipboard) {
    console.error("Clipboard API not available.");
    return false;
  }
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    console.error("Failed to copy text to clipboard:", error);
    return false;
  }
};// Helper functions
