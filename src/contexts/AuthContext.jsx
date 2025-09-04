import React, { createContext, useState, useEffect, useCallback } from "react";
import { toast } from "react-toastify";

// 1. IMPORT ALL REQUIRED API FUNCTIONS from our centralized service file.
import {
  login as apiLogin,
  logout as apiLogout,
  getCurrentUser as apiGetCurrentUser,
  getToken, // <-- Import our new helper to get the token
} from "../services/authService";

// 2. Create the context.
export const AuthContext = createContext(null);

// 3. Create the Provider component.
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  // Start with isLoading=true. This prevents the app from rendering until we have checked for an active session.
  const [isLoading, setIsLoading] = useState(true);

  // 4. DEFINE THE SESSION CHECKING LOGIC using useCallback for performance.
  const checkLoggedIn = useCallback(async () => {
    try {
      // Use our service helper to get the token from local storage.
      const token = getToken();
      if (token) {
        // If a token exists, we make a call to our new protected backend endpoint.
        const currentUser = await apiGetCurrentUser();

        // If the call is successful, the token is valid. Set the user state.
        setUser(currentUser);
        setIsAuthenticated(true);
        console.log("Session restored for user:", currentUser.email);
      }
    } catch (error) {
      // If the apiGetCurrentUser call fails (e.g., token is expired or invalid),
      // the error will be caught here.
      console.error("Session restore failed:", error.message);
      // Call the service to clear the invalid token from storage.
      apiLogout();
      setUser(null);
      setIsAuthenticated(false);
    } finally {
      // No matter the outcome, the initial loading check is now complete.
      setIsLoading(false);
    }
  }, []);

  // 5. USEEFFECT TO RUN THE SESSION CHECK ONCE when the application first loads.
  useEffect(() => {
    // The empty dependency array [] would also work here, but using the memoized
    // [checkLoggedIn] is a slightly more modern React pattern.
    checkLoggedIn();
  }, [checkLoggedIn]);

  // 6. REFINE THE LOGIN FUNCTION.
  const login = async (credentials) => {
    setIsLoading(true);
    try {
      // The apiLogin service already handles storing the token in localStorage.
      const data = await apiLogin(credentials);

      // After a successful login, we can immediately fetch the user's data to update the state.
      const currentUser = await apiGetCurrentUser();
      setUser(currentUser);
      setIsAuthenticated(true);
      toast.success(
        `Welcome back, ${currentUser.firstName || currentUser.email}!`
      );

      return data; // Return data to signal success to the UI component.
    } catch (error) {
      toast.error(error.message || "Login failed.");
      throw error; // Re-throw error so the UI component can handle it (e.g., stop its loading spinner).
    } finally {
      setIsLoading(false);
    }
  };

  // 7. THE LOGOUT FUNCTION remains the same but its importance is now clearer.
  const logout = () => {
    apiLogout(); // Call the service to clear the token from storage.
    setUser(null);
    setIsAuthenticated(false);
    toast.info("You have been logged out.");
  };

  // The value provided to all consuming components.
  const value = { user, isAuthenticated, isLoading, login, logout };

  return (
    <AuthContext.Provider value={value}>
      {/* This is a crucial UX improvement. It prevents rendering the main app
          (and the user seeing a "logged out" state for a split second)
          until the initial session check is complete. */}
      {!isLoading && children}
    </AuthContext.Provider>
  );
};
