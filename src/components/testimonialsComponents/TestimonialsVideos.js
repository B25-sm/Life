'use client';

import React, { useState } from 'react';
import styles from '@/styles/testimonialsStyles/TestimonialsVideos.module.css';

const TestimonialsVideos = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [currentVideo, setCurrentVideo] = useState('');

  const videoSections = [
    {
      id: 'celebrities1',
      title: 'Celebrity Testimonials',
      videos: [
        {
          id: 1,
          videoUrl: 'https://cdn.shopify.com/videos/c/o/v/51ba8d582c6d43098c4273f85bc31e93.mp4',
          image: 'https://lifeionizers.com/cdn/shop/files/celeberity_07_medium.webp?v=1742922535',
          title: 'Barry Zito',
          description: 'Former Baseball Pitcher'
        },
        {
          id: 2,
          videoUrl: 'https://cdn.shopify.com/videos/c/o/v/fc9e1c07895147659782e2514fb7b42a.mp4',
          image: 'https://lifeionizers.com/cdn/shop/files/celeberity_08_medium.webp?v=1736991384',
          title: 'Laz Alonso',
          description: 'American Actor'
        },
        {
          id: 3,
          videoUrl: 'https://cdn.shopify.com/videos/c/o/v/b2dd60ea34f44dc08d4c21f35e6010bc.mov',
          image: 'https://lifeionizers.com/cdn/shop/files/celeberity_06_medium.webp?v=1736991384',
          title: 'Lindsey Jacobellis',
          description: 'Olympic Gold Medalist'
        },
        {
          id: 4,
          videoUrl: 'https://cdn.shopify.com/videos/c/o/v/67728e7c49674b29851e1747d49da6d3.mp4',
          image: 'https://lifeionizers.com/cdn/shop/files/celeberity_04_medium.webp?v=1736991384',
          title: 'Oscar Valdez',
          description: 'Professional Boxer'
        }
      ]
    },
    {
      id: 'celebrities2',
      title: 'Professional Athletes',
      videos: [
        {
          id: 5,
          videoUrl: 'https://cdn.shopify.com/videos/c/o/v/3ce02033ea3c4f77b69d9c2aec658f5f.mp4',
          image: 'https://lifeionizers.com/cdn/shop/files/celeberity_01_medium.webp?v=1736991384',
          title: 'Dr. Mike Grego',
          description: 'Naturopathic'
        },
        {
          id: 6,
          videoUrl: 'https://cdn.shopify.com/videos/c/o/v/645f4a3430d949f3b3be0a65c93484d6.mp4',
          image: 'https://lifeionizers.com/cdn/shop/files/celeberity_02_medium.webp?v=1752612771',
          title: 'Josh Hart',
          description: 'NBA Pro'
        },
        {
          id: 7,
          videoUrl: 'https://cdn.shopify.com/videos/c/o/v/67563c42d19b48f1a41627314ec5040b.mp4',
          image: 'https://lifeionizers.com/cdn/shop/files/celeberity_05_medium.webp?v=1742922541',
          title: 'Matt Ioannidis',
          description: 'NFL Pro'
        },
        {
          id: 8,
          videoUrl: 'https://cdn.shopify.com/videos/c/o/v/a1e098ba75ab481fb8e63f9651ce8f3b.mp4',
          image: 'https://lifeionizers.com/cdn/shop/files/celeberity_03_medium.webp?v=1742922528',
          title: 'Ryan Kerrigan',
          description: 'NFL Pro'
        }
      ]
    },
    {
      id: 'customers1',
      title: 'Customer Stories',
      videos: [
        {
          id: 9,
          videoUrl: 'https://cdn.shopify.com/videos/c/o/v/1df2d62642bb4aa1837f6abc171998f7.mp4',
          image: 'https://lifeionizers.com/cdn/shop/files/debra_nurse_medium.png?v=1742597179',
          title: 'Debra',
          description: 'Registered Nurse'
        },
        {
          id: 10,
          videoUrl: 'https://cdn.shopify.com/videos/c/o/v/ce686cd017da45269653818f580e92f5.mp4',
          image: 'https://lifeionizers.com/cdn/shop/files/rob_medium.png?v=1742597179',
          title: 'Rob Carpenter',
          description: 'Cancer Survivor'
        },
        {
          id: 11,
          videoUrl: 'https://cdn.shopify.com/videos/c/o/v/b97b430ddb8f47069f89fd41a578adfa.mp4',
          image: 'https://lifeionizers.com/cdn/shop/files/mary_Healilng_medium.png?v=1742597179',
          title: 'Mary',
          description: 'Healing Cave Lady'
        },
        {
          id: 12,
          videoUrl: 'https://cdn.shopify.com/videos/c/o/v/f92c66840e94418cbdb9d274d42ec8c3.mp4',
          image: 'https://lifeionizers.com/cdn/shop/files/janice_medium.png?v=1742597179',
          title: 'Janice Hughes',
          description: ''
        }
      ]
    },
    {
      id: 'customers2',
      title: 'More Customer Stories',
      videos: [
        {
          id: 13,
          videoUrl: 'https://cdn.shopify.com/videos/c/o/v/5de6990edeab4b8daf148ef52791bf58.mp4',
          image: 'https://lifeionizers.com/cdn/shop/files/ruben_survivor_medium.png?v=1742597179',
          title: 'Ruben Orozco',
          description: 'Cancer Survivor'
        },
        {
          id: 14,
          videoUrl: 'https://cdn.shopify.com/videos/c/o/v/171cbea26dfe40c39f0b4d0e5d8af07c.mp4',
          image: 'https://lifeionizers.com/cdn/shop/files/Jordan_medium.png?v=1742934894',
          title: 'Jordan Kunaszyk',
          description: 'NFL Pro'
        },
        {
          id: 15,
          videoUrl: 'https://cdn.shopify.com/videos/c/o/v/24bf603a57e5446c9f9491df1d76ea7c.mp4',
          image: 'https://lifeionizers.com/cdn/shop/files/Jake_Voskuhl_medium.png?v=1747085913',
          title: 'Jake Voskuhl',
          description: 'NBA Player'
        }
      ]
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
    <div className={styles.testimonialsVideos}>
      {videoSections.map((section) => (
        <div key={section.id} className={styles.videoSection}>
          <div className={styles.videoGrid}>
            {section.videos.map((video) => (
              <div 
                key={video.id} 
                className={styles.videoItem}
                onClick={() => openPopup(video.videoUrl)}
              >
                <img 
                  src={video.image} 
                  alt="Video Thumbnail"
                  className={styles.videoImage}
                />
                <div className={styles.videoInfo}>
                  <div className={styles.videoTitle}>{video.title}</div>
                  <div className={styles.videoDescription}>{video.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Video Popup */}
      {isPopupOpen && (
        <div className={styles.videoPopup}>
          <div className={styles.popupOverlay} onClick={closePopup}></div>
          <span className={styles.closeBtn} onClick={closePopup}>&times;</span>
          <video 
            className={styles.popupVideo}
            controls 
            autoPlay
            src={currentVideo}
          ></video>
        </div>
      )}
    </div>
  );
};

export default TestimonialsVideos;