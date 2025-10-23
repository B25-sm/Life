'use client';

import React, { useState } from 'react';
import styles from '@/styles/videoStyles/OverviewVideos.module.css';

const OverviewVideos = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [currentVideo, setCurrentVideo] = useState('');

  const videos = [
    {
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/dc40165feee24a96a5f20fbf19e85b8b.mp4',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/Custom_Filtration_Based_On_Water_Quality_Report_medium.webp?v=1741734492',
      title: '',
      description: 'Custom Filtration Based On Water Quality Report'
    },
    {
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/6130119ccadb400f97659ca8100d23b0.mp4',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/MXL_Series_Ionizers_Quick_Overview_medium.webp?v=1741734491',
      title: '',
      description: 'MXL Series Ionizers Quick Overview'
    },
    {
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/4effd63f63f04fd3a051236a68f79bf9.mp4',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/How_A_Life_Ionizer_Works_In_2_Minutes_medium.webp?v=1741734492',
      title: '',
      description: 'How A Life Ionizer Works In 2 Minutes'
    },
    {
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/3817df4677224f5bb0a9cc23cd9ee09a.mp4',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/10_alkaline_ionized_water_benefits_in_just_3_minutes_medium.webp?v=1741734492',
      title: '',
      description: '10 alkaline ionized water benefits in just 3 minutes.'
    },
    {
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/a5a8fab84dcf47d2bdd3785d5ce89daf.mp4',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/Compare_water_ionizers_to_alkaline_bottled_water_medium.webp?v=1741734493',
      title: '',
      description: 'Compare water ionizers to alkaline bottled water.'
    },
    {
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/fbc2d51186f14b1e961a2d9af3c95f2c.mp4',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/Alkaline_on_the_go_a_Next_Generation_Pitcher_of_Life_overview_medium.webp?v=1741734493',
      title: '',
      description: 'Alkaline on the go: a \'Next Generation\' Pitcher of Life overview'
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

export default OverviewVideos;