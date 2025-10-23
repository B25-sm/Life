'use client';

import React, { useState } from 'react';
import styles from '@/styles/ContactStyling/NewsletterSignup.module.css';

const NewsletterSignup = () => {
  const [email, setEmail] = useState('');

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    // Handle newsletter signup logic here
    console.log('Newsletter signup:', email);
    setEmail('');
  };

  return (
    <div className={styles.newsletterSection}>
      <div className={styles.section}>
        <div className={styles.container}>
          <div className={styles.content}>
            <h2 className={styles.heading}>Sign up to our Newsletter</h2>
            <div className={styles.description}>
              <p>Be the first to know about new collections and exclusive offers.</p>
            </div>
            <div className={styles.formContainer}>
              <form 
                method="post" 
                action="/contact#template--25503188549920__newsletter-signup_form" 
                id="template--25503188549920__newsletter-signup_form" 
                acceptCharset="UTF-8" 
                className={styles.form}
                onSubmit={handleEmailSubmit}
              >
                <input type="hidden" name="form_type" value="customer" />
                <input type="hidden" name="utf8" value="✓" />
                <input type="hidden" name="contact[tags]" value="prospect, newsletter" />
                <div className={styles.formField}>
                  <label className={styles.label} htmlFor="template--25503188549920__newsletter-signup">
                    Email
                  </label>
                  <div className={styles.inputWithButton}>
                    <input
                      type="email"
                      className={styles.input}
                      id="template--25503188549920__newsletter-signup"
                      name="contact[email]"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Your email"
                      autoComplete="email"
                      aria-required="true"
                      required
                    />
                    <button className={styles.button} type="submit">
                      <span className={styles.visuallyHidden}>Subscribe</span>
                      <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" fill="none" aria-hidden="true" focusable="false" role="presentation" className={styles.icon}>
                        <path d="M4.696 12h14.686m-7.007-7.5 7.5 7.5-7.5 7.5"/>
                      </svg>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsletterSignup;