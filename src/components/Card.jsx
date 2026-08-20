import React from 'react';
import styles from '../styles/components.module.css';

export default function Card({ children, variant = 'default', size = 'medium' }) {
  const cardClass = `${styles.card} ${styles[variant]} ${styles[size]}`;

  return (
    <div className={cardClass}>
      {children}
    </div>
  );
}
