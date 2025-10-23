'use client';

import React from 'react';
import styles from '@/styles/financeStyling/FinanceInfo.module.css';

const FinanceInfo = () => {
  return (
    <div className={styles.richTextSection}>
      <div className={styles.section}>
        <div className={styles.container}>
          <div className={styles.maxWidthTextLarge}>
            <div className={styles.sectionContent}>
              <h3>✔️ Make Alkaline Water Affordable for Your Home</h3>
              <h4>
                At <strong>Life Ionizers</strong>, we believe <strong>clean, alkaline water</strong> should be accessible to everyone. We understand that a <strong>high-quality water ionizer</strong> is an investment in your health, and we want to make it as easy as possible for you to afford it.
              </h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinanceInfo;