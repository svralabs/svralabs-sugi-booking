import React from 'react';

/**
 * Badge component with various styles
 * @param {Object} props - Component props
 * @param {string} [props.variant='default'] - Badge variant (default, success, warning, error)
 * @param {React.ReactNode} props.children - Badge content
 * @returns {JSX.Element} Badge component
 */
export default function Badge({
  variant = 'default',
  children,
}) {
  const baseClasses = 'px-3 py-1 rounded-full text-xs font-medium';
  const variantClasses = {
    default: 'bg-ink-soft text-on-background',
    success: 'bg-success text-on-success',
    warning: 'bg-warning text-on-warning',
    error: 'bg-error text-on-error',
  };

  const getClasses = () => {
    let classes = baseClasses;
    switch (variant) {
      case 'default':
        classes += ` ${variantClasses.default}`;
        break;
      case 'success':
        classes += ` ${variantClasses.success}`;
        break;
      case 'warning':
        classes += ` ${variantClasses.warning}`;
        break;
      case 'error':
        classes += ` ${variantClasses.error}`;
        break;
      default:
        classes += ` ${variantClasses.default}`;
    }
    return classes;
  };

  return (
    <span className={getClasses()}>
      {children}
    </span>
  );
}
