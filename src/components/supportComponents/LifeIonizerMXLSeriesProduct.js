'use client';

import React from 'react';
import styles from '@/styles/supportStyles/LifeIonizerMXLSeriesProduct.module.css';

const LifeIonizerMXLSeriesProduct = () => {
  const manualItems = [
    {
      id: '1',
      title: 'Life MXL-5 User Manual',
      url: 'https://s3.us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/Life-MXL-5-User-Manual-11-10.pdf',
      imageUrl: 'https://cdn.shopify.com/s/files/1/0792/4026/6016/files/LifeMXL-5-ManualDownload.jpg?v=1741646050',
      alt: 'LifeMXL 5 ManualDownload'
    },
    {
      id: '2',
      title: 'Life MXL-9 User Manual',
      url: 'https://s3.us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/Life-MXL-9-User-Manual-11-10.pdf',
      imageUrl: 'https://cdn.shopify.com/s/files/1/0792/4026/6016/files/LifeMXL-9-ManualDownload.jpg?v=1741646050',
      alt: 'LifeMXL 9 ManualDownload'
    },
    {
      id: '3',
      title: 'Life MXL-13 User Manual',
      url: 'https://s3.us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/Life-MXL-13-User-Manual-11-10.pdf',
      imageUrl: 'https://cdn.shopify.com/s/files/1/0792/4026/6016/files/LifeMXL-13-ManualDownload.jpg?v=1741646049',
      alt: 'LifeMXL 13 ManualDownload'
    },
    {
      id: '4',
      title: 'Life MXL-7 User Manual',
      url: 'https://s3.us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/Life-MXL-7-User-Manual-11-10.pdf',
      imageUrl: 'https://cdn.shopify.com/s/files/1/0792/4026/6016/files/LifeMXL-7-ManualDownload.jpg?v=1741646050',
      alt: 'LifeMXL 7 ManualDownload'
    },
    {
      id: '5',
      title: 'Life MXL-11 User Manual',
      url: 'https://s3.us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/Life-MXL-11-User-Manual-11-10.pdf',
      imageUrl: 'https://cdn.shopify.com/s/files/1/0792/4026/6016/files/LifeMXL-11-ManualDownload.jpg?v=1741646050',
      alt: 'LifeMXL 11 ManualDownload'
    },
    {
      id: '6',
      title: 'Life MXL-15 User Manual',
      url: 'https://s3.us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/Life-MXL-15-User-Manual-11-10.pdf',
      imageUrl: 'https://cdn.shopify.com/s/files/1/0792/4026/6016/files/LifeMXL-15-ManualDownload.jpg?v=1741646050',
      alt: 'LifeMXL 15 ManualDownload'
    }
  ];

  return (
    <div>
      {/* Header Section */}
      <div className={styles.richTextSection}>
        <div className={styles.section}>
          <div className={styles.container}>
            <div className={styles.maxWidthTextLarge}>
              <h2 className={styles.sectionHeading}>
                <span className={styles.containedHeading}>Life Ionizer MXL Series Product Manuals</span>
              </h2>
              <div className={styles.sectionContent}>
                <p className={styles.description}>
                  Our new MXL series of alkaline water ionizers are some of the highest reviewed on the market today. A lot of those reviews praise the innovative technologies that come with every one of our MXL ionizers. If you have questions, our manuals have the answer. From unboxing to flowing water – we are with you every step of the way.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Image Links Section */}
      <section className={styles.customLiquidSection}>
        <div className={styles.section}>
          <div className={styles.container}>
            <section className={styles.customImgLinks}>
              {manualItems.map((item) => (
                <div key={item.id} className={styles.customImgLinks01}>
                  <a href={item.url} target="_blank" rel="noopener noreferrer">
                    <img
                      src={item.imageUrl}
                      alt={item.alt}
                      className={styles.manualImage}
                    />
                  </a>
                </div>
              ))}
            </section>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LifeIonizerMXLSeriesProduct;