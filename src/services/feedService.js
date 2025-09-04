/**
 * Feed Service API
 * Centralizes all API calls to the '/api/feed' endpoints in the content-service.
 */
import { apiClient } from "./api";

/**
 * Fetches all posts for the community feed from the backend.
 * @returns {Promise<Array>} A promise that resolves to an array of Post DTOs.
 */
export const getAllPosts = async () => {
  try {
    return await apiClient("/api/feed", { method: "GET" });
  } catch (error) {
    console.error("Failed to fetch feed posts:", error);
    throw new Error("Could not load the community feed.");
  }
};

/**
 * Creates a new post in the community feed.
 * @param {object} postData - The data for the new post.
 * @returns {Promise<object>} A promise that resolves to the newly created post object.
 */
export const createPost = async (postData) => {
  try {
    return await apiClient("/api/feed", {
      method: "POST",
      body: JSON.stringify(postData),
    });
  } catch (error) {
    console.error("Failed to create post:", error);
    throw new Error("Could not create your post. Please try again.");
  }
};
