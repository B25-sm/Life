'use client';

import React from 'react';
import styles from '@/styles/financeStyling/FinanceDisclaimer.module.css';

const FinanceDisclaimer = () => {
  return (
    <div className={styles.richTextSection}>
      <div className={styles.section}>
        <div className={styles.container}>
          <div className={styles.maxWidthTextLarge}>
            <div className={styles.sectionContent}>
              <p className={styles.disclaimerText}>
                *Please note, your financial institution may charge you one or more non-sufficient funds or overdraft fees if any loan payment exceeds your account&apos;s available balance. If you pay with a credit card, your credit card issuer may charge interest and/or fees. *Subject to approval of credit application. Rates range from 0% APR to 29.99% APR, resulting in, for example, 36 monthly payments of $32.26 at 9.99% APR, per $1,000 borrowed. APRs will vary depending on credit qualifications, loan amount, and term. Bread Pay™ loans are made by Comenity Capital Bank, a Bread Financial company. Bank.
              </p>
              
              <h3 className={styles.sectionTitle}>Important Financing Information</h3>
              
              <p className={styles.sectionParagraph}>
                When applying for financing through <strong>Bread Pay™</strong>, it&apos;s essential to understand the terms and conditions associated with your loan. Here&apos;s what you need to know:
              </p>
              
              <h4 className={styles.subsectionTitle}>Potential Bank Fees</h4>
              <ul className={styles.disclaimerList}>
                <li>
                  Your <strong>financial institution</strong> may charge <strong>non-sufficient funds (NSF) fees</strong> or <strong>overdraft fees</strong> if a loan payment exceeds your available balance.
                </li>
                <li>
                  Ensure you have <strong>sufficient funds</strong> in your account to avoid these additional charges.
                </li>
              </ul>
              
              <h4 className={styles.subsectionTitle}>Credit Card Payments & Fees</h4>
              <ul className={styles.disclaimerList}>
                <li>
                  If you choose to pay using a <strong>credit card</strong>, your <strong>credit card issuer</strong> may apply <strong>interest and/or fees</strong> based on their policies.
                </li>
                <li>Review your credit card terms to understand any potential costs.</li>
              </ul>
              
              <h4 className={styles.subsectionTitle}>Loan Approval & APR Range</h4>
              <ul className={styles.disclaimerList}>
                <li>
                  Financing is <strong>subject to credit approval</strong> and a completed credit application.
                </li>
                <li>
                  APRs range from <strong>0% to 29.99%</strong>, depending on your creditworthiness, loan amount, and repayment term.
                </li>
                <li>
                  Example: A <strong>$1,000 loan</strong> at <strong>9.99% APR</strong> would result in <strong>36 monthly payments of $32.26</strong>.
                </li>
              </ul>
              
              <h4 className={styles.subsectionTitle}>Loan Provider Details</h4>
              <ul className={styles.disclaimerList}>
                <li>
                  <strong>Bread Pay™ loans</strong> are provided by <strong>Comenity Capital Bank</strong>, a division of <strong>Bread Financial</strong>.
                </li>
                <li>Loan terms, conditions, and interest rates may vary based on individual qualifications.</li>
              </ul>
              
              <p className={styles.finalParagraph}>
                Before proceeding with financing, we recommend reviewing your <strong>financial situation</strong> and loan terms carefully to make an informed decision.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinanceDisclaimer;