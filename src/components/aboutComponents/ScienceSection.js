'use client';

import React from 'react';
import styles from '@/styles/AboutStyles/ScienceSection.module.css';

const ScienceSection = () => {
  return (
    <div className={styles.richTextSection}>
      <div className={styles.section}>
        <div className={styles.container}>
          <div className={styles.maxWidthTextOverlay}>
            <h2 className={styles.sectionHeading}>
              <span className={styles.containedHeading}>Science-Guided Healthy Living For All.</span>
            </h2>
            <div className={styles.sectionContent}>
              <p>Experience the Life lonizer difference. We combine cutting-edge science and personalized filtration to transform your tap water into the purest, healthiest water you&apos;ve ever tasted. Engineered in the USA and meticulously crafted in our South Korean factory, each Life lonizer is built with the same care and attention to detail as if it were for our own family</p>
            </div>
            <div className={styles.buttonContainer}>
              <a className={styles.button} href="https://lifeionizers.com/pages/free-water-report">
                Get Your Free Water Report
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScienceSection;