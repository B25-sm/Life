'use client';

import React, { useState } from 'react';
import styles from '@/styles/videoStyles/MXLVideos.module.css';

const MXLVideos = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [currentVideo, setCurrentVideo] = useState('');

  const videos = [
    {
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/6f1efa7654fc4aa0980d93739043bbe0.mp4',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/Life_s_MXL_Series_under_counter_video_overview_medium.webp?v=1741734492',
      title: '',
      description: 'Life\'s MXL Series under counter video overview.'
    },
    {
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/e171d9db56c34974bc4e999c40159d83.mp4',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/Real-time_hydrogen_output_testing_of_the_MXL-15_medium.webp?v=1741734492',
      title: '',
      description: 'Real-time hydrogen output testing of the MXL-15.'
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

export default MXLVideos;