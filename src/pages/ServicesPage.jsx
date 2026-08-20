import React from 'react';
import styles from '../styles/ServicesPage.module.css';
import {Globe as Boxes, Globe as Component, Globe as Gauge, Globe as Zap, Globe as ArrowUpRight, Mail} from 'lucide-react';

const services = [
  {
    id: 1,
    icon: <Boxes className="h-4 w-4 text-white/70" />,
    title: "Product engineering",
    description: "Full-stack web apps built end to end, from data model to pixel."
  },
  {
    id: 2,
    icon: <Component className="h-4 w-4 text-white/70" />,
    title: "Design systems",
    description: "Component libraries and tokens teams actually keep using."
  },
  {
    id: 3,
    icon: <Gauge className="h-4 w-4 text-white/70" />,
    title: "Performance audits",
    description: "Find what's slow, fix it, and prove the win with numbers."
  },
  {
    id: 4,
    icon: <Zap className="h-4 w-4 text-white/70" />,
    title: "Prototyping",
    description: "Validate ideas fast with real, interactive code — not slides."
  }
];

export default function ServicesPage() {
  return (
    <div className={styles.container}>
      <div className={styles.background}>
        <img alt="" className={styles.bgPhoto} src="https://www.gstatic.com/labs-code/stitch/stitch-placeholder-300x300.svg" />
        <div className={styles.bgSheen}></div>
        <div className={styles.bgGradient}></div>
      </div>
      <div className={styles.content}>
        <nav className={styles.nav}>
          <a className={styles.logo} href="hero.html">
            <span className={styles.logoIcon}>
              <span className={styles.glassContent}>s/</span>
            </span>
            <span className={styles.logoText}>sugi<span className={styles.logoSuffix}>.dev</span></span>
          </a>
          <div className={styles.navActions}>
            <div className={styles.navLinks}>
              <span className={styles.glassContent}>
                <a className={styles.navLink} href="hero.html">Home</a>
                <a className={`${styles.navLink} ${styles.active}`} href="services.html">Services</a>
                <a className={styles.navLink} href="work.html">Work</a>
                <a className={styles.navLink} href="about.html">About</a>
              </span>
            </div>
            <a className={styles.contactButton} href="contact.html">
              <span className={styles.glassContent}><Mail className="h-4 w-4" />Get in touch</span>
            </a>
          </div>
        </nav>
        <main className={styles.main}>
          <div className={styles.intro}>
            <p className={styles.introLabel}>What I do</p>
            <h1 className={styles.introTitle}>Services built around <span className={styles.introItalic}>shipping.</span></h1>
            <p className={styles.introDescription}>Focused engagements, clear scope, and code your team can maintain long after I'm gone.</p>
          </div>
          <div className={styles.servicesGrid}>
            {services.map(service => (
              <a key={service.id} className={styles.serviceCard} href="contact.html">
                <span className={styles.glassContent}>
                  <span className={styles.serviceNumber}>0{service.id}</span>
                  <span className={styles.serviceContent}>
                    <span className={styles.serviceHeader}>
                      {service.icon}
                      <span className={styles.serviceTitle}>{service.title}</span>
                    </span>
                    <span className={styles.serviceDescription}>{service.description}</span>
                  </span>
                  <ArrowUpRight className="mt-1 h-4 w-4 flex-none text-white/40" />
                </span>
              </a>
            ))}
          </div>
        </main>
        <p className={styles.footer}>© 2026 sugi.dev — built at 60fps.</p>
      </div>
    </div>
  );
}
