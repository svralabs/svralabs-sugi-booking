import React from 'react';
import styles from '../styles/AboutPage.module.css';

const AboutPage = () => {
  const skills = ['TypeScript', 'React', 'Node', 'Go', 'Rust', 'Postgres', 'Palette'];
  const timeline = [
    { year: '2026', event: 'Independent — product & platform engineering' },
    { year: '2023', event: 'Senior engineer, realtime collaboration team' },
    { year: '2020', event: 'Frontend engineer, design systems' },
    { year: '2018', event: 'First commit, first startup' },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.background}>
        <img alt="" className={styles.bgPhoto} src="https://www.gstatic.com/labs-code/stitch/stitch-placeholder-300x300.svg" />
        <div className={styles.bgSheen}></div>
        <div className={styles.bgGradient}></div>
      </div>

      <div className={styles.content}>
        <nav className={styles.nav}>
          <a className={styles.navBrand} href="hero.html">
            <span className={styles.navLogo}>
              <span className={styles.navLogoText}>s/</span>
            </span>
            <span className={styles.navText}>sugi<span className={styles.navDomain}>.dev</span></span>
          </a>
          <div className={styles.navActions}>
            <div className={styles.navLinks}>
              <span className={styles.navLinkGroup}>
                <a className={styles.navLink} href="hero.html">Home</a>
                <a className={styles.navLink} href="services.html">Services</a>
                <a className={styles.navLink} href="work.html">Work</a>
                <a className={styles.navLinkActive} href="about.html">About</a>
              </span>
            </div>
            <a className={styles.navButton} href="contact.html">
              <span className={styles.navButtonContent}>
                <span className="material-symbols-outlined">mail</span>
                Get in touch
              </span>
            </a>
          </div>
        </nav>

        <main className={styles.main}>
          <div className={styles.imageColumn}>
            <img alt="Workspace" className={styles.workspaceImage} src="https://www.gstatic.com/labs-code/stitch/stitch-placeholder-300x300.svg" />
            <div className={styles.imageGradient}></div>
            <div className={styles.imageContent}>
              <p className={styles.imageLabel}>Based in</p>
              <p className={styles.imageLocation}>Tokyo, Japan</p>
              <p className={styles.imageTimezone}>Working across timezones</p>
            </div>
          </div>

          <div className={styles.aboutColumn}>
            <div className={styles.aboutContent}>
              <p className={styles.aboutLabel}>About</p>
              <h1 className={styles.aboutTitle}>
                I build software that feels <span className={styles.aboutHighlight}>calm and quick.</span>
              </h1>
              <p className={styles.aboutDescription}>
                I've spent the last six years shipping products across startups and studios — equally at home in a design file and a terminal. I care about the details users never notice: the frame that never drops, the state that never gets stuck, the API that just makes sense.
              </p>
              <div className={styles.skillsContainer}>
                {skills.map((skill, index) => (
                  <span key={index} className={styles.skillTag}>{skill}</span>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.timelineColumn}>
            <div className={styles.timelineContent}>
              <p className={styles.timelineLabel}>Timeline</p>
              <div className={styles.timelineItems}>
                {timeline.map((item, index) => (
                  <div key={index} className={styles.timelineItem}>
                    <span className={styles.timelineYear}>{item.year}</span>
                    <span className={styles.timelineEvent}>{item.event}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>

        <p className={styles.footer}>© 2026 sugi.dev — built at 60fps.</p>
      </div>
    </div>
  );
};

export default AboutPage;
