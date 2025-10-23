'use client';

import React from 'react';
import styles from '@/styles/AboutStyles/VitalityVoyage.module.css';

const VitalityVoyage = () => {
  return (
    <div className={styles.multiColumnSection}>
      <div className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionHeading}>The Vitality Voyage</h2>
          </div>
        </div>
        <div className={styles.container}>
          <ul className={styles.imageGrid} role="list">
            <li className={styles.multiColumn}>
              <div className={styles.card}>
                <div className={styles.cardMedia}>
                  <img
                    srcSet="https://lifeionizers.com/cdn/shop/files/established_1996.png?v=1741013229&width=575 460w, https://lifeionizers.com/cdn/shop/files/established_1996.png?v=1741013229&width=875 700w, https://lifeionizers.com/cdn/shop/files/established_1996.png?v=1741013229&width=1075 860w"
                    sizes="(min-width: 1388px) calc((1260px - 48px) / 3), (min-width: 1280px) calc((100vw - 176px) / 3), (min-width: 769px) calc((100vw - 112px) / 3), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)"
                    src="https://lifeionizers.com/cdn/shop/files/established_1996.png?v=1741013229&width=700"
                    className={styles.image}
                    style={{ objectPosition: '50.0% 50.0%' }}
                    loading="lazy"
                    width="1075"
                    height="981"
                    alt="established 1996"
                  />
                </div>
                <div className={styles.cardInfo}>
                  <h3 className={styles.cardTitle}>A HEALTHY IDEA</h3>
                  <div className={styles.cardContent}>
                    <p>Since 1996, Life Water lonizers™ has been manufacturing and distributing water ionizers. Life lonizers™ is the longest running distributor and manufacturer of water ionizers in North America with offices all over the world.</p>
                  </div>
                </div>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default VitalityVoyage;