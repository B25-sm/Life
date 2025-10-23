'use client';

import React, { useState } from 'react';
import styles from '@/styles/videoStyles/ProfessionalTestimonials.module.css';

const ProfessionalTestimonials = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [currentVideo, setCurrentVideo] = useState('');

  const videos = [
    {
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/478524272f954ab2bd9ac7d998104a9e.mp4',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/NFL_Veteran_Femi_Ayanbadejo_medium.webp?v=1741734492',
      title: '',
      description: 'NFL Veteran \'Femi\' Ayanbadejo'
    },
    {
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/82d4a420bed747f1a41d43c8af1bca97.mp4',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/Bryan_Dumesnil_Ryan_Lehr_medium.webp?v=1741734492',
      title: '',
      description: 'Bryan Dumesnil & Ryan Lehr'
    },
    {
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/2f94dec4b9fc45a0a4f315ffb7e410c7.mp4',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/PGA_Pro_Robb_Nunn_medium.webp?v=1741734492',
      title: '',
      description: 'PGA Pro Robb Nunn'
    },
    {
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/21c8789f90e04c67bff8e0b00eb9a825.mp4',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/Dr._Terry_Rondberg_medium.webp?v=1741734492',
      title: '',
      description: 'Dr. Terry Rondberg'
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
  );
};

export default ProfessionalTestimonials;