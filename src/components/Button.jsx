import React from 'react';

/**
 * Button component with various styles and sizes
 * @param {Object} props - Component props
 * @param {string} [props.variant='primary'] - Button variant (primary, secondary, ghost, outline)
 * @param {string} [props.size='md'] - Button size (sm, md, lg)
 * @param {boolean} [props.disabled=false] - Disabled state
 * @param {React.ReactNode} props.children - Button content
 * @param {React.ReactNode} [props.icon] - Icon to display
 * @param {boolean} [props.iconLeading=false] - Whether icon should be leading
 * @returns {JSX.Element} Button component
 */
export default function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  children,
  icon,
  iconLeading = false,
}) {
  const baseClasses = 'font-kanit font-bold uppercase tracking-wider btn-transition active:scale-95';
  const sizeClasses = {
    sm: 'px-6 py-2 text-sm',
    md: 'px-8 py-3.5',
    lg: 'px-10 py-5 text-lg tracking-widest',
  };
  const variantClasses = {
    primary: 'bg-ember text-white ember-glow hover:-translate-y-1',
    secondary: 'bg-ink-soft text-on-background border border-mist/10 hover:bg-mist/10',
    ghost: 'bg-transparent text-on-background border border-transparent hover:border-mist/20 hover:bg-mist/5',
    outline: 'bg-transparent border-2 border-ember text-ember hover:bg-ember hover:text-white',
    outlineMist: 'bg-transparent border-2 border-mist/30 text-mist hover:border-mist hover:bg-mist/5',
    mist: 'bg-mist text-background hover:bg-white',
  };

  const getClasses = () => {
    let classes = `${baseClasses} ${sizeClasses[size]}`;
    switch (variant) {
      case 'primary':
        classes += ` ${variantClasses.primary}`;
        break;
      case 'secondary':
        classes += ` ${variantClasses.secondary}`;
        break;
      case 'ghost':
        classes += ` ${variantClasses.ghost}`;
        break;
      case 'outline':
        classes += ` ${variantClasses.outline}`;
        break;
      case 'outlineMist':
        classes += ` ${variantClasses.outlineMist}`;
        break;
      case 'mist':
        classes += ` ${variantClasses.mist}`;
        break;
      default:
        classes += ` ${variantClasses.primary}`;
    }
    return classes;
  };

  const renderContent = () => {
    if (icon) {
      return (
        <span className="flex items-center gap-3">
          {iconLeading && icon}
          {children}
          {!iconLeading && icon}
        </span>
      );
    }
    return children;
  };

  return (
    <button
      className={getClasses()}
      disabled={disabled}
    >
      {renderContent()}
    </button>
  );
}
