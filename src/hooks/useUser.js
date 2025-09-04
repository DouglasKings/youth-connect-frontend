/**
 * useUser Custom Hook
 * A hook for components to easily access the detailed, non-auth user profile data.
 * This is separated from the context provider for better code organization.
 */
/**
 * Custom Hook: useUser
 * This hook provides components with easy access to the detailed user profile data.
 */
import { useContext } from "react";
import { UserContext } from "../contexts/UserContext"; // Import the context itself

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
};
