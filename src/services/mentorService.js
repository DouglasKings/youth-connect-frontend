/**
 * Mentor Service API
 * This file centralizes all API calls for mentor and mentorship-related features.
 * It will communicate with both the user-service (for mentor profiles) and the
 * mentor-service (for sessions and reviews).
 */
import { apiClient } from "./api";

// ===================================================================
// == MENTOR PROFILE FUNCTIONS (Calls the user-service) ==
// ===================================================================

/**
 * Fetches a list of all users with the 'MENTOR' role.
 * This is used for the main "Browse Mentors" pages.
 *
 * NOTE: This requires a backend endpoint: GET /api/users/mentors in the user-service.
 *
 * @returns {Promise<Array>} A promise that resolves to an array of Mentor profile DTOs.
 */
export const getAllMentors = async () => {
  try {
    const endpoint = `/api/users/mentors`;
    const mentors = await apiClient(endpoint, { method: "GET" });
    return mentors;
  } catch (error) {
    console.error(`Failed to fetch mentors:`, error);
    throw new Error("Could not load mentors. Please try again later.");
  }
};

/**
 * Gets a specific mentor's public profile by their unique user ID.
 *
 * @param {string} mentorId The user ID of the mentor to retrieve.
 * @returns {Promise<object>} A promise that resolves to the mentor's profile data.
 */
export const getMentorProfile = async (mentorId) => {
  if (!mentorId) throw new Error("Mentor ID is required.");
  try {
    const endpoint = `/api/users/mentors/${mentorId}`;
    const profile = await apiClient(endpoint, { method: "GET" });
    return profile;
  } catch (error) {
    console.error(`Failed to fetch mentor profile for ID ${mentorId}:`, error);
    throw new Error("Could not load the mentor's profile.");
  }
};

// ===================================================================
// == MENTORSHIP INTERACTION FUNCTIONS (Calls the mentor-service) ==
// ===================================================================

/**
 * Books a new mentorship session with a specific mentor.
 *
 * @param {object} sessionData - Data required to book the session { mentorId, menteeId, sessionDatetime, topic }.
 * @returns {Promise<object>} A promise that resolves to the newly created session details.
 */
export const bookMentorshipSession = async (sessionData) => {
  try {
    const session = await apiClient("/api/mentorship/sessions", {
      method: "POST",
      body: JSON.stringify(sessionData),
    });
    return session;
  } catch (error) {
    console.error("Failed to book session:", error);
    throw new Error("Could not book the session. Please try again.");
  }
};

/**
 * Submits a review for a mentor after a completed session.
 *
 * @param {object} reviewData - The review details { reviewerId, revieweeId, rating, comment }.
 * @returns {Promise<object>} A promise resolving to a confirmation of the submission.
 */
export const submitMentorReview = async (reviewData) => {
  try {
    const review = await apiClient("/api/mentorship/reviews", {
      method: "POST",
      body: JSON.stringify(reviewData),
    });
    return review;
  } catch (error) {
    console.error("Failed to submit review:", error);
    throw new Error("Could not submit your review. Please try again.");
  }
};
