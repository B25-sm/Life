'use client';

import React from 'react';
import styles from '@/styles/supportStyles/WhatCanWeHelpYou.module.css';

const WhatCanWeHelpYou = () => {
  const helpItems = [
    {
      id: '1',
      title: 'Quick Installation Guide',
      imageUrl: 'https://cdn.shopify.com/s/files/1/0792/4026/6016/files/Quick_Install_Guides.jpg?v=1741643744',
      alt: 'Quick Install Guides',
      href: '#shopify-section-template--24440263442720__rich_text_eYiWLt'
    },
    {
      id: '2',
      title: 'Water Ionizers Manuals',
      imageUrl: 'https://cdn.shopify.com/s/files/1/0792/4026/6016/files/Quick_Install_Guides.jpg?v=1741643744',
      alt: 'Quick Install Guides',
      href: '#shopify-section-template--24440263442720__rich_text_87cqP3'
    },
    {
      id: '3',
      title: 'Product Spec Sheets',
      imageUrl: 'https://cdn.shopify.com/s/files/1/0792/4026/6016/files/Product_Spec_Sheets.jpg?v=1741643744',
      alt: 'Product Spec Sheets',
      href: '#shopify-section-template--24440263442720__rich_text_MNpVjX'
    },
    {
      id: '4',
      title: 'Installation Videos',
      imageUrl: 'https://cdn.shopify.com/s/files/1/0792/4026/6016/files/Installation_Videos.jpg?v=1741643744',
      alt: 'Installation Videos',
      href: '#shopify-section-template--24440263442720__rich_text_kVEzVH'
    }
  ];

  return (
    <section className={styles.customLiquidSection}>
      <div className={styles.section}>
        <div className={styles.container}>
          <h1 className={styles.fontSty}>What Can We Help You</h1>
          <section className={styles.customImgLink}>
            {helpItems.map((item) => (
              <div key={item.id} className={styles.customImgLink01}>
                <a href={item.href}>
                  <img
                    src={item.imageUrl}
                    alt={item.alt}
                    className={styles.helpImage}
                  />
                </a>
                <h5 className={styles.helpTitle}>
                  {item.title}
                </h5>
              </div>
            ))}
          </section>
        </div>
      </div>
    </section>
  );
};

export default WhatCanWeHelpYou;