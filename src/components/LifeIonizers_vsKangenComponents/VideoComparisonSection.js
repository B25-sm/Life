'use client';

import React, { useEffect, useState } from 'react';

const VideoComparisonSection = () => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    
    // Load required CSS and JS files only on client
    const loadAssets = () => {
      // Load CSS files
      const loadCSS = (href) => {
        const existingLink = document.querySelector(`link[href="${href}"]`);
        if (!existingLink) {
          const link = document.createElement('link');
          link.href = href;
          link.rel = 'stylesheet';
          link.type = 'text/css';
          link.media = 'all';
          document.head.appendChild(link);
        }
      };

      // Load JS file
      const loadJS = (src) => {
        const existingScript = document.querySelector(`script[src="${src}"]`);
        if (!existingScript) {
          const script = document.createElement('script');
          script.src = src;
          script.defer = true;
          document.head.appendChild(script);
        }
      };

      loadCSS('//lifeionizers.com/cdn/shop/t/6/assets/media-with-text.css?v=48710140401465450121758104083');
      loadCSS('//lifeionizers.com/cdn/shop/t/6/assets/video.css?v=106837318793646394741758104083');
      loadJS('//lifeionizers.com/cdn/shop/t/6/assets/video.js?v=61948905393951104701758104083');
    };

    loadAssets();

    // Cleanup function
    return () => {
      const links = document.querySelectorAll('link[href*="media-with-text.css"], link[href*="video.css"]');
      const scripts = document.querySelectorAll('script[src*="video.js"]');
      
      links.forEach(link => link.remove());
      scripts.forEach(script => script.remove());
    };
  }, []);

  const [showVideo, setShowVideo] = useState(false);

  const handlePlayClick = () => {
    setShowVideo(true);
  };

  const renderVideoContent = () => {
    return (
      <div className="video-container relative w-full h-full">
        {/* Always show the image */}
        <div className="media w-full absolute video-section__media">
          <picture>
            <source 
              srcSet="//lifeionizers.com/cdn/shop/files/preview_images/A_quick_comparison_who_comes_out_on_top.webp?v=1741797376&width=640 640w" 
              media="(max-width: 600px)" 
              width="640" 
              height="360" 
            />
            <img 
              srcSet="//lifeionizers.com/cdn/shop/files/preview_images/A_quick_comparison_who_comes_out_on_top.webp?v=1741797376&width=837 536w" 
              sizes="(min-width: 1024px) 536px, (min-width: 769px) calc((50vw - 40px)  9px), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)" 
              src="//lifeionizers.com/cdn/shop/files/preview_images/A_quick_comparison_who_comes_out_on_top.webp?v=1741797376&width=536" 
              className="img-fit" 
              loading="eager" 
              width="837.5" 
              height="471" 
              alt="A quick comparison Kangen vs Life Ionizers – who comes out on top" 
            />
          </picture>
        </div>

        {/* Show play button when video is not playing */}
        {!showVideo && (
          <button 
            type="button" 
            className="video-play-btn absolute top-0 left-0 flex justify-center items-center w-full h-full bg-black bg-opacity-20 hover:bg-opacity-30 transition-all duration-200"
            onClick={handlePlayClick}
          >
            <span className="visually-hidden">Play</span>
            <svg width="96" height="96" viewBox="0 0 96 96" fill="white" aria-hidden="true" focusable="false" role="presentation" className="icon drop-shadow-lg">
              <path d="M48 86.5C26.737 86.5 9.5 69.263 9.5 48S26.737 9.5 48 9.5 86.5 26.737 86.5 48 69.263 86.5 48 86.5zm0 5.5c24.3 0 44-19.7 44-44S72.3 4 48 4 4 23.7 4 48s19.7 44 44 44z"/>
              <path d="M40.935 31.802a2.75 2.75 0 0 1 2.86.21l19.25 13.75a2.75 2.75 0 0 1 0 4.477l-19.25 13.75a2.75 2.75 0 0 1-4.35-2.239v-27.5a2.75 2.75 0 0 1 1.49-2.448z"/>
            </svg>
          </button>
        )}

        {/* Show video when play button is clicked */}
        {showVideo && (
          <div className="video-wrapper absolute top-0 left-0 w-full h-full">
            <video 
              className="w-full h-full object-cover"
              controls
              autoPlay
              playsInline
              aria-label="A quick comparison Kangen vs Life Ionizers – who comes out on top"
            >
              <source 
                src="//lifeionizers.com/cdn/shop/videos/c/vp/476c17620e8847848b1fb54e303d0cbf/476c17620e8847848b1fb54e303d0cbf.HD-720p-1.6Mbps-44050396.mp4?v=0" 
                type="video/mp4" 
              />
              Your browser does not support the video tag.
            </video>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="shopify-section cc-media-with-text">
      <div className="section section--full-width section--padded">
        <div className="container">
          <div className="media-with-text media-with-text--reverse" data-cc-animate style={{ '--media-width': '50%' }}>
            <div className="media-with-text__media video-section relative flex flex-col justify-center overflow-hidden" style={{ '--media-scale': '1.0' }}>
              {renderVideoContent()}
            </div>
            <div className="media-with-text__text flex flex-col justify-center mie-auto" data-cc-animate>
              <div className="text-start">
                <h1 className="section__block section__block--heading h5">
                  Life Ionizers vs Kangen: There is a Difference
                </h1>
                <div className="section__block reading-width rte" style={{minWidth:'450px',fontSize:'15px'}}>
                  <p>
                    What&apos;s the difference between LIFE Ionizers and Enagic Kangen? The benefits are the same, but that&apos;s where the similarities stop. For one thing, the Kangen machine is about twice as expensive as our seven LIFE M-7, our comparable machine. The Kangen machine doesn&apos;t filter out as many toxins from your water that a LIFE ionizer does. The Kangen machine can&apos;t reach the same high acid fighting pH, and age-fighting antioxidant power levels a LIFE Ionizer can, nor does Enagic Kangen guarantee that you&apos;ll get the most antioxidant benefit possible in every glass of perfectly pH balanced. alkaline water you drink. How come LIFE can guarantee these things and Enagic can&apos;t?
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        .video-container {
          position: relative;
          width: 100%;
          height: 100%;
          min-height: 300px;
        }

        .video-play-btn {
          cursor: pointer;
          border: none;
          background: transparent;
        }

        .video-play-btn:hover {
          transform: scale(1.05);
        }

        .video-wrapper {
          z-index: 10;
        }

        .visually-hidden {
          position: absolute;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          border: 0;
        }

        .max-w-text-large {
          max-width: 100%;
        }
      `}</style>
    </div>
  );
};

export default VideoComparisonSection;