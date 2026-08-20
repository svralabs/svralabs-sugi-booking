import React from 'react';
import styles from '../styles/AboutPage.module.css';

const TeamShowcase = () => {
  const teamMembers = [
    {
      name: 'Sugi',
      role: 'Founder & Lead Engineer',
      image: 'https://www.gstatic.com/labs-code/stitch/stitch-placeholder-300x300.svg',
      bio: 'Sugi is the visionary behind our team, with over 6 years of experience in software development and product engineering.'
    },
    {
      name: 'Alex',
      role: 'Senior Frontend Engineer',
      image: 'https://www.gstatic.com/labs-code/stitch/stitch-placeholder-300x300.svg',
      bio: 'Alex specializes in creating beautiful and performant user interfaces that delight our clients.'
    },
    {
      name: 'Jamie',
      role: 'Backend Architect',
      image: 'https://www.gstatic.com/labs-code/stitch/stitch-placeholder-300x300.svg',
      bio: 'Jamie designs and implements robust backend systems that power our applications with reliability and scalability.'
    },
    {
      name: 'Taylor',
      role: 'UX Designer',
      image: 'https://www.gstatic.com/labs-code/stitch/stitch-placeholder-300x300.svg',
      bio: 'Taylor creates intuitive and user-centered designs that bridge the gap between functionality and aesthetics.'
    }
  ];

  return (
    <div className={styles.teamSection}>
      <div className={styles.teamContent}>
        <p className={styles.teamLabel}>Team</p>
        <div className={styles.teamGrid}>
          {teamMembers.map((member, index) => (
            <div key={index} className={styles.teamMember}>
              <div className={styles.teamImageContainer}>
                <img alt={member.name} className={styles.teamImage} src={member.image} />
              </div>
              <div className={styles.teamInfo}>
                <h3 className={styles.teamName}>{member.name}</h3>
                <p className={styles.teamRole}>{member.role}</p>
                <p className={styles.teamBio}>{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TeamShowcase;
