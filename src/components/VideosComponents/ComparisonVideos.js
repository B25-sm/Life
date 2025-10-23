'use client';

import React, { useState } from 'react';
import styles from '@/styles/videoStyles/ComparisonVideos.module.css';

const ComparisonVideos = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [currentVideo, setCurrentVideo] = useState('');

  const videos = [
    {
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/476c17620e8847848b1fb54e303d0cbf.mp4',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/A_quick_comparison_who_comes_out_on_top_medium.webp?v=1741734814',
      title: '',
      description: 'A quick comparison: Kangen vs Life Ionizers – who comes out on top?'
    },
    {
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/1830ca296a3f4648ab6e7ec239a5d903.mp4',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/10_essential_features_every_water_ionizer_must_have_medium.webp?v=1741734493',
      title: '',
      description: '10 essential features every water ionizer must have.'
    },
    {
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/dc998eab8fa344fbbe8ecca2d171fe52.mp4',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/The_ins_and_outs_of_an_alkaline_water_ionizer_learn_how_they_work_medium.webp?v=1741734492',
      title: '',
      description: 'The ins and outs of an alkaline water ionizer: learn how they work.'
    },
    {
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/35c80358e9b44936b71dc6049129640b.mp4',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/Life_Ionizers_Ultraviolet_Light_technology_overview_medium.webp?v=1741734492',
      title: '',
      description: 'Life Ionizers Ultraviolet Light technology overview.'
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

export default ComparisonVideos;