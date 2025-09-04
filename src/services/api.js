/**
 * API Client Configuration
 * This is the central hub for all backend communication.
 */

// Read the base URL from the .env.development file.
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8088";
const TOKEN_STORAGE_KEY = import.meta.env.VITE_TOKEN_STORAGE_KEY || "authToken";

/**
 * Custom fetch wrapper for making API calls to the API Gateway.
 * @param {string} endpoint - The API endpoint path (e.g., "/api/auth/login").
 * @param {object} options - Standard fetch() options (method, body, custom headers, etc.).
 * @returns {Promise<any>} A promise that resolves with the JSON response data.
 */
export async function apiClient(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const token = localStorage.getItem(TOKEN_STORAGE_KEY);

  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const config = {
    ...options,
    headers,
  };

  try {
    const response = await fetch(url, config);
    // The handleApiResponse function will now correctly check the response.
    return await handleApiResponse(response);
  } catch (error) {
    console.error("API Client Network Error:", error);
    throw new Error(
      "Failed to connect to the server. Please check your connection and try again."
    );
  }
}

/**
 * A helper function that checks the HTTP response and throws an error if it's not OK.
 * --- THIS IS THE FIX ---
 * We are adding the 'export' keyword here so that other files, like authService.js, can import and use this function.
 * @param {Response} response - The response object from a fetch call.
 */
export async function handleApiResponse(response) {
  // Check for no content response, which is a success case but has no body to parse.
  if (response.status === 204) {
    return null;
  }

  const responseBody = await response.json().catch(() => {
    return {
      message: `Received a non-JSON response with status: ${response.status}`,
    };
  });

  if (!response.ok) {
    throw new Error(responseBody.message || `HTTP Error: ${response.status}`);
  }

  return responseBody;
}
