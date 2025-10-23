'use client';

import React from 'react';
import styles from '@/styles/AboutStyles/TodaySection.module.css';

const TodaySection = () => {
  return (
    <div className={styles.richTextSection}>
      <div className={styles.section}>
        <div className={styles.container}>
          <div className={styles.maxWidthTextOverlay}>
            <h2 className={styles.sectionHeading}>
              <span className={styles.containedHeading}>Today</span>
            </h2>
            <div className={styles.sectionContent}>
              <p>Life Ionizers continues to innovate with the first 15 plate water ionizer, UV light, whole house system with hydrogen capabilities and more. Stay tuned for what is next!</p>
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

export default TodaySection;