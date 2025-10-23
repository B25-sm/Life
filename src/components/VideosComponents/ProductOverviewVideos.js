'use client';

import React, { useState } from 'react';
import styles from '@/styles/videoStyles/ProductOverviewVideos.module.css';

const ProductOverviewVideos = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [currentVideo, setCurrentVideo] = useState('');

  const videos = [
    {
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/443b6ed64dd74bafad503debab00dbaf.mp4',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/Life_Ionizers_M-Series_X_counter_top_video_overview_medium.webp?v=1741734492',
      title: '',
      description: 'Life Ionizers M-Series \'X\' counter top video overview.'
    },
    {
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/a9fc066ee1c94fe2952c24146659e999.mp4',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/Life_Ionizers_M-Series_X_under_counter_video_overview_medium.webp?v=1741734492',
      title: '',
      description: 'Life Ionizers M-Series \'X\' under counter video overview.'
    },
    {
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/188fe4a9bab44c0e9d18127626fbaa1c.mp4',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/Life_Ionizers_Next_Generation_M7_ionizer_overview_medium.webp?v=1741734492',
      title: '',
      description: 'Life Ionizers Next Generation M7 ionizer overview.'
    },
    {
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/d056b7b5f9744f7499ff0fc07d965c72.mp4',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/Life_Ionizers_Next_Generation_M9_ionizer_overview_medium.webp?v=1741734492',
      title: '',
      description: 'Life Ionizers Next Generation M9 ionizer overview.'
    },
    {
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/7343a0660979424ab84721a18c54bb88.mp4',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/Life_Ionizers_Next_Generation_M11_ionizer_overview_medium.webp?v=1741734492',
      title: '',
      description: 'Life Ionizers Next Generation M11 ionizer overview.'
    },
    {
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/c151f46d81b84e4fb9cb383483a53009.mp4',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/Life_Ionizers_Pitcher_of_Life_overview_medium.webp?v=1741734492',
      title: '',
      description: 'Life Ionizers Pitcher of Life overview.'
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
        <h3>Life Product Overview Videos</h3>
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

export default ProductOverviewVideos;