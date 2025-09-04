/**
 * Reusable Input Component
 * Provides a consistently styled form input with label and error message support.
 */
import React, { forwardRef } from 'react';
import PropTypes from 'prop-types';

const Input = forwardRef(({ type = 'text', error, label, required, className = '', ...props }, ref) => {
  const baseClasses = 'w-full px-3 py-2 border rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:opacity-50';

  // Apply error state styling
  const stateClasses = error
    ? 'border-destructive focus:ring-destructive'
    : 'border-border focus:border-primary focus:ring-primary';

  const inputClasses = `${baseClasses} ${stateClasses} ${className}`;

  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-foreground mb-1">
          {label}
          {required && <span className="text-destructive ml-1">*</span>}
        </label>
      )}
      <input
        ref={ref}
        type={type}
        required={required}
        className={inputClasses}
        {...props}
      />
      {error && <p className="mt-1 text-sm text-destructive">{error}</p>}
    </div>
  );
});

// Add a display name for better debugging
Input.displayName = 'Input';

Input.propTypes = {
  type: PropTypes.string,
  error: PropTypes.string,
  label: PropTypes.string,
  required: PropTypes.bool,
  className: PropTypes.string,
};

export default Input;