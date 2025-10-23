'use client';

import React from 'react';
import styles from '@/styles/HealthCareProfessionalsStyles/HealthCareProfessionalsHeader.module.css';

const HealthCareProfessionalsHeader = () => {
  return (
    <div className={styles.richTextSection}>
      <div className={styles.section}>
        <div className={styles.container}>
          <div className={styles.maxWidthTextLarge}>
            <h1 className={styles.sectionHeading}>
              <span className={styles.containedHeading}>Life Ionizer Reviews - Health Care Professionals</span>
            </h1>
            <div className={styles.sectionBlock}>
              <p>What will your Life Ionizer review and testimonial be?  Discover what makes Life Ionizers the top water ionizer on the market with reviews from athletes, celebrities, doctors, customers and more. With over 20 years of experience in the water ionizer industry, you can count on benefiting from alkaline ionized water for years to come. Call now and become one of our happy reviewers today!  </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HealthCareProfessionalsHeader;