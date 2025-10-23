'use client';

import React from 'react';
import styles from '@/styles/supportStyles/QuickInstallationGuides.module.css';

const QuickInstallationGuides = () => {
  const guideCategories = [
    {
      id: '1',
      title: 'Ionizer Install Guides',
      guides: [
        {
          id: '1',
          title: 'Counter top Ionizer Installation',
          url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/MXL-Series-Countertop-Installation-Step-By-Step.pdf',
          type: 'PDF'
        },
        {
          id: '2',
          title: 'Under Counter Ionizer Installation',
          url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/MXL-UC-Quick-Start-Installation-10-26.pdf',
          type: 'PDF'
        },
        {
          id: '3',
          title: 'LC-90 Installation',
          url: 'https://s3.us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/LC90quickstartguideinstallation.pdf',
          type: 'PDF'
        }
      ]
    },
    {
      id: '2',
      title: 'Filter Replacement Guides',
      guides: [
        {
          id: '4',
          title: 'MXL Internal Filter Replacement',
          url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/MXL-Internal-Filter-Replacement.pdf',
          type: 'PDF'
        },
        {
          id: '5',
          title: 'MXL Citric Acid Cleaner Replacement',
          url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/MXL-Citric-Acid-Cleaner-Guide.pdf',
          type: 'PDF'
        },
        {
          id: '6',
          title: 'Citric Acid Cleaner Replacement',
          url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/images/Citric-Acid-Cleaning-Filter-Replacement-Guide.pdf',
          type: 'PDF'
        },
        {
          id: '7',
          title: 'M-Series \'X\' Internal Filter Replacement',
          url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/MX-NG-Internal-Filter-Replacement-Guide-for-website.pdf',
          type: 'PDF'
        },
        {
          id: '8',
          title: 'Next Gen. Internal Filter Replacement',
          url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/NG-Internal-Filter-Replacement-Guide-for-website.pdf',
          type: 'PDF'
        },
        {
          id: '9',
          title: 'Pre-Filter Replacement',
          url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/images/pre_filter_replacement_guide-2017rev.pdf',
          type: 'PDF'
        }
      ]
    },
    {
      id: '3',
      title: 'Other Guides',
      guides: [
        {
          id: '10',
          title: 'Counter Top Air-Gap Bypass',
          url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/air_gap_bypass_for_counter_top_installation.pdf',
          type: 'PDF'
        },
        {
          id: '11',
          title: 'MXL Counter top Air-Gap Bypass',
          url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/MXL-Air-Gap-Bypass-CT-Install-10-26.pdf',
          type: 'PDF'
        },
        {
          id: '12',
          title: 'Pitcher of Life Guide',
          url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/Pitcher-of-Life-Filter-Instructions.pdf',
          type: 'PDF'
        },
        {
          id: '13',
          title: 'Under Counter Air-Gap Bypass',
          url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/MXL-Air-Gap-Bypass-UC-Install(2)-10-26.pdf',
          type: 'PDF'
        },
        {
          id: '14',
          title: 'Under Counter Sink Hole Kit',
          url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/MXL-UC-Water-Sinklhole-Kit-10-26.pdf',
          type: 'PDF'
        },
        {
          id: '15',
          title: 'RO System Guide',
          url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/ROstepbystepguiderev.pdf',
          type: 'PDF'
        },
        {
          id: '16',
          title: 'Dolphin Whole Home Guide',
          url: 'https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/DolphinWholeHomeSystemInstallationGuide2.pdf',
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
                <span className={styles.containedHeading}>Quick Installation Guides</span>
              </h2>
              <div className={styles.sectionContent}>
                <p className={styles.description}>
                  Need a quick fix? Our quick installation guides are designed exactly for that. No matter the issue, check out our guides first – they have the answer!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Multi-column Section */}
      <div className={styles.multiColumnSection}>
        <div className={styles.section}>
          <div className={styles.carouselContainer}>
            <div className={styles.container}>
              <div className={styles.slider}>
                <div className={styles.container}>
                  <ul className={styles.sliderGrid}>
                    {guideCategories.map((category) => (
                      <li key={category.id} className={styles.multiColumn}>
                        <div className={styles.card}>
                          <div className={styles.cardInfo}>
                            <h3 className={styles.cardTitle}>{category.title}</h3>
                            <div className={styles.cardContent}>
                              <div className={styles.guideList}>
                                {category.guides.map((guide) => (
                                  <div key={guide.id} className={styles.guideItem}>
                                    <a
                                      href={guide.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className={styles.guideLink}
                                    >
                                      <span className={styles.underlined}>
                                        <strong>{guide.title}</strong>
                                      </span>
                                    </a>
                                    <strong className={styles.fileType}>| {guide.type}</strong>
                                  </div>
                                ))}
                              </div>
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

export default QuickInstallationGuides;