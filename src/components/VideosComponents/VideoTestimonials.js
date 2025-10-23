'use client';

import React, { useState } from 'react';
import styles from '@/styles/videoStyles/VideoTestimonials.module.css';

const VideoTestimonials = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [currentVideo, setCurrentVideo] = useState('');

  const videos = [
    {
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/67563c42d19b48f1a41627314ec5040b.mp4',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/Matt_Ioannidis_testi_medium.webp?v=1741801639',
      title: '',
      description: ''
    },
    {
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/645f4a3430d949f3b3be0a65c93484d6.mp4',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/josh_hart_testi_medium.webp?v=1741734492',
      title: '',
      description: ''
    },
    {
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/a1e098ba75ab481fb8e63f9651ce8f3b.mp4',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/ryan_medium.webp?v=1741801891',
      title: '',
      description: ''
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
        <h3>Video Testimonials</h3>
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

export default VideoTestimonials;