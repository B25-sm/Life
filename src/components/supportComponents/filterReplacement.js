'use client';

import React, { useState } from 'react';
import styles from '@/styles/supportStyles/FilterReplacement.module.css';

const FilterReplacement = () => {
  const [isVideoPopupOpen, setIsVideoPopupOpen] = useState(false);
  const [currentVideoUrl, setCurrentVideoUrl] = useState('');

  const videoItems = [
    {
      id: '1',
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/7c3550e1d1054ece87994ebdb3734dfb.mp4',
      thumbnailUrl: '//lifeionizers.com/cdn/shop/files/Life_M7_M9_Filters_Replacement_medium.webp?v=1741716798',
      title: 'Life M7 M9 Filters Replacement',
      description: 'Step-by-step guide for replacing filters in Life M7 and M9 ionizers'
    },
    {
      id: '2',
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/e61b3b51cac6448f8c583c4fbbd84284.mp4',
      thumbnailUrl: '//lifeionizers.com/cdn/shop/files/Life_Pre-Filter_Replacement_medium.webp?v=1741716798',
      title: 'Life Pre-Filter Replacement',
      description: 'How to replace the pre-filter in your Life water ionizer'
    },
    {
      id: '3',
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/0713a01f2b214cbfa9c045eef7120849.mp4',
      thumbnailUrl: '//lifeionizers.com/cdn/shop/files/Life_4000_4100_Filter_Replacement_medium.webp?v=1741716798',
      title: 'Life 4000/4100 Filter Replacement',
      description: 'Filter replacement process for Life 4000 and 4100 models'
    },
    {
      id: '4',
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/3fa67c0179e44c57bf5a7f85a83a9adc.mp4',
      thumbnailUrl: '//lifeionizers.com/cdn/shop/files/Life_7500_7600_8100_Filters_Replacement_medium.webp?v=1741716799',
      title: 'Life 7500/7600/8100 Filters Replacement',
      description: 'Complete filter replacement guide for Life 7500, 7600, and 8100 models'
    },
    {
      id: '5',
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/350c5b67677e4651ab0db78fb238117d.mp4',
      thumbnailUrl: '//lifeionizers.com/cdn/shop/files/Life_7700_9100_Filters_Replacement_medium.webp?v=1741716799',
      title: 'Life 7700/9100 Filters Replacement',
      description: 'Filter replacement instructions for Life 7700 and 9100 ionizers'
    },
    {
      id: '6',
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/9c33d88c14a2443db16b4fcfbe4c11df.mp4',
      thumbnailUrl: '//lifeionizers.com/cdn/shop/files/Life_9000_9200_Filter_Replacement_medium.webp?v=1741716799',
      title: 'Life 9000/9200 Filter Replacement',
      description: 'Step-by-step filter replacement for Life 9000 and 9200 models'
    }
  ];

  const openVideoPopup = (videoUrl) => {
    setCurrentVideoUrl(videoUrl);
    setIsVideoPopupOpen(true);
  };

  const closeVideoPopup = () => {
    setIsVideoPopupOpen(false);
    setCurrentVideoUrl('');
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      closeVideoPopup();
    }
  };

  return (
    <div>
      {/* Filter Replacement Videos Section */}
      <div className={styles.richTextSection}>
        <div className={styles.section}>
          <div className={styles.container}>
            <div className={styles.maxWidthTextLarge}>
              <h2 className={styles.sectionHeading}>
                <span className={styles.containedHeading}>Filter Replacement Videos</span>
              </h2>
            </div>
          </div>
        </div>
      </div>

      {/* Video Grid Section */}
      <div className={styles.videoSection}>
        <div className={styles.videoGrid}>
          {videoItems.map((item) => (
            <div
              key={item.id}
              className={styles.videoItem}
              onClick={() => openVideoPopup(item.videoUrl)}
            >
              <img
                src={item.thumbnailUrl}
                alt={item.title}
                className={styles.videoThumbnail}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Video Popup */}
      {isVideoPopupOpen && (
        <div className={styles.videoPopup} onClick={handleOverlayClick}>
          <div className={styles.popupOverlay}></div>
          <span className={styles.closeBtn} onClick={closeVideoPopup}>
            &times;
          </span>
          <video
            className={styles.popupVideo}
            controls
            autoPlay
            src={currentVideoUrl}
          />
        </div>
      )}
    </div>
  );
};

export default FilterReplacement;