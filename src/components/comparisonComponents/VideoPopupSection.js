'use client';

import { useState, useEffect } from 'react';

const VideoPopupSection = () => {
  const [isClient, setIsClient] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [currentVideoUrl, setCurrentVideoUrl] = useState('');

  useEffect(() => {
    setIsClient(true);
  }, []);

  const openPopup = (videoUrl) => {
    setCurrentVideoUrl(videoUrl);
    setIsPopupOpen(true);
  };

  const closePopup = () => {
    setIsPopupOpen(false);
    setCurrentVideoUrl('');
  };

  const videoData = [
    {
      id: 1,
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/476c17620e8847848b1fb54e303d0cbf.mp4',
      thumbnail: '//lifeionizers.com/cdn/shop/files/A_quick_comparison_who_comes_out_on_top_medium.webp?v=1741734814',
      alt: 'Video Thumbnail'
    },
    {
      id: 2,
      videoUrl: 'https://cdn.shopify.com/videos/c/o/v/a689b81e3899409c82c02c41f83ee6b3.mp4',
      thumbnail: '//lifeionizers.com/cdn/shop/files/compare_top_brands_medium.webp?v=1742077584',
      alt: 'Video Thumbnail'
    }
  ];

  return (
    <div className="video-section">
      <div className="video-grid">
        {videoData.map((video) => (
          <div 
            key={video.id}
            className="video-item" 
            onClick={() => openPopup(video.videoUrl)}
          >
            <img 
              src={video.thumbnail} 
              alt={video.alt}
            />
            <div className="my-set">
              <div className="video-title"></div>
              <div className="video-description"></div>
            </div>
          </div>
        ))}
      </div>

      {/* Video Popup */}
      {isClient && (
        <div 
          className={`video-popup ${isPopupOpen ? 'show' : ''}`}
          id="thisvideoPopup"
        >
          <div 
            className="popup-overlay" 
            onClick={closePopup}
          ></div>
          <span 
            className="close-btn" 
            onClick={closePopup}
          >
            &times;
          </span>
          <video 
            id="thispopupVideo" 
            controls 
            autoPlay
            src={currentVideoUrl}
          >
            Your browser does not support the video tag.
          </video>
        </div>
      )}

      <style jsx>{`
        .video-section {
          max-width: var(--page-width, 1200px);
          margin: 0 auto;
          padding: 40px 0;
        }

        .video-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 20px;
          justify-content: center;
        }

        .video-item {
          width: 48%;
          text-align: center;
          cursor: pointer;
          position: relative;
        }

        .video-item img {
          width: 100%;
          border-radius: 0px;
          transition: transform 0.3s ease-in-out;
        }

        .video-item img:hover {
          transform: scale(1.05);
        }

        .video-title {
          font-size: 20px;
          font-weight: bold;
          margin-top: 10px;
        }

        .video-description {
          font-size: 16px;
          color: #666;
          text-align: left;
        }

        .video-popup {
          display: none;
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.8);
          justify-content: center;
          align-items: center;
          z-index: 1000;
        }

        .video-popup.show {
          display: flex;
        }

        .video-popup video {
          max-width: 90%;
          max-height: 90%;
          background: black;
          border-radius: 8px;
        }

        .video-popup .close-btn {
          position: absolute;
          top: 20px;
          right: 30px;
          font-size: 30px;
          color: white;
          cursor: pointer;
        }

        .video-popup .popup-overlay {
          position: absolute;
          width: 100%;
          height: 100%;
          top: 0;
          left: 0;
        }

        @media screen and (max-width: 1024px) {
          .video-item {
            width: 48%;
          }
        }

        @media screen and (max-width: 600px) {
          .video-item {
            width: 100%;
          }
        }

        @media screen and (max-width: 480px) {
          .video-item {
            width: 90%;
          }
        }
      `}</style>
    </div>
  );
};

export default VideoPopupSection;