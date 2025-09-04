/**
 * Badge Component
 * A simple component to display small pieces of information, like tags or notifications.
 */
import React from 'react';
import PropTypes from 'prop-types';

const Badge = ({ children, variant = 'default', className = '' }) => {
  // Style variants for the badge
  const variantClasses = {
    default: 'bg-primary text-primary-foreground',
    secondary: 'bg-secondary text-secondary-foreground',
    destructive: 'bg-destructive text-destructive-foreground',
    outline: 'text-foreground border',
  };

  const baseClasses = 'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors';

  const badgeClasses = `${baseClasses} ${variantClasses[variant]} ${className}`;

  return (
    <div className={badgeClasses}>
      {children}
    </div>
  );
};

Badge.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(['default', 'secondary', 'destructive', 'outline']),
  className: PropTypes.string,
};

export default Badge;