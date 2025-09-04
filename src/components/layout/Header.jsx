/**
 * Header Component for Youth Connect Uganda
 *
 * Main navigation header with responsive design, mobile menu, and user authentication states.
 * Includes logo, navigation links, and call-to-action buttons.
 *
 * @component Header
 * @returns {JSX.Element} The complete header with navigation
 */

import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAuth } from "../../hooks/useAuth"; // Use the real auth hook
import { getInitials } from "../../utils/helpers";

// Import UI Components and Icons
import LanguageSwitcher from "../ui/LanguageSwitcher";
import {
  Heart,
  Menu,
  ChevronDown,
  User,
  LogOut,
  X as CloseIcon,
} from "lucide-react";

const Header = () => {
  // State for controlling mobile and user dropdown menus
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  // Get authentication state and translation function
  const { isAuthenticated, user, logout } = useAuth();
  const { t } = useTranslation();

  // Navigation links defined with translation keys
  const navigationLinks = [
    { name: t("header.mentors"), path: "/mentors" },
    { name: t("header.opportunities"), path: "/opportunities" },
    { name: t("header.marketplace"), path: "/marketplace" },
  ];

  const handleLogout = () => {
    logout();
    setIsUserMenuOpen(false); // Close menu on logout
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="bg-gray-800 text-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <Heart className="h-8 w-8 text-uganda-yellow" />
            <span className="text-xl font-bold">Youth-Connect-Uganda</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {navigationLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `font-medium transition-colors duration-200 ${
                    isActive ? "text-uganda-yellow" : "hover:text-uganda-yellow"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Desktop CTA, User Menu & Language Switcher */}
          <div className="hidden md:flex items-center space-x-4">
            <LanguageSwitcher />
            {isAuthenticated ? (
              // Logged-in user menu
              <div className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center space-x-2 focus:outline-none"
                >
                  <div className="w-9 h-9 bg-uganda-red rounded-full flex items-center justify-center text-white font-semibold border-2 border-uganda-yellow">
                    {user?.profileImageUrl ? (
                      <img
                        src={user.profileImageUrl}
                        alt={user.firstName}
                        className="w-full h-full rounded-full object-cover"
                      />
                    ) : (
                      getInitials(`${user?.firstName} ${user?.lastName}`)
                    )}
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      isUserMenuOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-gray-800 rounded-md shadow-lg py-1 border border-gray-700 text-white">
                    <div className="px-4 py-2 border-b border-gray-700">
                      <p className="font-semibold">{`${user?.firstName} ${user?.lastName}`}</p>
                      <p className="text-xs text-gray-400">{user?.email}</p>
                    </div>
                    <Link
                      to="/profile"
                      onClick={() => setIsUserMenuOpen(false)}
                      className="flex items-center w-full px-4 py-2 text-sm hover:bg-gray-700"
                    >
                      <User className="h-4 w-4 mr-2" /> Profile
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="flex items-center w-full px-4 py-2 text-sm text-uganda-red hover:bg-gray-700"
                    >
                      <LogOut className="h-4 w-4 mr-2" /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              // Not logged in - show auth buttons
              <div className="flex items-center space-x-2">
                <Link
                  to="/login"
                  className="px-4 py-2 font-medium hover:text-uganda-yellow"
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  className="bg-uganda-yellow text-black font-bold px-4 py-2 rounded-md hover:bg-opacity-80"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? (
                <CloseIcon className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-gray-800 border-t border-gray-700">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navigationLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-md font-medium ${
                    isActive ? "bg-gray-700 text-uganda-yellow" : "text-white"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <div className="px-3 pt-4 pb-2 border-t border-gray-700">
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
