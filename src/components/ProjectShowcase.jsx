import React from 'react';
import styles from '../styles/ServicesPage.module.css';

const projects = [
  {
    id: 1,
    title: "Project Alpha",
    description: "A comprehensive web application for managing team projects.",
    image: "https://www.gstatic.com/labs-code/stitch/stitch-placeholder-300x300.svg"
  },
  {
    id: 2,
    title: "Project Beta",
    description: "An interactive design system for building consistent UI components.",
    image: "https://www.gstatic.com/labs-code/stitch/stitch-placeholder-300x300.svg"
  },
  {
    id: 3,
    title: "Project Gamma",
    description: "A performance optimization tool for identifying and fixing slow code.",
    image: "https://www.gstatic.com/labs-code/stitch/stitch-placeholder-300x300.svg"
  }
];

export default function ProjectShowcase() {
  return (
    <div className={styles.projectShowcase}>
      <h2 className={styles.projectTitle}>Recent Projects</h2>
      <div className={styles.projectGrid}>
        {projects.map(project => (
          <div key={project.id} className={styles.projectCard}>
            <img src={project.image} alt={project.title} className={styles.projectImage} />
            <div className={styles.projectContent}>
              <h3 className={styles.projectName}>{project.title}</h3>
              <p className={styles.projectDescription}>{project.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
