/**
 * Avatar Component
 * A component to display user images or initials as a fallback.
 */
import React from 'react';
import PropTypes from 'prop-types';

export const Avatar = ({ children, className = '' }) => {
  const baseClasses = 'relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full';
  return <div className={`${baseClasses} ${className}`}>{children}</div>;
};

export const AvatarImage = ({ src, alt, className = '' }) => {
  const baseClasses = 'aspect-square h-full w-full object-cover';
  return src ? <img src={src} alt={alt} className={`${baseClasses} ${className}`} /> : null;
};

export const AvatarFallback = ({ children, className = '' }) => {
  const baseClasses = 'flex h-full w-full items-center justify-center rounded-full bg-muted font-semibold';
  return <span className={`${baseClasses} ${className}`}>{children}</span>;
};

// PropType definitions for development checks
Avatar.propTypes = { children: PropTypes.node.isRequired, className: PropTypes.string };
AvatarImage.propTypes = { src: PropTypes.string, alt: PropTypes.string, className: PropTypes.string };
AvatarFallback.propTypes = { children: PropTypes.node.isRequired, className: PropTypes.string };