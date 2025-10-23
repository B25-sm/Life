'use client';

import React from 'react';
import styles from '@/styles/financeStyling/FinanceImage.module.css';

const FinanceImage = () => {
  return (
    <div className={styles.imageBannerSection}>
      <div className={styles.section}>
        <div className={styles.imageBanner}>
          <div className={styles.imageBannerImage}>
            <img
              srcSet="https://lifeionizers.com/cdn/shop/files/LI_FIn.webp?v=1742681977&width=600 480w, https://lifeionizers.com/cdn/shop/files/LI_FIn.webp?v=1742681977&width=1225 980w, https://lifeionizers.com/cdn/shop/files/LI_FIn.webp?v=1742681977&width=1500 1200w, https://lifeionizers.com/cdn/shop/files/LI_FIn.webp?v=1742681977&width=1750 1400w, https://lifeionizers.com/cdn/shop/files/LI_FIn.webp?v=1742681977&width=2000 1600w, https://lifeionizers.com/cdn/shop/files/LI_FIn.webp?v=1742681977&width=2400 1920w"
              src="https://lifeionizers.com/cdn/shop/files/LI_FIn.webp?v=1742681977&width=1400"
              className={styles.image}
              style={{ objectPosition: '50.0% 50.0%' }}
              loading="lazy"
              width="2400"
              height="961"
              alt="LI_FIn"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinanceImage;