/**
 * Alert Component
 * Displays feedback messages to the user with different visual styles (variants).
 * It's a simple, presentational component that receives its state via props.
 */
import React from 'react';
import PropTypes from 'prop-types';

/**
 * @param {object} props - The component props.
 * @param {React.ReactNode} props.children - The content to display inside the alert.
 * @param {'success'|'error'|'warning'|'info'} [props.variant='info'] - The style variant of the alert.
 * @param {boolean} [props.dismissible=false] - If true, shows a dismiss button.
 * @param {Function} props.onDismiss - The function to call when the dismiss button is clicked.
 * @param {string} props.className - Additional CSS classes to apply to the component.
 */
const Alert = ({ children, variant = 'info', dismissible = false, onDismiss, className = '' }) => {
  // A map of variant names to their corresponding Tailwind CSS classes.
  const variantClasses = {
    success: 'bg-green-50 border-green-200 text-green-800',
    error: 'bg-red-50 border-red-200 text-red-800',
    warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
    info: 'bg-blue-50 border-blue-200 text-blue-800',
  };

  const baseClasses = 'rounded-lg border p-4 flex items-start space-x-3';

  // Combine the base classes, the selected variant class, and any extra classes from props.
  const alertClasses = `${baseClasses} ${variantClasses[variant]} ${className}`;

  return (
    <div className={alertClasses} role="alert">
      {/* The main content of the alert */}
      <div className="flex-1">{children}</div>

      {/* Conditionally render the dismiss button if the 'dismissible' prop is true */}
      {dismissible && (
        <button
          type="button"
          className="flex-shrink-0 ml-auto -mx-1.5 -my-1.5 rounded-lg p-1.5 hover:bg-black hover:bg-opacity-10 focus:outline-none focus:ring-2 focus:ring-current"
          onClick={onDismiss}
          aria-label="Dismiss"
        >
          {/* A simple 'X' icon for the dismiss button */}
          <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      )}
    </div>
  );
};

// PropTypes provide type-checking for the component's props in development mode.
Alert.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(['success', 'error', 'warning', 'info']),
  dismissible: PropTypes.bool,
  onDismiss: PropTypes.func,
  className: PropTypes.string,
};

export default Alert;