import { useState, useCallback, useContext } from "react";
import { AuthContext } from "@/contexts/AuthContext"; // Using path alias

/**
 * Custom Hook for making API calls.
 *
 * This hook simplifies the process of interacting with your backend API.
 * It automatically handles:
 *  - Loading and error states.
 *  - Including the JWT authentication token in headers.
 *  - Centralizing API logic for easier maintenance.
 *
 * @returns {object} An object containing the apiCall function, loading state, and error state.
 * @example
 * const { apiCall, loading, error } = useApi();
 * const users = await apiCall('/users');
 */
export const useApi = () => {
  const { logout } = useContext(AuthContext); // Only get logout function from AuthContext
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Use VITE environment variable for the API base URL
  // Note: VITE_API_BASE_URL should not include '/api' - that's added by the endpoint
  const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL || "http://localhost:8088";

  // Get token storage key from environment
  const TOKEN_STORAGE_KEY =
    import.meta.env.VITE_TOKEN_STORAGE_KEY || "authToken";

  /**
   * Performs the actual API request.
   * useCallback is used to memoize the function, preventing unnecessary re-renders.
   */
  const apiCall = useCallback(
    async (endpoint, method = "GET", body = null) => {
      setLoading(true);
      setError(null);

      const url = `${API_BASE_URL}${endpoint}`;
      const headers = {
        "Content-Type": "application/json",
        Accept: "application/json",
      };

      // Get token from localStorage instead of context
      const token = localStorage.getItem(TOKEN_STORAGE_KEY);

      // If a token exists, add the Authorization header
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }

      const config = {
        method,
        headers,
        body: body ? JSON.stringify(body) : null,
      };

      try {
        const response = await fetch(url, config);
        const data = await response.json();

        // If the response is not OK (e.g., 401, 404, 500), throw an error
        if (!response.ok) {
          // If the error is 401 Unauthorized, log the user out
          if (response.status === 401) {
            logout();
          }
          throw new Error(data.message || `Error: ${response.status}`);
        }

        return data; // Return the JSON data on success
      } catch (err) {
        setError(err.message);
        console.error("API call failed:", err);
        throw err; // Re-throw the error so the calling component can handle it
      } finally {
        setLoading(false); // Ensure loading is set to false after the call completes
      }
    },
    [logout, API_BASE_URL, TOKEN_STORAGE_KEY] // Updated dependencies
  );

  return { apiCall, loading, error };
};
