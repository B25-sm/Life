'use client';

import React, { useState } from 'react';
import styles from '@/styles/satisfiedCustomerReviewsStylings/VideoTestimonial.module.css';

const VideoTestimonial = () => {
  const [activeVideo, setActiveVideo] = useState(null);

  const videoTestimonials = [
    {
      id: 'Wh4jbC',
      title: 'Key To Life Supply',
      image: 'https://lifeionizers.com/cdn/shop/files/life_supply.webp?v=1742073043',
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/66c21622c80540ef8289c2a76c48a95f.mp4',
      quote: '"Up until now, we couldn\'t find anything that would work for us…"'
    },
    {
      id: 'mjezAd',
      title: 'Number One',
      image: 'https://lifeionizers.com/cdn/shop/files/number-one-250x250.jpg?v=1741901074&width=400',
      videoUrl: null,
      quote: null
    }
  ];

  const openVideo = (videoUrl) => {
    setActiveVideo(videoUrl);
  };

  const closeVideo = () => {
    setActiveVideo(null);
  };

  return (
    <div className={styles.videoTestimonialsSection}>
      <div className={styles.container}>
        <div className={styles.videoGrid}>
          {videoTestimonials.map((testimonial) => (
            <div key={testimonial.id} className={styles.videoItem}>
              <div className={styles.columnMedia}>
                {testimonial.videoUrl ? (
                  <div 
                    className={styles.videoThumbnail}
                    onClick={() => openVideo(testimonial.videoUrl)}
                  >
                    <img 
                      src={testimonial.image} 
                      alt="Video Thumbnail"
                      className={styles.videoImage}
                    />
                    <div className={styles.videoPlayButton}>▶</div>
                  </div>
                ) : (
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.title}
                    className={styles.videoImage}
                  />
                )}
              </div>
              {testimonial.quote && (
                <div className={styles.columnDescription}>
                  <h2 className={styles.videoTitle}>{testimonial.title}</h2>
                  <p className={styles.videoQuote}>{testimonial.quote}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Video Popup */}
      {activeVideo && (
        <div className={styles.videoPopupOverlay} onClick={closeVideo}>
          <div className={styles.videoPopupContent} onClick={(e) => e.stopPropagation()}>
            <video 
              className={styles.videoPlayer}
              controls 
              autoPlay
              src={activeVideo}
            ></video>
            <button className={styles.videoClose} onClick={closeVideo}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default VideoTestimonial;