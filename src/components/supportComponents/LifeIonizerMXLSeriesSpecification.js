'use client';

import React from 'react';
import styles from '@/styles/supportStyles/LifeIonizerMXLSeriesSpecification.module.css';

const LifeIonizerMXLSeries = () => {
  const specSheets = [
    {
      id: '1',
      title: 'Life Ionizer MXL-5 Water Ionizer Spec Sheet',
      url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/LIFE+MXL-5+cut+sheet.pdf',
      type: 'PDF'
    },
    {
      id: '2',
      title: 'Life Ionizer MXL-7 Water Ionizer Spec Sheet',
      url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/LIFE+MXL-7+cut+sheet.pdf',
      type: 'PDF'
    },
    {
      id: '3',
      title: 'Life Ionizer MXL-9 Water Ionizer Spec Sheet',
      url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/LIFE+MXL-9+cut+sheet.pdf',
      type: 'PDF'
    },
    {
      id: '4',
      title: 'Life Ionizer MXL-11 Water Ionizer Spec Sheet',
      url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/LIFE+MXL-11+cut+sheet.pdf',
      type: 'PDF'
    },
    {
      id: '5',
      title: 'Life Ionizer MXL-13 Water Ionizer Spec Sheet',
      url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/LIFE+MXL-13+cut+sheet.pdf',
      type: 'PDF'
    },
    {
      id: '6',
      title: 'Life Ionizer MXL-15 Water Ionizer Spec Sheet',
      url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/LIFE+MXL-15+cut+sheet.pdf',
      type: 'PDF'
    },
    {
      id: '7',
      title: 'Life MXL Series Faucet Conversion Kit Spec Sheet',
      url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/NG+M-XL+Faucet+Specs.pdf',
      type: 'PDF'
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
                <span className={styles.containedHeading}>Life Ionizer MXL Series Specification Sheets</span>
              </h2>
              <div className={styles.sectionContent}>
                <p className={styles.description}>
                  If you need specifics, we have them. In each spec sheet you&apos;ll find a detailed breakdown of measurements, technologies, and more.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Media with Text Section */}
      <div className={styles.mediaWithTextSection}>
        <div className={styles.section}>
          <div className={styles.container}>
            <div className={styles.mediaWithText}>
              <div className={styles.mediaWithTextMedia}>
                <div className={styles.media}>
                  <img
                    src="https://lifeionizers.com/cdn/shop/files/counter-undercounter-choose.jpg?v=1741647271&width=536"
                    alt="counter undercounter choose"
                    width={678}
                    height={495}
                    className={styles.image}
                    loading="lazy"
                  />
                </div>
              </div>
              <div className={styles.mediaWithTextText}>
                <div className={styles.textContent}>
                  <div className={styles.specList}>
                    {specSheets.map((sheet) => (
                      <div key={sheet.id} className={styles.specItem}>
                        <a
                          href={sheet.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.specLink}
                        >
                          <span className={styles.underlined}>
                            <strong>{sheet.title}</strong>
                          </span>
                        </a>
                        <strong className={styles.fileType}>| {sheet.type}</strong>
                      </div>
                    ))}
                  </div>
                  <div className={styles.buttonSection}>
                    <a
                      href="#"
                      className={styles.primaryButton}
                    >
                      🗨 Live chat with a support specialist now! (M-F 7:00AM-6:00PM PST)
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LifeIonizerMXLSeries;