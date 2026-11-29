import React, { useEffect, useRef, useState } from 'react';
import styles from './Header.module.css';

const links = [
  { label: 'Menu', href: '#menu' },
  { label: 'Register', href: '#register' },
  { label: 'About', href: '#about' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    const query = window.matchMedia('(min-width: 720px)');
    const onChange = (event) => {
      if (event.matches) setOpen(false);
    };
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <a className={styles.brand} href="#top" onClick={() => setOpen(false)}>
          <img src="/assets/logo.svg" width="44" height="44" alt="Apex Restaurant logo" />
          <span>APEX RESTAURANT</span>
        </a>
        <button
          ref={buttonRef}
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="primary-navigation"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          <span aria-hidden="true">{open ? '✕' : '☰'}</span>
        </button>
        <nav
          id="primary-navigation"
          aria-label="Primary"
          className={`${styles.nav} ${open ? styles.navOpen : ''}`}
        >
          <ul className={styles.list}>
            {links.map((link) => (
              <li key={link.href}>
                <a className={styles.link} href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
