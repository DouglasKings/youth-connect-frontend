/**
 * LoadingSpinner Component
 * A simple CSS spinner for indicating loading states.
 */
import React from 'react';
import PropTypes from 'prop-types';

const LoadingSpinner = ({ size = 'md', className = '' }) => {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
  };

  // The spinner is created with borders. The border-b-2 color makes one part of the circle visible.
  const spinnerClasses = `animate-spin rounded-full border-2 border-primary/20 border-b-primary ${sizeClasses[size]} ${className}`;

  return (
    <div className={spinnerClasses} role="status">
      <span className="sr-only">Loading...</span>
    </div>
  );
};

/**
 * FullPageLoader Component
 * A centered loader for full-page loading states, like initial auth check.
 */
export const FullPageLoader = ({ message = 'Loading...' }) => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-background">
    <LoadingSpinner size="lg" />
    <p className="mt-4 text-muted-foreground text-lg">{message}</p>
  </div>
);


LoadingSpinner.propTypes = {
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  className: PropTypes.string,
};

FullPageLoader.propTypes = {
  message: PropTypes.string,
}


export default LoadingSpinner;