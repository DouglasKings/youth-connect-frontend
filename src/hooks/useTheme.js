/**
 * useTheme Custom Hook
 * A hook for components to easily access the theme context (theme state and toggle function).
 * This is separated from the context provider to follow React best practices.
 */
/**
 * Custom Hook: useTheme
 * This hook provides a clean and simple way for components to access
 * the theme context (e.g., the current theme and the toggle function).
 * It ensures that the component using it is wrapped within a ThemeProvider.
 */
/**
 * Custom Hook: useTheme
 * Provides a clean and simple way for components to access the theme context.
 */
import { useContext } from "react";
import { ThemeContext } from "../contexts/ThemeContext"; // Import the context itself

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
