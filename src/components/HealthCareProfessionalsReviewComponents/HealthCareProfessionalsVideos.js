'use client';

import React, { useState } from 'react';
import styles from '@/styles/HealthCareProfessionalsStyles/HealthCareProfessionalsVideos.module.css';

const HealthCareProfessionalsVideos = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [currentVideo, setCurrentVideo] = useState('');

  const videos = [
    {
      id: 1,
      title: 'Dr. Mike Grego',
      description: '"I love the fact that it\'s very convenient…" Watch Naturopathic Chiropractor Dr Gego\'s Video',
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/3ce02033ea3c4f77b69d9c2aec658f5f.mp4',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/f83097d1c43022e2c802797b0eeee6023342809c_medium.webp?v=1742592565'
    },
    {
      id: 2,
      title: 'Debra',
      description: 'Registered Nurse & Owner of Wellness Center at Altanta Georgia',
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/1df2d62642bb4aa1837f6abc171998f7.mp4',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/debra_medium.webp?v=1742592578'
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
        {videos.map((video) => (
          <div key={video.id} className={styles.videoItem} onClick={() => openPopup(video.videoUrl)}>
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

export default HealthCareProfessionalsVideos;