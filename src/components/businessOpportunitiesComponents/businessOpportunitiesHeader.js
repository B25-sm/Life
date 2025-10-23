'use client';

import React from 'react';
import styles from '@/styles/businessOpportunitiesStyling/businessOpportunitiesHeaderStyle.module.css';

const BusinessOpportunitiesHeader = () => {
  return (
    <div className={styles.richTextSection}>
      <div className={styles.container}>
        <div className={styles.section}>
          <div className={styles.container}>
            <div className={styles.maxWidthTextOverlay}>
              <h1 className={styles.sectionHeading}>
                <span className={styles.containedHeading}>Find Out What it Takes to Become an Official Life Ionizer Dealer!</span>
              </h1>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessOpportunitiesHeader;