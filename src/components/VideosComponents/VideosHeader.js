'use client';

import React from 'react';
import styles from '@/styles/videoStyles/VideosHeader.module.css';

const VideosHeader = () => {
  return (
    <div className={styles.richTextSection}>
      <div className={styles.section}>
        <div className={styles.container}>
          <div className={styles.maxWidthTextLarge}>
            <h1 className={styles.sectionHeading}>
              <span className={styles.containedHeading}>Life Ionizer Videos: Products, Testimonials, Studies & more.</span>
            </h1>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideosHeader;