/**
 * User Service
 * This module centralizes all API calls related to user profiles, connections,
 * activities, and other user-specific actions. It exclusively uses the apiClient
 * to ensure consistent authentication and error handling.
 */

import { apiClient, handleApiResponse } from "./api";

/**
 * Gets a user's public or private profile by their unique ID.
 * @param {string} userId - The unique identifier of the user.
 * @returns {Promise<object>} A promise that resolves to the user's profile data.
 */
export function getUserProfile(userId) {
  // We add a check to ensure a userId is provided to prevent invalid API calls.
  if (!userId) throw new Error("User ID is required to fetch a profile.");
  return handleApiResponse(apiClient(`/users/${userId}`, { method: "GET" }));
}

/**
 * Updates the currently authenticated user's profile information.
 * @param {object} profileData - An object containing the profile fields to update
 *                               (e.g., { firstName, lastName, bio }).
 * @returns {Promise<object>} A promise that resolves to the updated user profile data.
 */
export function updateUserProfile(profileData) {
  // This endpoint assumes a PUT request to a '/users/profile' or '/users/me' route.
  // Adjust the endpoint as per your backend API specification.
  return handleApiResponse(
    apiClient(`/users/profile`, { // Or '/users/me'
      method: "PUT",
      body: JSON.stringify(profileData),
    })
  );
}

/**
 * Uploads a profile picture for the currently authenticated user.
 * This function uses FormData, which is necessary for file uploads.
 * @param {File} imageFile - The image file object from an input field.
 * @returns {Promise<object>} A promise resolving to the response, typically containing the new image URL.
 */
export function uploadProfileImage(imageFile) {
  const formData = new FormData();
  // The key 'profileImage' must match what your backend expects for the file.
  formData.append("profileImage", imageFile);

  // When using FormData, we must let the browser set the Content-Type header
  // correctly. We do this by unsetting our default 'Content-Type' header.
  return handleApiResponse(
    apiClient(`/users/profile/image`, {
      method: "POST",
      body: formData,
      headers: { "Content-Type": null }, // Unset default header to let browser handle it
    })
  );
}

/**
 * Fetches the connections (friends, network) for the currently authenticated user.
 * @returns {Promise<Array>} A promise that resolves to an array of user connection objects.
 */
export function getUserConnections() {
  return handleApiResponse(apiClient('/users/connections', { method: 'GET' }));
}

/**
 * Searches for users based on a query string and optional filters.
 * @param {string} query - The search term (e.g., a user's name).
 * @param {object} [filters={}] - An object of optional filters (e.g., { industry: 'tech' }).
 * @returns {Promise<object>} A promise resolving to the search results, likely containing
 *                            a list of users and pagination info.
 */
export function searchUsers(query, filters = {}) {
  // Combine the main query and any additional filters into a single parameters object.
  const searchParams = {
    q: query, // 'q' is a common convention for the primary query string
    ...filters
  };

  const queryString = new URLSearchParams(searchParams).toString();
  return handleApiResponse(
    apiClient(`/users/search?${queryString}`, {
      method: "GET",
    })
  );
}