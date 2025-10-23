'use client';

import React, { useState } from 'react';
import styles from '@/styles/supportStyles/LifeIonizerInstallation.module.css';

const LifeIonizerInstallation = () => {
  const [isVideoPopupOpen, setIsVideoPopupOpen] = useState(false);
  const [currentVideoUrl, setCurrentVideoUrl] = useState('');

  const videoItems = [
    {
      id: '1',
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/079837beab1c42ea97599916beba3f98.mp4',
      thumbnailUrl: '//lifeionizers.com/cdn/shop/files/M-Series_Counter_Top_Installation_medium.webp?v=1741716798',
      title: 'M-Series Counter Top Installation',
      description: 'Complete installation guide for M-Series counter top water ionizers'
    },
    {
      id: '2',
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/275c6388e9f44c94855afa48035d88e0.mp4',
      thumbnailUrl: '//lifeionizers.com/cdn/shop/files/Life_4000_Series_Installation_medium.webp?v=1741716798',
      title: 'Life 4000 Series Installation',
      description: 'Step-by-step installation instructions for Life 4000 series ionizers'
    },
    {
      id: '3',
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/58b4dc2f722d461488ce204813ec81ad.mp4',
      thumbnailUrl: '//lifeionizers.com/cdn/shop/files/Life_5000_Series_Installation_medium.webp?v=1741716799',
      title: 'Life 5000 Series Installation',
      description: 'Installation guide for Life 5000 series water ionizers'
    },
    {
      id: '4',
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/5eee13d0da7e4de3834d67dc1a50c997.mp4',
      thumbnailUrl: '//lifeionizers.com/cdn/shop/files/Life_7500_Series_Installation_medium.webp?v=1741716798',
      title: 'Life 7500 Series Installation',
      description: 'Complete installation process for Life 7500 series ionizers'
    },
    {
      id: '5',
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/28fe0ddb15d4448c93c5e27aa2242268.mp4',
      thumbnailUrl: '//lifeionizers.com/cdn/shop/files/Life_7600_Series_Installation_medium.webp?v=1741716798',
      title: 'Life 7600 Series Installation',
      description: 'Installation instructions for Life 7600 series water ionizers'
    },
    {
      id: '6',
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/d72be95069c547a68c62f1dde3a19faf.mp4',
      thumbnailUrl: '//lifeionizers.com/cdn/shop/files/Life_8000_Series_Installation_medium.webp?v=1741716798',
      title: 'Life 8000 Series Installation',
      description: 'Step-by-step installation guide for Life 8000 series ionizers'
    },
    {
      id: '7',
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/5ac3bca5c81643b1a1f11f7775e91de0.mp4',
      thumbnailUrl: '//lifeionizers.com/cdn/shop/files/Life_9200_Series_Installation_medium.webp?v=1741716798',
      title: 'Life 9200 Series Installation',
      description: 'Complete installation process for Life 9200 series ionizers'
    },
    /*{
      id: '8',
      videoUrl: '', // Empty URL - will be disabled
      thumbnailUrl: '//lifeionizers.com/cdn/shop/files/Life_9200_Installation_medium.webp?v=1741716798',
      title: 'Life 9200 Installation',
      description: 'Installation guide for Life 9200 ionizer (Video coming soon)',
      isComingSoon: true
    },
    {
      id: '9',
      videoUrl: '', // Empty URL - will be disabled
      thumbnailUrl: '//lifeionizers.com/cdn/shop/files/Life_9200_Under_Counter_Ionizer_Installation_medium.webp?v=1741716798',
      title: 'Life 9200 Under Counter Installation',
      description: 'Under counter installation for Life 9200 ionizer (Video coming soon)',
      isComingSoon: true
    }*/
  ];

  const openVideoPopup = (videoUrl) => {
    if (!videoUrl) return; // Don't open popup for empty URLs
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
      {/* Header Section */}
      <div className={styles.richTextSection}>
        <div className={styles.section}>
          <div className={styles.container}>
            <div className={styles.maxWidthTextLarge}>
              <h2 className={styles.sectionHeading}>
                <span className={styles.containedHeading}>Life Ionizer Installation Videos</span>
              </h2>
              <div className={styles.sectionContent}>
                <p className={styles.description}>
                  Check out all of our support and installation videos below,{' '}
                  <strong>use the right side of the player along with the category tabs at the top to access more helpful videos</strong>
                  . Did we miss something? Call{' '}
                  <a href="tel:1-844-282-2598" className={styles.phoneLink}>
                    1-844-282-2598
                  </a>{' '}
                  and we can help!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Video Section */}
      <div className={styles.videoSection}>
        <div className={styles.videoGrid}>
        {videoItems.map((item) => (
          <div
            key={item.id}
            className={`${styles.videoItem} ${item.isComingSoon ? styles.comingSoon : ''}`}
            onClick={() => openVideoPopup(item.videoUrl)}
          >
            <img
              src={item.thumbnailUrl}
              alt={item.title}
              className={styles.videoThumbnail}
            />
            {item.isComingSoon && (
              <div className={styles.comingSoonOverlay}>
                <span className={styles.comingSoonText}>Coming Soon</span>
              </div>
            )}
            {/*<div className={styles.videoContent}>
              <div className={styles.videoTitle}>{item.title}</div>
              <div className={styles.videoDescription}>{item.description}</div>
            </div>*/}
          </div>
        ))}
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
    </div>
  );
};

export default LifeIonizerInstallation;