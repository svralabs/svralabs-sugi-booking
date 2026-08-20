import React from 'react';
import styles from '../styles/AboutPage.module.css';

const StatsSection = () => {
  const stats = [
    { value: '6+', label: 'Years experience' },
    { value: '50+', label: 'Projects completed' },
    { value: '20+', label: 'Happy clients' },
    { value: '100%', label: 'Client satisfaction' },
  ];

  return (
    <div className={styles.statsSection}>
      <div className={styles.statsContent}>
        <p className={styles.statsLabel}>Stats</p>
        <div className={styles.statsGrid}>
          {stats.map((stat, index) => (
            <div key={index} className={styles.statItem}>
              <p className={styles.statValue}>{stat.value}</p>
              <p className={styles.statLabel}>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StatsSection;
