'use client';

import React from 'react';
import styles from '@/styles/supportStyles/OtherLifeIonizerProductManuals.module.css';

const OtherLifeIonizerProductManuals = () => {
  const manualCategories = [
    {
      id: '1',
      title: 'Next Generation \'X\' Series Ionizers',
      manuals: [
        {
          id: '1',
          title: 'Life Next Generation M5 \'X\' User Manual',
          url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/LIFE-M5-X-NG-manual.pdf',
          type: 'PDF'
        },
        {
          id: '2',
          title: 'Life Next Generation M7 \'X\' User Manual',
          url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/LIFE-M7-X-M7-X-UC-NG-manual-7-7-17.pdf',
          type: 'PDF'
        },
        {
          id: '3',
          title: 'Life Next Generation M9 \'X\' User Manual',
          url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/LIFE-M9-X-M9-X-UC-NG-manual-7-7-17.pdf',
          type: 'PDF'
        },
        {
          id: '4',
          title: 'Life Next Generation M11 \'X\' User Manual',
          url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/LIFE-M11-X-M11-X-UC-NG-manual-7-7-17.pdf',
          type: 'PDF'
        },
        {
          id: '5',
          title: 'Life Next Generation M13 \'X\' User Manual',
          url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/LIFE-M13-X-M13-X-UC-NG-manual-7-7-17.pdf',
          type: 'PDF'
        }
      ],
      subCategory: {
        title: 'Next Generation Series Ionizers',
        manuals: [
          {
            id: '6',
            title: 'Life Next Generation M5 User Manual',
            url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/M5-NG-manual-4-26-16.pdf',
            type: 'PDF'
          },
          {
            id: '7',
            title: 'Life Next Generation M7 User Manual',
            url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/M7-M7-UC-NG-manual-4-26-16.pdf',
            type: 'PDF'
          },
          {
            id: '8',
            title: 'Life Next Generation M9 User Manual',
            url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/M9-M9-UC-NG-manual-4-26-16.pdf',
            type: 'PDF'
          },
          {
            id: '9',
            title: 'Life Next Generation M11 User Manual',
            url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/M11-M11-UC-NG-manual-4-26-16.pdf',
            type: 'PDF'
          },
          {
            id: '10',
            title: 'Life Next Generation M13 User Manual',
            url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/M13-M13-UC-NG-manual-4-26-16.pdf',
            type: 'PDF'
          }
        ]
      }
    },
    {
      id: '2',
      title: 'Older Model Ionizers',
      manuals: [
        {
          id: '11',
          title: 'Life Ionizer 4000 User Manual',
          url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/LIFE_4000_User_Manual.pdf',
          type: 'PDF'
        },
        {
          id: '12',
          title: 'Life Ionizer 5100 User Manual',
          url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/LIFE_5100_user_manual.pdf',
          type: 'PDF'
        },
        {
          id: '13',
          title: 'Life Ionizer 7500 User Manual',
          url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/LIFE_7500_User_Manual.pdf',
          type: 'PDF'
        },
        {
          id: '14',
          title: 'Life Ionizer 8000 User Manual',
          url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/LIFE_8000_User_Manual.pdf',
          type: 'PDF'
        },
        {
          id: '15',
          title: 'Life Ionizer 7600 & 8100 User Manual',
          url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/7600_8100_8200+User+Manualrev.pdf',
          type: 'PDF'
        },
        {
          id: '16',
          title: 'Life Ionizer 7700 User Manual',
          url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/LIFE-7700-User-Manual5-6.pdf',
          type: 'PDF'
        },
        {
          id: '17',
          title: 'Life Ionizer 9000, 9100 & 9200 User Manual',
          url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/LIFE_9000_9100_9200_User_manual.pdf',
          type: 'PDF'
        },
        {
          id: '18',
          title: 'Life Ionizer M5 First Gen. User Manual',
          url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/M5_manual.pdf',
          type: 'PDF'
        },
        {
          id: '19',
          title: 'Life Ionizer M7 First Gen. User Manual',
          url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/M7_M7_UC_manual.pdf',
          type: 'PDF'
        },
        {
          id: '20',
          title: 'Life Ionizer M9 First Gen. User Manual',
          url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/M9_M9_UC_manual.pdf',
          type: 'PDF'
        }
      ]
    },
    {
      id: '3',
      title: 'Other Models & Misc.',
      manuals: [
        {
          id: '21',
          title: 'Life Ionizer Fuzion User Manual',
          url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/Life+Fuzion+manual.pdf',
          type: 'PDF'
        },
        {
          id: '22',
          title: 'Life Ionizer LC-11 User Manual',
          url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/LC11-Product-Insert.pdf',
          type: 'PDF'
        },
        {
          id: '23',
          title: 'Life Ionizer LC-30 User Manual',
          url: 'https://s3.us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/lc30.pdf',
          type: 'PDF'
        },
        {
          id: '24',
          title: 'Re-mineralization Installation User Manual',
          url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/Remineralization_Prefilter_Installation.pdf',
          type: 'PDF'
        },
        {
          id: '25',
          title: 'Dolphin Whole-Home Filtration User Manual',
          url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/Dolphin_whole_home_manual_7-31.pdf',
          type: 'PDF'
        }
      ]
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
                <span className={styles.containedHeading}>Other Life Ionizer Product Manuals</span>
              </h2>
              <div className={styles.sectionContent}>
                <p className={styles.description}>
                  A little older but definitely not outdated! Looking for a model manual besides the MXL series? Check them out below.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Multi-column Section */}
      <div className={styles.multiColumnSection}>
        <div className={styles.section}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionHeading}>Multi-column</h2>
            </div>
          </div>
          <div className={styles.carouselContainer}>
            <div className={styles.container}>
              <div className={styles.slider}>
                <div className={styles.container}>
                  <ul className={styles.sliderGrid}>
                    {manualCategories.map((category) => (
                      <li key={category.id} className={styles.multiColumn}>
                        <div className={styles.card}>
                          <div className={styles.cardInfo}>
                            <h3 className={styles.cardTitle}>{category.title}</h3>
                            <div className={styles.cardContent}>
                              <div className={styles.manualList}>
                                {category.manuals.map((manual) => (
                                  <div key={manual.id} className={styles.manualItem}>
                                    <a
                                      href={manual.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className={styles.manualLink}
                                    >
                                      <span className={styles.underlined}>
                                        <strong>{manual.title}</strong>
                                      </span>
                                    </a>
                                    <strong className={styles.fileType}>| {manual.type}</strong>
                                  </div>
                                ))}
                              </div>
                              
                              {category.subCategory && (
                                <div className={styles.subCategory}>
                                  <h5 className={styles.subCategoryTitle}>
                                    <strong>{category.subCategory.title}</strong>
                                  </h5>
                                  <div className={styles.manualList}>
                                    {category.subCategory.manuals.map((manual) => (
                                      <div key={manual.id} className={styles.manualItem}>
                                        <a
                                          href={manual.url}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className={styles.manualLink}
                                        >
                                          <span className={styles.underlined}>
                                            <strong>{manual.title}</strong>
                                          </span>
                                        </a>
                                        <strong className={styles.fileType}>| {manual.type}</strong>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OtherLifeIonizerProductManuals;