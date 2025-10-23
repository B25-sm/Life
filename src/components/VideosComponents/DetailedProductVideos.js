'use client';

import React, { useState } from 'react';
import styles from '@/styles/videoStyles/DetailedProductVideos.module.css';

const DetailedProductVideos = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [currentVideo, setCurrentVideo] = useState('');

  const videos = [
    {
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/ca752bb3dd2e472792533f5ac848f23a.mp4',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/Life_9200_video_overview_medium.webp?v=1741734492',
      title: '',
      description: 'Life 9200 video overview.'
    },
    {
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/3b00ec846b424aa08712986be67b3d75.mp4',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/Life_7700_video_overview_medium.webp?v=1741734492',
      title: '',
      description: 'Life 7700 video overview.'
    },
    {
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/bfc69daf37b840b4869c0d44335ca5e4.mp4',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/Life_5100_video_overview_medium.webp?v=1741734492',
      title: '',
      description: 'Life 5100 video overview.'
    },
    {
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/7fe13c40d0d54b97a8eb3f20ec242d08.mp4',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/Life_LC-11_video_overview_medium.webp?v=1741734492',
      title: '',
      description: 'Life LC-11 video overview.'
    },
    {
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/4617a4ca6f104a4598145a8644c06c8a.mp4',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/Life_s_Pitcher_of_Life_video_overview_medium.webp?v=1741734492',
      title: '',
      description: 'Life\'s Pitcher of Life video overview.'
    },
    {
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/b7fa1cca73a84914965999fffbf99b11.mp4',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/Life_s_Dr._Life_Vortex_video_overview_medium.webp?v=1741734492',
      title: '',
      description: 'Life\'s Dr. Life Vortex video overview.'
    },
    {
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/3e3f0e62a4a84e9b8bec7620ee9021c1.mp4',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/Optional_UV_Light_upgrade_explained_medium.webp?v=1741734492',
      title: '',
      description: 'Optional UV Light upgrade explained.'
    },
    {
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/233904e9e02d40d79090ddbf15d4402e.mp4',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/Water_for_Life_travel_bottle_overview_medium.webp?v=1741734492',
      title: '',
      description: '\'Water for Life\' travel bottle overview.'
    },
    {
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/6a7fd41fe4d34f6d80ec737201f47219.mp4',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/Bottled_water_readings_and_testing_176ffb4b-563f-466a-838a-b2d4a96ad250_medium.webp?v=1741734492',
      title: '',
      description: 'Bottled water readings and testing.'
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

export default DetailedProductVideos;