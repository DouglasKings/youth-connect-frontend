// frontend/src/hooks/useAuth.js

import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext"; // Note the relative path

/**
 * Custom Hook for accessing Authentication Context.
 * This is the standard way to consume the context in your components.
 * It provides a clean API and ensures the hook is used correctly.
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    // This error is a safeguard to ensure you've wrapped your app in AuthProvider
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
