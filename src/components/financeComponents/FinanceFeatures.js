'use client';

import React from 'react';
import styles from '@/styles/financeStyling/FinanceFeatures.module.css';

const FinanceFeatures = () => {
  const features = [
    {
      id: 1,
      title: "Affordable Monthly Plans",
      description: "Buy now and pay for your purchase over time at competitive interest rates."
    },
    {
      id: 2,
      title: "0% APR Available",
      description: "Our Tier 1 Credit Applications are eligible for 0% \"Same As Cash\" Financing."
    },
    {
      id: 3,
      title: "No Prepayment Penalties",
      description: "Pay for your purchase with monthly payments and prepay at any time without penalty."
    },
    {
      id: 4,
      title: "Easy Application",
      description: "Get a decision in seconds with no obligation. Check your rate without credit impact. Safe, encrypted data."
    }
  ];

  return (
    <div className={styles.richTextSection}>
      <div className={styles.section}>
        <div className={styles.container}>
          <div className={styles.maxWidthTextLarge}>
            <div className={styles.sectionContent}>
              {features.map((feature) => (
                <div key={feature.id} className={styles.featureItem}>
                  <h3 className={styles.featureTitle}>✔️ {feature.title}</h3>
                  <p className={styles.featureDescription}>{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinanceFeatures;