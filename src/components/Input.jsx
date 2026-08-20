import React from 'react';
import styles from '../styles/components.module.css';

export default function Input({ type = 'text', placeholder, value, onChange, disabled = false }) {
  return (
    <input
      type={type}
      className={styles.input}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      disabled={disabled}
      aria-disabled={disabled}
    />
  );
}
