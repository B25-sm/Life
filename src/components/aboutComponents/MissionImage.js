'use client';

import React from 'react';
import styles from '@/styles/AboutStyles/MissionImage.module.css';

const MissionImage = () => {
  return (
    <div className={styles.multiColumnSection}>
      <div className={styles.section}>
        <div className={styles.container}>
          <ul className={styles.imageGrid} role="list">
            <li className={styles.multiColumn}>
              <div className={styles.card}>
                <div className={styles.cardMedia}>
                  <img
                    srcSet="https://lifeionizers.com/cdn/shop/files/5_star_life_ionizer.jpg?v=1741816869&width=575 460w"
                    sizes="(min-width: 1388px) calc((1260px - 24px) / 2), (min-width: 1280px) calc((100vw - 152px) / 2), (min-width: 769px) calc((100vw - 88px) / 2), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)"
                    src="https://lifeionizers.com/cdn/shop/files/5_star_life_ionizer.jpg?v=1741816869&width=700"
                    className={styles.image}
                    style={{ objectPosition: '50.0% 50.0%' }}
                    loading="lazy"
                    width="575"
                    height="284"
                    alt="5 star life ionizer"
                  />
                </div>
                <div className={styles.cardInfo}></div>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default MissionImage;