'use client';

import React, { useState } from 'react';
import styles from '@/styles/supportStyles/supportmisc.module.css';

const SupportMisc = () => {
  const [isVideoPopupOpen, setIsVideoPopupOpen] = useState(false);
  const [currentVideoUrl, setCurrentVideoUrl] = useState('');

  const videoItems = [
    {
      id: '1',
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/c638733e35bd41d1bd4057e5e48fe187.mp4',
      thumbnailUrl: '//lifeionizers.com/cdn/shop/files/Life_M7_M9_Amperage_Adjustment_medium.webp?v=1741716799',
      title: 'Life M7 M9 Amperage Adjustment',
      description: 'Learn how to adjust the amperage on your Life M7 and M9 ionizers'
    },
    {
      id: '2',
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/37d897134ffe4d38ad36247acb1772f4.mp4',
      thumbnailUrl: '//lifeionizers.com/cdn/shop/files/Life_M9_Fuse_Installation_medium.webp?v=1741716798',
      title: 'Life M9 Fuse Installation',
      description: 'Step-by-step guide for installing fuses in your Life M9 ionizer'
    },
    {
      id: '3',
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/dcf55f103926461cb08c4c9fc30b4828.mp4',
      thumbnailUrl: '//lifeionizers.com/cdn/shop/files/Life_7500_760_8100_Volume_Adjustments_medium.webp?v=1741716798',
      title: 'Life 7500/760/8100 Volume Adjustments',
      description: 'How to adjust volume settings on Life 7500, 760, and 8100 models'
    },
    {
      id: '4',
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/99651ebe046342f3b9877f60d4037708.mp4',
      thumbnailUrl: '//lifeionizers.com/cdn/shop/files/Life_7700_9000_9100_9200_pH_Amperage_medium.webp?v=1741716798',
      title: 'Life 7700/9000/9100/9200 pH Amperage',
      description: 'pH and amperage settings for Life 7700, 9000, 9100, and 9200 models'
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
      {/* Misc. Support Videos Section */}
      <div className={styles.richTextSection}>
        <div className={styles.section}>
          <div className={styles.container}>
            <div className={styles.maxWidthTextLarge}>
              <h2 className={styles.sectionHeading}>
                <span className={styles.containedHeading}>Misc. Support Videos</span>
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

      {/* Additional Support Videos Section */}
      <div className={styles.richTextSection}>
        <div className={styles.section}>
          <div className={styles.container}>
            <div className={styles.maxWidthTextLarge}>
              <h2 className={styles.additionalHeading}>
                <span className={styles.containedHeading}>Additional Support Videos</span>
              </h2>
              <div className={styles.sectionContent}>
                <h5 className={styles.subHeading}>Step by Step Troubleshooting</h5>
                <ul className={styles.videoList}>
                  <li className={styles.videoListItem}>
                    <a
                      href="https://www.youtube.com/watch?v=1FLSTx0VYFw"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.videoLink}
                    >
                      <span className={styles.underlined}>
                        <strong>Life Ionizer M5 / M7 / M9 / M11 / M13 Next Generation Filter Reset</strong>
                      </span>
                    </a>
                    <strong className={styles.duration}>0:54</strong>
                  </li>
                  <li className={styles.videoListItem}>
                    <a
                      href="https://www.youtube.com/watch?v=DlI4mzep_sw"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.videoLink}
                    >
                      <span className={styles.underlined}>
                        <strong>Life Ionizer M5 / M7 / M9 / M11 / M13 Next Generation Amperage Adjustment</strong>
                      </span>
                    </a>
                    <strong className={styles.duration}>1:31</strong>
                  </li>
                  <li className={styles.videoListItem}>
                    <a
                      href="https://www.youtube.com/watch?v=_JvyyX4uz0c&list=UUxX8o4nyVvgof_XPtHCPb5Q"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.videoLink}
                    >
                      <span className={styles.underlined}>
                        <strong>Life Next Generation Pitcher of Life Overview</strong>
                      </span>
                    </a>
                    <strong className={styles.duration}>1:20</strong>
                  </li>
                </ul>
                <h5 className={styles.subHeading}>Warranty Registration</h5>
                <p className={styles.warrantyText}>
                  Just receive your brand new Life water ionizer?{' '}
                  <a
                    href="http://www.lifeionizers.co.uk/support/warranty/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.warrantyLink}
                  >
                    <span className={styles.underlined}>
                      <strong>Please take a moment to register your warranty</strong>
                    </span>
                  </a>
                  !
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupportMisc;