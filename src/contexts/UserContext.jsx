/**
 * User Context and Provider
 * This file is now solely responsible for managing and providing
 * detailed user profile data. The useUser hook has been moved.
 */
/**
 * User Context and Provider
 * This file now solely responsible for managing and providing user profile data.
 * The useUser hook and unused service imports have been removed.
 */
import React, { createContext, useState, useEffect, useCallback } from "react";
import PropTypes from "prop-types";
// CORRECTED: Import the useAuth hook from its dedicated file
import { useAuth } from "../hooks/useAuth";
// REMOVED: These imports were defined but never used, causing warnings.
// import { getUserProfile, updateUserProfile } from "../services/userService";

// 1. Create and export the context for the hook to use.
export const UserContext = createContext(null);

// 2. Create the Provider component.
export const UserProvider = ({ children }) => {
  const { isAuthenticated, user: authUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  // CORRECTED: 'setError' was assigned but never used. We now only declare 'error'.
  const [error] = useState(null); // We keep 'error' to pass to consumers.

  const fetchMockUserProfile = useCallback(async () => {
    if (!isAuthenticated) {
      setProfile(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    // Simulate a network delay for a better loading experience
    await new Promise((res) => setTimeout(res, 500));
    // Set a mock profile based on the authenticated user
    setProfile({
      ...authUser,
      bio: "A passionate young entrepreneur ready to connect!",
    });
    setLoading(false);
  }, [isAuthenticated, authUser]);

  useEffect(() => {
    fetchMockUserProfile();
  }, [fetchMockUserProfile]);

  const value = {
    profile,
    loading,
    error,
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

UserProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
