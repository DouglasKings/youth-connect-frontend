/**
 * Opportunity Service API
 * This file centralizes all API calls to the 'opportunity-service' microservice.
 */
import { apiClient } from "./api"; // Import our central API client

/**
 * Fetches all opportunities from the backend.
 *
 * @param {string} [type] - Optional filter to get only opportunities of a certain type (e.g., "JOB", "GRANT").
 * @returns {Promise<Array>} A promise that resolves to an array of Opportunity DTOs.
 */
export const getAllOpportunities = async (type) => {
  try {
    let endpoint = "/api/opportunities";
    // If a type filter is provided, add it as a query parameter to the URL.
    if (type) {
      endpoint += `?type=${type}`;
    }

    const opportunities = await apiClient(endpoint, {
      method: "GET",
    });

    return opportunities;
  } catch (error) {
    console.error(`Failed to fetch opportunities:`, error);
    throw new Error("Could not load opportunities. Please try again later.");
  }
};
