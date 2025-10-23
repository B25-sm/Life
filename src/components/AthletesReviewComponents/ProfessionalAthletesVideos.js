'use client';

import React, { useState } from 'react';
import styles from '@/styles/AthletesReviewStyles/ProfessionalAthletesVideos.module.css';

const ProfessionalAthletesVideos = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [currentVideo, setCurrentVideo] = useState('');

  const videos = [
    {
      id: 1,
      title: 'Travis Illian',
      description: '"I like Life Ionizers because it removes the toxins from the water and can act as a natural antioxidant."',
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/3e54ce4da14f4f849c3d78eab3a84655.mp4',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/Travis_medium.png?v=1742596252'
    },
    {
      id: 2,
      title: 'Oscar Valdez',
      description: 'A special thank you to Oscar Valdez for reaching out to us to talk about his MXL Life Ionizer – this one is en español!',
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/67728e7c49674b29851e1747d49da6d3.mp4',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/oscar_medium.png?v=1742596248'
    },
    {
      id: 3,
      title: 'Matt Ioannidis',
      description: 'NFL Pro',
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/67563c42d19b48f1a41627314ec5040b.mp4',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/Matt_medium.png?v=1742922178'
    },
    {
      id: 4,
      title: 'Ryan Kerrigan',
      description: 'NFL Pro',
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/a1e098ba75ab481fb8e63f9651ce8f3b.mp4',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/ryan_medium.png?v=1742595191'
    },
    {
      id: 5,
      title: 'Josh Hart',
      description: 'NBA Pro',
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/645f4a3430d949f3b3be0a65c93484d6.mp4',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/josh_medium.png?v=1742922197'
    },
    {
      id: 6,
      title: 'Lindsey Jacobellis',
      description: 'Multi Olympic Gold Medalist in Snowboarding, X Game Champion & More…',
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/b2dd60ea34f44dc08d4c21f35e6010bc.mov',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/Lindsey_medium.png?v=1742922217'
    },
    {
      id: 7,
      title: 'Barry Zito',
      description: 'American Former Professional Baseball Pitcher',
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/51ba8d582c6d43098c4273f85bc31e93.mp4',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/Bary_medium.png?v=1742922204'
    },
    {
      id: 8,
      title: 'CJ Stroud',
      description: '"Love my Life Ionizer. It gets me game ready, hydrated and I recover faster. I could pick any water system and I picked Life Ionizers. I recommend you do too."',
      videoUrl: '',
      thumbnail: 'https://lifeionizers.com/cdn/shop/files/CJ_Stroud_medium.png?v=1742922570'
    }
  ];

  const openPopup = (videoUrl) => {
    if (videoUrl) {
      setCurrentVideo(videoUrl);
      setIsPopupOpen(true);
    }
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

export default ProfessionalAthletesVideos;