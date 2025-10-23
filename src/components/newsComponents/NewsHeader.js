'use client';

import React from 'react';
import styles from '@/styles/newsStyling/NewsHeader.module.css';

const NewsHeader = () => {
  return (
    <div className={styles.richTextSection}>
      <div className={styles.section}>
        <div className={styles.container}>
          <div className={styles.maxWidthTextOverlay}>
            <div className={styles.sectionBlock}>
              <h1>Latest News</h1>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsHeader;