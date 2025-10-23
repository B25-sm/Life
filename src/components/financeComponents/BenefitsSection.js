'use client';

import React from 'react';
import styles from '@/styles/financeStyling/BenefitsSection.module.css';

const BenefitsSection = () => {
  return (
    <div className={styles.richTextSection}>
      <div className={styles.section}>
        <div className={styles.container}>
          <div className={styles.maxWidthTextLarge}>
            <div className={styles.sectionContent}>
              <h3>The Benefits of Owning a Life Ionizer</h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BenefitsSection;