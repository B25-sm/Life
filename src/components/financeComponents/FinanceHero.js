'use client';

import React from 'react';
import styles from '@/styles/financeStyling/FinanceHero.module.css';

const FinanceHero = () => {
  return (
    <div className={styles.imageBannerSection}>
      <div className={styles.section}>
        <div className={styles.imageBanner}>
          <div className={styles.imageBannerImage}>
            <img
              srcSet="https://lifeionizers.com/cdn/shop/files/LI_Finance.webp?v=1742675185&width=600 480w, https://lifeionizers.com/cdn/shop/files/LI_Finance.webp?v=1742675185&width=1225 980w, https://lifeionizers.com/cdn/shop/files/LI_Finance.webp?v=1742675185&width=1500 1200w, https://lifeionizers.com/cdn/shop/files/LI_Finance.webp?v=1742675185&width=1750 1400w, https://lifeionizers.com/cdn/shop/files/LI_Finance.webp?v=1742675185&width=2000 1600w, https://lifeionizers.com/cdn/shop/files/LI_Finance.webp?v=1742675185&width=2400 1920w"
              src="https://lifeionizers.com/cdn/shop/files/LI_Finance.webp?v=1742675185&width=1400"
              className={styles.image}
              style={{ objectPosition: '50.0% 50.0%' }}
              loading="eager"
              width="2400"
              height="961"
              alt="LI Finance"
            />
          </div>
          <div className={styles.container}>
            <div className={styles.textOverlay}>
              <h1 className={styles.heading}>Pay Over Time</h1>
              <div className={styles.content}>
                <p>
                  Through <strong>Bread Pay™</strong>, we offer easy and affordable financing options so you can pay for your purchase over time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinanceHero;