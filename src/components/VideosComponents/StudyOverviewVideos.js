'use client';

import React, { useState } from 'react';
import styles from '@/styles/videoStyles/StudyOverviewVideos.module.css';

const StudyOverviewVideos = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [currentVideo, setCurrentVideo] = useState('');

  const videos = [
    {
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/f2321637ef6a4e1aa4a1f5caf846b156.mp4',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/An_alkaline_water_study_alkaline_ionized_water_s_impact_on_weight_loss_medium.webp?v=1741734492',
      title: '',
      description: 'An alkaline water study: alkaline ionized water\'s impact on weight loss.'
    },
    {
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/1be74986fbb8430d90b10b0d9d2613a8.mp4',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/An_alkaline_water_study_alkaline_ionized_water_s_impact_brain_health_anti-aging_medium.webp?v=1741734492',
      title: '',
      description: 'An alkaline water study: alkaline ionized water\'s impact brain health & anti-aging.'
    }
  ];

  const openPopup = (videoUrl) => {
    setCurrentVideo(videoUrl);
    setIsPopupOpen(true);
  };

  const closePopup = () => {
    setIsPopupOpen(false);
    setCurrentVideo('');
  };

  return (
    <>
      <div className={styles.sectionTitle}>
        <h3>Study Overview Videos</h3>
      </div>
      
      <div className={styles.videoSection}>
        <div className={styles.videoGrid}>
          {videos.map((video, index) => (
            <div key={index} className={styles.videoItem} onClick={() => openPopup(video.videoUrl)}>
              <img src={video.thumbnail} alt="Video Thumbnail" />
              <div className={styles.videoInfo}>
                <div className={styles.videoTitle}>{video.title}</div>
                <div className={styles.videoDescription}>{video.description}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Video Popup */}
        {isPopupOpen && (
          <div className={styles.videoPopup}>
            <div className={styles.popupOverlay} onClick={closePopup}></div>
            <span className={styles.closeBtn} onClick={closePopup}>&times;</span>
            <video controls autoPlay>
              <source src={currentVideo} type="video/mp4" />
            </video>
          </div>
        )}
      </div>
    </>
  );
};

export default StudyOverviewVideos;