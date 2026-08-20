import React from 'react';

export default function Button({ children, variant = 'primary', size = 'medium', className = '', ...props }) {
  const baseClasses = 'font-nav-link text-nav-link uppercase rounded-full inline-flex items-center justify-center transition-all duration-300';

  const variantClasses = {
    primary: 'bg-primary-container text-ink hover:bg-primary-container/90',
    secondary: 'bg-surface-container text-on-surface hover:bg-surface-container/90',
    outline: 'border border-outline text-on-surface hover:bg-surface-container',
    text: 'text-on-surface hover:bg-surface-container',
  };

  const sizeClasses = {
    small: 'px-4 py-2 text-sm',
    medium: 'px-6 py-3 text-base',
    large: 'px-8 py-4 text-lg',
  };

  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
