/**
 * Application Constants
 * This file centralizes global constants used throughout the application to avoid magic strings
 * and numbers, making the codebase easier to maintain and update.
 */

// API Configuration (Note: Base URL should be in your .env file)
export const API_CONFIG = {
  TIMEOUT: 10000, // 10 seconds
  RETRY_ATTEMPTS: 2,
};

// Local Storage Keys for consistent access to browser storage
export const STORAGE_KEYS = {
  AUTH_TOKEN: "youthconnect_auth_token",
  THEME: "youthconnect_theme",
};

// User Types
export const USER_TYPES = {
  ENTREPRENEUR: "entrepreneur",
  MENTOR: "mentor",
  INVESTOR: "investor",
};

// Theme Options
export const THEMES = {
  LIGHT: "light",
  DARK: "dark",
  SYSTEM: "system",
};