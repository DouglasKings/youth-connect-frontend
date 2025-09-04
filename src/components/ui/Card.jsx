/**
 * Card Component
 * A flexible container for displaying content in a structured card format.
 * CHANGED: All exports are now NAMED exports. There is no default export.
 */
import React from "react";
import PropTypes from "prop-types";

// CHANGED: Added 'export' here to make it a named export
export const Card = ({ children, className = "", ...props }) => {
  const cardClasses = `bg-card text-card-foreground rounded-lg border border-border shadow-sm ${className}`;
  return (
    <div className={cardClasses} {...props}>
      {children}
    </div>
  );
};

export const CardHeader = ({ children, className = "" }) => (
  <div className={`p-6 flex flex-col space-y-1.5 ${className}`}>{children}</div>
);

export const CardTitle = ({ children, className = "" }) => (
  <h3 className={`font-semibold leading-none tracking-tight ${className}`}>
    {children}
  </h3>
);

export const CardDescription = ({ children, className = "" }) => (
  <p className={`text-sm text-muted-foreground ${className}`}>{children}</p>
);

export const CardContent = ({ children, className = "" }) => (
  <div className={`p-6 pt-0 ${className}`}>{children}</div>
);

export const CardFooter = ({ children, className = "" }) => (
  <div className={`flex items-center p-6 pt-0 ${className}`}>{children}</div>
);

Card.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
};
CardHeader.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
};
CardTitle.propTypes = { children: PropTypes.node, className: PropTypes.string };
CardDescription.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
};
CardContent.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
};
CardFooter.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
};
