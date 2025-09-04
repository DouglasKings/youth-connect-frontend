/**
 * Theme Context and Provider
 * This file is now solely responsible for creating the theme context
 * and providing its state (theme, toggleTheme) to the application.
 * The useTheme hook has been moved to its own file in /hooks.
 */
import React, { createContext, useState, useEffect, useCallback } from "react";
import PropTypes from "prop-types";

// 1. Create the context. It MUST be exported so the hook can use it.
export const ThemeContext = createContext(null);

// 2. Create the Provider component.
export const ThemeProvider = ({ children }) => {
  // Initialize state directly to 'dark' to match your design goal.
  const [theme, setThemeState] = useState(() => {
    return localStorage.getItem("app-theme") || "dark";
  });

  // This function applies the theme class to the root <html> element
  const applyTheme = useCallback((newTheme) => {
    const root = window.document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(newTheme);
    localStorage.setItem("app-theme", newTheme);
  }, []);

  // This effect runs whenever the theme state changes
  useEffect(() => {
    applyTheme(theme);
  }, [theme, applyTheme]);

  const toggleTheme = useCallback(() => {
    setThemeState((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  }, []);

  const value = {
    theme,
    toggleTheme,
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};

ThemeProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
