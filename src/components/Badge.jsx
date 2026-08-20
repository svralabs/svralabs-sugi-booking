import React from 'react';

const Badge = ({ children, variant = 'primary', size = 'md' }) => {
  const baseClasses = 'rounded-full font-kanit font-bold uppercase tracking-wider';
  const sizeClasses = {
    sm: 'px-3 py-1 text-xs',
    md: 'px-4 py-1.5 text-sm',
    lg: 'px-5 py-2 text-base'
  };
  const variantClasses = {
    primary: 'bg-ember text-white',
    ink: 'bg-ink-soft text-on-background',
    mist: 'bg-mist text-background',
    outlineEmber: 'bg-transparent text-ember border-2 border-ember',
    outlineMist: 'bg-transparent text-mist border-2 border-mist/30'
  };

  return (
    <span className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]}`}>
      {children}
    </span>
  );
};

export default Badge;
