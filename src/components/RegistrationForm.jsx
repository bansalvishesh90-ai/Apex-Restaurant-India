import React, { useRef, useState } from 'react';
import styles from './RegistrationForm.module.css';

const locations = ['Bengaluru', 'Hyderabad', 'Pune'];
const emailShape = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const successMessage = 'Thanks! Your interest has been registered locally.';

const emptyValues = { name: '', email: '', location: '', consent: false };

function validate(values) {
  const errors = {};
  const name = values.name.trim();
  if (!name) {
    errors.name = 'Enter your full name.';
  } else if (name.length < 2 || name.length > 80) {
    errors.name = 'Full name must be between 2 and 80 characters.';
  }
  const email = values.email.trim();
  if (!email) {
    errors.email = 'Enter your email address.';
  } else if (!emailShape.test(email)) {
    errors.email = 'Enter a valid email address, for example name@example.com.';
  }
  if (!values.location) {
    errors.location = 'Choose a preferred location.';
  }
  if (!values.consent) {
    errors.consent = 'Please agree to receive menu updates.';
  }
  return errors;
}

const fieldOrder = ['name', 'email', 'location', 'consent'];

export default function RegistrationForm() {
  const [values, setValues] = useState(emptyValues);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const refs = {
    name: useRef(null),
    email: useRef(null),
    location: useRef(null),
    consent: useRef(null),
  };

  const update = (field, value) => {
    const next = { ...values, [field]: value };
    setValues(next);
    setSuccess(false);
    if (errors[field]) {
      const fresh = validate(next);
      setErrors((current) => {
        const copy = { ...current };
        if (fresh[field]) {
          copy[field] = fresh[field];
        } else {
          delete copy[field];
        }
        return copy;
      });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setSuccess(false);
      const first = fieldOrder.find((field) => found[field]);
      refs[first].current?.focus();
      return;
    }
    setValues(emptyValues);
    setSuccess(true);
  };

  return (
    <section id="register" className={styles.section} aria-labelledby="register-title">
      <div className={styles.inner}>
        <div className={styles.panel}>
          <h2 id="register-title" className={styles.title}>
            Join our table
          </h2>
          <p className={styles.subtitle}>Get seasonal menu updates.</p>
          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <div className={styles.fields}>
              <div className={styles.field}>
                <label htmlFor="reg-name" className={styles.label}>
                  Full name
                </label>
                <input
                  id="reg-name"
                  ref={refs.name}
                  className={styles.control}
                  type="text"
                  name="name"
                  autoComplete="name"
                  value={values.name}
                  onChange={(event) => update('name', event.target.value)}
                  aria-required="true"
                  aria-invalid={errors.name ? 'true' : 'false'}
                  aria-describedby={errors.name ? 'reg-name-error' : undefined}
                />
                {errors.name && (
                  <p id="reg-name-error" className={styles.error} role="alert">
                    {errors.name}
                  </p>
                )}
              </div>
              <div className={styles.field}>
                <label htmlFor="reg-email" className={styles.label}>
                  Email address
                </label>
                <input
                  id="reg-email"
                  ref={refs.email}
                  className={styles.control}
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={(event) => update('email', event.target.value)}
                  aria-required="true"
                  aria-invalid={errors.email ? 'true' : 'false'}
                  aria-describedby={errors.email ? 'reg-email-error' : undefined}
                />
                {errors.email && (
                  <p id="reg-email-error" className={styles.error} role="alert">
                    {errors.email}
                  </p>
                )}
              </div>
              <div className={styles.field}>
                <label htmlFor="reg-location" className={styles.label}>
                  Preferred location
                </label>
                <select
                  id="reg-location"
                  ref={refs.location}
                  className={styles.control}
                  name="location"
                  value={values.location}
                  onChange={(event) => update('location', event.target.value)}
                  aria-required="true"
                  aria-invalid={errors.location ? 'true' : 'false'}
                  aria-describedby={errors.location ? 'reg-location-error' : undefined}
                >
                  <option value="">Select a location</option>
                  {locations.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
                {errors.location && (
                  <p id="reg-location-error" className={styles.error} role="alert">
                    {errors.location}
                  </p>
                )}
              </div>
            </div>
            <div className={styles.consent}>
              <div className={styles.consentRow}>
                <input
                  id="reg-consent"
                  ref={refs.consent}
                  className={styles.checkbox}
                  type="checkbox"
                  name="consent"
                  checked={values.consent}
                  onChange={(event) => update('consent', event.target.checked)}
                  aria-required="true"
                  aria-invalid={errors.consent ? 'true' : 'false'}
                  aria-describedby={errors.consent ? 'reg-consent-error' : undefined}
                />
                <label htmlFor="reg-consent" className={styles.consentLabel}>
                  I agree to receive menu updates.
                </label>
              </div>
              {errors.consent && (
                <p id="reg-consent-error" className={styles.error} role="alert">
                  {errors.consent}
                </p>
              )}
            </div>
            <button type="submit" className={styles.submit}>
              Register interest
            </button>
            <p className={styles.success} role="status" aria-live="polite">
              {success ? successMessage : ''}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
