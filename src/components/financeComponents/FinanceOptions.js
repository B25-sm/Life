'use client';

import React, { useState } from 'react';
import styles from '@/styles/financeStyling/FinanceOptions.module.css';

const FinanceOptions = () => {

  const financeOptions = [
    {
      id: 1,
      title: '0% APR "Same As Cash" Financing (For Tier 1 Credit Buyers)',
      description: [
        '✔ Interest-Free Payments – Pay over time with zero added interest',
        '✔ Fixed Monthly Installments – No hidden fees or extra charges',
        '✔ Best for: Buyers with excellent credit looking to maximize savings'
      ],
      popupId: 'popup-1'
    },
    {
      id: 2,
      title: 'Low APR Financing (For Good-to-Fair Credit Buyers)',
      description: [
        '✔ Competitive interest rates based on your credit score',
        '✔ Flexible repayment periods to match your financial needs',
        '✔ Best for: Buyers with good credit who want lower monthly payments'
      ],
      popupId: 'popup-2'
    },
    {
      id: 3,
      title: 'Extended Payment Plans (For All Approved Applicants)',
      description: [
        '✔ Longer repayment terms with manageable monthly payments',
        '✔ Best for: Customers looking for maximum affordability and flexibility'
      ],
      popupId: 'popup-3'
    }
  ];

  return (
    <div className={styles.financeOptionsSection}>
      <div className={styles.section}>
        <div className={styles.container}>
          <div className={styles.multiColumnGrid}>
            {financeOptions.map((option) => (
              <div key={option.id} className={styles.multiColumnItem}>
                <h3 className={styles.columnTitle}>{option.title}</h3>
                <div className={styles.columnDescription}>
                  {option.description.map((item, index) => (
                    <p key={index}>{item}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinanceOptions;