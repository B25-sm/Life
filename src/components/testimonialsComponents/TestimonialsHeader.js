'use client';

import React from 'react';
import styles from '@/styles/testimonialsStyles/TestimonialsHeader.module.css';

const TestimonialsHeader = () => {
  return (
    <div className={styles.richTextSection}>
      <div className={styles.section}>
        <div className={styles.container}>
          <div className={styles.maxWidthTextOverlay}>
            <div className={styles.sectionBlock}>
              <h1>+600,000 SATISFIED CUSTOMERS</h1>
              <h1>AND COUNTING</h1>
              <p>★★★★★</p>
              <p>We believe in building ongoing relationships with our amazing customers. Therefore, we stay committed to providing the world&apos;s best water long after you purchase our products.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialsHeader;