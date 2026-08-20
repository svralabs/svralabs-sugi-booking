import React from 'react';
import styles from '../styles/components.module.css';

export default function Button({ children, variant = 'primary', size = 'medium', disabled = false, onClick }) {
  const buttonClass = `${styles.button} ${styles[variant]} ${styles[size]}`;

  return (
    <button
      className={buttonClass}
      disabled={disabled}
      onClick={onClick}
      aria-disabled={disabled}
    >
      {children}
    </button>
  );
}
