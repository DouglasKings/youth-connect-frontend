/**
 * DropdownMenu Component (Simplified)
 * A basic dropdown menu for user actions and navigation.
 * This is a simplified version to get your project running.
 */
import React from 'react';
import PropTypes from 'prop-types';

// Main container for the dropdown functionality
export const DropdownMenu = ({ children }) => {
  return <div className="relative inline-block text-left">{children}</div>;
};

// The element that triggers the dropdown to open
export const DropdownMenuTrigger = ({ children }) => {
  // In a real component, this would have onClick logic passed from the parent.
  return <>{children}</>;
};

// The content of the dropdown menu that appears
export const DropdownMenuContent = ({ children, className = '' }) => {
  const baseClasses = 'origin-top-right absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-card ring-1 ring-black ring-opacity-5 focus:outline-none z-50';
  return (
    <div className={`${baseClasses} ${className}`} role="menu">
      <div className="py-1" role="none">
        {children}
      </div>
    </div>
  );
};

// An individual item within the dropdown
export const DropdownMenuItem = ({ children, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="text-foreground block w-full px-4 py-2 text-left text-sm hover:bg-muted"
      role="menuitem"
    >
      {children}
    </button>
  );
};

// A label or title within the dropdown
export const DropdownMenuLabel = ({ children }) => {
  return <div className="px-4 py-2 text-sm font-semibold text-foreground">{children}</div>;
};

// A visual separator line
export const DropdownMenuSeparator = () => {
  return <div className="border-t border-border my-1" />;
};

// PropType definitions for development checks
DropdownMenu.propTypes = { children: PropTypes.node.isRequired };
DropdownMenuTrigger.propTypes = { children: PropTypes.node.isRequired };
DropdownMenuContent.propTypes = { children: PropTypes.node.isRequired, className: PropTypes.string };
DropdownMenuItem.propTypes = { children: PropTypes.node.isRequired, onClick: PropTypes.func };
DropdownMenuLabel.propTypes = { children: PropTypes.node.isRequired };