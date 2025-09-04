/**
 * Authentication Service
 * This module centralizes all API calls and token management.
 */

import { apiClient } from "./api";

// Read the token storage key from the .env file for consistency.
const TOKEN_STORAGE_KEY = import.meta.env.VITE_TOKEN_STORAGE_KEY || "authToken";

/**
 * Retrieves the JWT from local storage.
 * @returns {string|null} The stored token, or null if it doesn't exist.
 */
export function getToken() {
  return localStorage.getItem(TOKEN_STORAGE_KEY);
}

/**
 * Logs out the user by clearing the authentication token from local storage.
 */
export function logout() {
  localStorage.removeItem(TOKEN_STORAGE_KEY);
}

/**
 * Logs in a user by sending their credentials to the /api/auth/login endpoint.
 * Upon success, it automatically stores the received JWT.
 * @param {object} credentials - The user's login credentials { email, password }.
 * @returns {Promise<object>} A promise that resolves to the full API response (e.g., { token: '...' }).
 */
export async function login(credentials) {
  try {
    const response = await apiClient("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    });

    // The AuthContext is now responsible for storing the token after this call succeeds.
    return response;
  } catch (error) {
    // If the login API call fails, ensure any old tokens are cleared.
    logout();
    throw error;
  }
}

/**
 * Fetches the profile of the currently authenticated user using their stored token.
 * @returns {Promise<object>} A promise that resolves to the current user's profile data.
 */
export function getCurrentUser() {
  // The apiClient will automatically call getToken() to attach the Authorization header.
  return apiClient("/api/users/me", {
    method: "GET",
  });
}

/**
 * Registers a new user.
 * @param {object} userData - The data for the new user account.
 * @returns {Promise<object>} A promise that resolves to the created user object.
 */
export async function register(userData) {
  return apiClient("/api/auth/register", {
    method: "POST",
    body: JSON.stringify(userData),
  });
}
