/**
 * Content Service API
 * This file centralizes all API calls to the 'content-service' microservice.
 * All requests are sent to the API Gateway, which will route them appropriately.
 */

import { apiClient } from "./api"; // Import our central API client that handles URLs and tokens

/**
 * Fetches all learning modules from the backend, tailored to a specific language.
 *
 * This function makes a GET request to the '/api/learning/modules' endpoint.
 * The API Gateway will see the '/api/learning/' prefix and forward this request
 * to the 'content-service'.
 *
 * @param {string} languageCode The two-letter code for the desired language (e.g., "en", "lg").
 * @returns {Promise<Array>} A promise that resolves to an array of Learning Module DTOs.
 */
export const getLearningModulesByLanguage = async (languageCode) => {
  try {
    // Construct the endpoint with the language query parameter.
    // Example: /api/learning/modules?lang=lg
    const endpoint = `/api/learning/modules?lang=${languageCode}`;

    // Use the apiClient to make the authenticated GET request. The apiClient
    // will automatically add the base URL (http://localhost:8088) and the user's auth token.
    const modules = await apiClient(endpoint, {
      method: "GET",
    });

    return modules;
  } catch (error) {
    // Log the error for debugging and re-throw it so the UI component can handle it.
    console.error(
      `Failed to fetch learning modules for language '${languageCode}':`,
      error
    );
    // Provide a user-friendly error message for the UI to display.
    throw new Error(
      "Could not load learning materials. Please try again later."
    );
  }
};
