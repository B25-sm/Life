'use client';

import React from 'react';
import styles from '@/styles/financeStyling/PaymentMethods.module.css';

const PaymentMethods = () => {
  const paymentMethods = [
    {
      id: 1,
      image: "https://lifeionizers.com/cdn/shop/files/credit_card.png?v=1742684810&width=700",
      srcSet: "https://lifeionizers.com/cdn/shop/files/credit_card.png?v=1742684810&width=160 128w",
      sizes: "(min-width: 1388px) calc((1260px - 48px) / 3), (min-width: 1280px) calc((100vw - 176px) / 3), (min-width: 769px) calc((100vw - 112px) / 3), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)",
      alt: "credit card",
      title: "All major credit & debit cards",
      width: 160,
      height: 160
    },
    {
      id: 2,
      image: "https://lifeionizers.com/cdn/shop/files/BreadPay.png?v=1742685047&width=700",
      srcSet: "https://lifeionizers.com/cdn/shop/files/BreadPay.png?v=1742685047&width=160 128w",
      sizes: "(min-width: 1388px) calc((1260px - 48px) / 3), (min-width: 1280px) calc((100vw - 176px) / 3), (min-width: 769px) calc((100vw - 112px) / 3), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)",
      alt: "BreadPay",
      title: "Bread Pay™ Financing (Flexible payment plans)",
      width: 160,
      height: 160
    },
    {
      id: 3,
      image: "https://lifeionizers.com/cdn/shop/files/paypal.png?v=1742684809&width=700",
      srcSet: "https://lifeionizers.com/cdn/shop/files/paypal.png?v=1742684809&width=160 128w",
      sizes: "(min-width: 1388px) calc((1260px - 48px) / 3), (min-width: 1280px) calc((100vw - 176px) / 3), (min-width: 769px) calc((100vw - 112px) / 3), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)",
      alt: "paypal",
      title: "PayPal",
      width: 160,
      height: 160
    },
    {
      id: 4,
      image: "https://lifeionizers.com/cdn/shop/files/bank_transfer.png?v=1742684809&width=700",
      srcSet: "https://lifeionizers.com/cdn/shop/files/bank_transfer.png?v=1742684809&width=160 128w",
      sizes: "(min-width: 1388px) calc((1260px - 48px) / 3), (min-width: 1280px) calc((100vw - 176px) / 3), (min-width: 769px) calc((100vw - 112px) / 3), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)",
      alt: "bank transfer",
      title: "Bank Transfers",
      width: 160,
      height: 160
    }
  ];

  return (
    <div className={styles.paymentMethodsSection}>
      <div className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionHeading}>Payment Methods & Financing Availability</h2>
          </div>
        </div>
        <div className={styles.paymentGrid}>
          {paymentMethods.map((method) => (
            <div key={method.id} className={styles.paymentItem}>
              <div className={styles.card}>
                <div className={styles.cardMedia}>
                  <img
                    srcSet={method.srcSet}
                    sizes={method.sizes}
                    src={method.image}
                    className={styles.paymentImage}
                    style={{ objectPosition: '50.0% 50.0%' }}
                    loading="lazy"
                    width={method.width}
                    height={method.height}
                    alt={method.alt}
                  />
                </div>
                <div className={styles.cardInfo}>
                  <h3 className={styles.cardTitle}>{method.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PaymentMethods;