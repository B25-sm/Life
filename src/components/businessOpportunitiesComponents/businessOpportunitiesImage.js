'use client';

import React from 'react';
import styles from '@/styles/businessOpportunitiesStyling/businessOpportunitiesImageStyle.module.css';

const BusinessOpportunitiesImages = () => {
  const imageItems = [
    {
      id: 1,
      src: 'https://lifeionizers.com/cdn/shop/files/happy-professional-people.webp?v=1741886354&width=700',
      srcSet: 'https://lifeionizers.com/cdn/shop/files/happy-professional-people.webp?v=1741886354&width=575 460w, https://lifeionizers.com/cdn/shop/files/happy-professional-people.webp?v=1741886354&width=875 700w',
      sizes: '(min-width: 1388px) calc((1260px - 24px) / 2), (min-width: 1280px) calc((100vw - 152px) / 2), (min-width: 769px) calc((100vw - 88px) / 2), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)',
      alt: 'happy-professional-people',
      width: 875,
      height: 493
    },
    {
      id: 2,
      src: 'https://lifeionizers.com/cdn/shop/files/business-opportunity-lifeionizers.png?v=1741886422&width=700',
      srcSet: 'https://lifeionizers.com/cdn/shop/files/business-opportunity-lifeionizers.png?v=1741886422&width=575 460w, https://lifeionizers.com/cdn/shop/files/business-opportunity-lifeionizers.png?v=1741886422&width=875 700w',
      sizes: '(min-width: 1388px) calc((1260px - 24px) / 2), (min-width: 1280px) calc((100vw - 152px) / 2), (min-width: 769px) calc((100vw - 88px) / 2), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)',
      alt: 'business opportunity lifeionizers',
      width: 875,
      height: 618
    }
  ];

  return (
    <div className={styles.multiColumnSection}>
      <div className={styles.container}>
        <ul className={styles.imageGrid} role="list">
          {imageItems.map((item, index) => (
            <li 
              key={item.id} 
              className={styles.multiColumn}
              style={{ animationDelay: `${0.07 + (index * 0.07)}s` }}
            >
              <div className={styles.card}>
                <div className={styles.cardMedia}>
                  <img
                    srcSet={item.srcSet}
                    sizes={item.sizes}
                    src={item.src}
                    className={styles.image}
                    style={{ objectPosition: '50.0% 50.0%' }}
                    loading="lazy"
                    width={item.width}
                    height={item.height}
                    alt={item.alt}
                  />
                </div>
                <div className={styles.cardInfo}></div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default BusinessOpportunitiesImages;