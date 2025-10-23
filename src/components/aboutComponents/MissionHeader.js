'use client';

import React from 'react';
import styles from '@/styles/AboutStyles/MissionHeader.module.css';

const MissionHeader = () => {
  return (
    <div className={styles.richTextSection}>
      <div className={styles.section}>
        <div className={styles.container}>
          <div className={styles.maxWidthTextOverlay}>
            <h1 className={styles.sectionHeading}>
              <span className={styles.containedHeading}>Our Mission</span>
            </h1>
            <div className={styles.sectionContent}>
              <p>Our mission is to be the leader in the international health water industry by creating and delivering beneficial products that exceed customer expectations while ensuring a balanced and caring culture. What do we value most?</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MissionHeader;