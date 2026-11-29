import React from 'react';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>FRESH INDIAN TABLE</p>
          <h1 id="hero-title" className={styles.title}>
            Good food. <span className={styles.line}>Better together.</span>
          </h1>
          <p className={styles.subtitle}>Seasonal Indian favourites, served with a warm welcome.</p>
          <a className={styles.cta} href="#register">
            Join our table
          </a>
        </div>
        <img
          className={styles.image}
          src="/assets/hero.svg"
          width="640"
          height="400"
          alt="A plate of paneer tikka with greens, chutneys and rice on a cream table"
          fetchPriority="high"
        />
      </div>
    </section>
  );
}
