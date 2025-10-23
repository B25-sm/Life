'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import styles from '@/styles/homeStylings/HeroSection.module.css';

export default function HeroSection() {
  const videoRef = useRef(null);
  const sliderRef = useRef(null);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Set video properties immediately
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.autoplay = true;

    const attemptPlay = () => {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            console.log('Video started playing successfully');
            setIsVideoLoaded(true);
            setVideoError(false);
          })
          .catch((error) => {
            console.log('Play failed:', error);
            // Multiple retry attempts with increasing delays
            setTimeout(() => attemptPlay(), 500);
            setTimeout(() => attemptPlay(), 1500);
            setTimeout(() => attemptPlay(), 3000);
          });
      }
    };

    const handleVideoCanPlay = () => {
      console.log('Video can play - attempting autoplay');
      attemptPlay();
    };

    const handleVideoLoadedData = () => {
      console.log('Video data loaded - attempting autoplay');
      attemptPlay();
    };

    const handleVideoError = (e) => {
      console.log('Video failed to load:', e);
      setVideoError(true);
    };

    // Add event listeners
    video.addEventListener('loadeddata', handleVideoLoadedData);
    video.addEventListener('canplay', handleVideoCanPlay);
    video.addEventListener('error', handleVideoError);

    // Try to play immediately
    attemptPlay();

    // Cleanup
    return () => {
      video.removeEventListener('loadeddata', handleVideoLoadedData);
      video.removeEventListener('canplay', handleVideoCanPlay);
      video.removeEventListener('error', handleVideoError);
    };
  }, []);

  // Intersection Observer to ensure video plays when in viewport
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && video.paused) {
            console.log('Video in viewport, attempting to play');
            video.play().catch(console.log);
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(video);

    return () => {
      observer.disconnect();
    };
  }, []);

  // Slider functionality for mobile
  const nextSlide = () => {
    if (sliderRef.current) {
      const container = sliderRef.current;
      const itemWidth = container.querySelector('.sliderItem')?.offsetWidth || 200;
      const maxScroll = container.scrollWidth - container.clientWidth;
      const newScroll = Math.min(container.scrollLeft + itemWidth, maxScroll);
      
      container.scrollTo({
        left: newScroll,
        behavior: 'smooth'
      });
    }
  };

  const prevSlide = () => {
    if (sliderRef.current) {
      const container = sliderRef.current;
      const itemWidth = container.querySelector('.sliderItem')?.offsetWidth || 200;
      const newScroll = Math.max(container.scrollLeft - itemWidth, 0);
      
      container.scrollTo({
        left: newScroll,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      {/* Background Video Section */}
      <div id="background-video" className={styles.backgroundVideo}>
        <div className={`${styles.section} ${styles.sectionFullWidth} ${styles.colorSchemeWhite}`}>
          <div className={`${styles.videoSection} ${styles.bgVideoSection} ${styles.videoSectionFullWidth} ${styles.relative} ${styles.flex} ${styles.mxAuto} ${styles.overflowHidden} ${styles.justifyCenter} ${styles.itemsCenter}`}>
            <div className={`${styles.container} ${styles.mdDownPxl} ${styles.flex} ${styles.mdDownCenter} ${styles.justifyCenter} ${styles.itemsCenter}`}>
              <div className={`${styles.textOverlay} ${styles.textCenter} ${styles.mdDownTextCenter}`} data-cc-animate>
                <div className={`${styles.textOverlayBlock} ${styles.rte} ${styles.enlargeText}`}>
                  <h2>
                    Americas Top Rated<br/>Water Filtration Company!
                  </h2>
                </div>
              </div>
            </div>
            <div className={`${styles.videoSectionMedia} ${styles.block} ${styles.wFull} ${styles.verticalCenter} ${styles.absolute} ${styles.top0} ${styles.left0} ${styles.hFull}`}>
              <div className={`${styles.videoSectionBgVideo} ${styles.block} ${styles.pointerEventsNone} ${styles.absolute} ${styles.top0} ${styles.left0} ${styles.wFull} ${styles.hFull}`}>
                <div className={`${styles.hasVideo} ${styles.block} ${styles.wFull} ${styles.hFull}`} data-video-id="background-video" data-autoplay="true" data-background="true" data-description="">
                  <video 
                    ref={videoRef}
                    playsInline 
                    autoPlay 
                    muted 
                    loop 
                    preload="auto"
                    webkit-playsinline="true"
                    x-webkit-airplay="allow"
                    aria-label="lifeioninzers homepagevideo compressed"
                    className={`${styles.video} ${isVideoLoaded && !videoError ? styles.videoVisible : styles.videoHidden}`}
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      zIndex: 1
                    }}
                    onLoadStart={() => console.log('Video load started')}
                    onLoadedData={() => console.log('Video data loaded')}
                    onCanPlay={() => console.log('Video can play')}
                    onPlay={() => console.log('Video playing')}
                    onError={(e) => console.log('Video error:', e)}
                    onPause={() => {
                      console.log('Video paused, attempting to resume');
                      if (videoRef.current) {
                        videoRef.current.play().catch(console.log);
                      }
                    }}
                  >
                    <source src="https://lifeionizers.com/cdn/shop/videos/c/vp/a917f44135144e5fbeaecd172d52aa01/a917f44135144e5fbeaecd172d52aa01.HD-1080p-2.5Mbps-39343849.mp4?v=0" type="video/mp4" />
                    <Image 
                      loading="lazy" 
                      alt="lifeioninzers homepagevideo compressed" 
                      src="https://lifeionizers.com/cdn/shop/files/preview_images/a917f44135144e5fbeaecd172d52aa01.thumbnail.0000000000_small.jpg?v=1733526164"
                      width={1920}
                      height={1080}
                    />
                  </video>
                </div>
                <div className={`${styles.media} ${styles.mediaHasOverlay} ${styles.absolute} ${styles.top0} ${styles.left0} ${styles.wFull} ${styles.hFull}`}>
                  <img 
                    srcSet="https://lifeionizers.com/cdn/shop/files/preview_images/a917f44135144e5fbeaecd172d52aa01.thumbnail.0000000000.jpg?v=1733526164&width=937 750w, https://lifeionizers.com/cdn/shop/files/preview_images/a917f44135144e5fbeaecd172d52aa01.thumbnail.0000000000.jpg?v=1733526164&width=1070 856w, https://lifeionizers.com/cdn/shop/files/preview_images/a917f44135144e5fbeaecd172d52aa01.thumbnail.0000000000.jpg?v=1733526164&width=1800 1440w, https://lifeionizers.com/cdn/shop/files/preview_images/a917f44135144e5fbeaecd172d52aa01.thumbnail.0000000000.jpg?v=1733526164&width=2100 1680w, https://lifeionizers.com/cdn/shop/files/preview_images/a917f44135144e5fbeaecd172d52aa01.thumbnail.0000000000.jpg?v=1733526164&width=2400 1920w" 
                    src="https://lifeionizers.com/cdn/shop/files/preview_images/a917f44135144e5fbeaecd172d52aa01.thumbnail.0000000000.jpg?v=1733526164&width=1680" 
                    className={`${styles.imgFit} ${styles.objectCenter} ${isVideoLoaded && !videoError ? styles.videoPlayedHidden : styles.videoPlayedVisible}`} 
                    loading="eager" 
                    width="2400.0" 
                    height="1350" 
                    alt="lifeioninzers homepagevideo compressed"
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      zIndex: 0
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Icons with Text Section */}
      <section id="icons-with-text" className={styles.iconsWithText}>
        <div className={`${styles.section} ${styles.sectionFullWidth} ${styles.sectionPaddedMedium}`}>
          <div className={styles.container}>
            <div className={`${styles.carousel} ${styles.block} ${styles.relative}`}>
              <div className={`${styles.sliderNav} ${styles.slideNavInline} ${styles.flex} ${styles.justifyBetween} ${styles.absolute} ${styles.top0} ${styles.hFull}`}>
                <button 
                  type="button" 
                  className={`${styles.sliderNavBtn} ${styles.tapTarget} ${styles.tapTargetLeft} ${styles.btn} ${styles.textCurrent} ${styles.hasLtrIcon}`} 
                  name="prev" 
                  aria-controls="slider-icons-with-text"
                  onClick={prevSlide}
                >
                  <span className={styles.visuallyHidden}>Previous</span>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" role="presentation" className={styles.icon}>
                    <path d="m6.797 11.625 8.03-8.03 1.06 1.06-6.97 6.97 6.97 6.97-1.06 1.06z"/>
                  </svg>
                </button>
                <button 
                  type="button" 
                  className={`${styles.sliderNavBtn} ${styles.tapTarget} ${styles.tapTargetRight} ${styles.btn} ${styles.textCurrent} ${styles.hasLtrIcon}`} 
                  name="next" 
                  aria-controls="slider-icons-with-text"
                  onClick={nextSlide}
                >
                  <span className={styles.visuallyHidden}>Next</span>
                  <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false" role="presentation" className={styles.icon}>
                    <path d="m9.693 4.5 7.5 7.5-7.5 7.5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                  </svg>
                </button>
              </div>
              <div 
                ref={sliderRef}
                className={`${styles.slider} ${styles.sliderContained} ${styles.relative} ${styles.sliderNoScrollbar}`} 
                id="slider-icons-with-text"
              >
                <ul className={`${styles.sliderGrid} ${styles.grid} ${styles.gridFlowCol} ${styles.gapTheme} ${styles.autoCols1} ${styles.smAutoCols2} ${styles.mdAutoCols3} ${styles.lgAutoCols4}`}>
                  <li className={`${styles.sliderItem} ${styles.flex} ${styles.justifyCenter} ${styles.itemsCenter}`} data-cc-animate data-cc-animate-delay="0.07s">
                    <img 
                      src="//lifeionizers.com/cdn/shop/files/icon1-5.png?v=1748995135&width=28" 
                      alt="icon 5" 
                      srcSet="//lifeionizers.com/cdn/shop/files/icon1-5.png?v=1748995135&width=28 28w" 
                      width="28" 
                      height="28" 
                      loading="lazy" 
                    />
                    <div className={`${styles.iconsWithTextText} ${styles.rte}`}>
                      <div className={`${styles.rte} ${styles.textBodyMedium}`}>
                        <h3>Eliminate 2000</h3>
                        <p>Plastic Bottles Per Year</p>
                      </div>
                    </div>
                  </li>
                  <li className={`${styles.sliderItem} ${styles.flex} ${styles.justifyCenter} ${styles.itemsCenter}`} data-cc-animate data-cc-animate-delay="0.14s">
                    <img 
                      src="//lifeionizers.com/cdn/shop/files/icon2-5.png?v=1748995153&width=28" 
                      alt="icon2" 
                      srcSet="//lifeionizers.com/cdn/shop/files/icon2-5.png?v=1748995153&width=28 28w" 
                      width="28" 
                      height="28" 
                      loading="lazy" 
                    />
                    <div className={`${styles.iconsWithTextText} ${styles.rte}`}>
                      <div className={`${styles.rte} ${styles.textBodyMedium}`}>
                        <h3>Lifetime</h3>
                        <p>Warranty</p>
                      </div>
                    </div>
                  </li>
                  <li className={`${styles.sliderItem} ${styles.flex} ${styles.justifyCenter} ${styles.itemsCenter}`} data-cc-animate data-cc-animate-delay="0.21s">
                    <img 
                      src="//lifeionizers.com/cdn/shop/files/icon3-4.png?v=1748995147&width=28" 
                      alt="icon3" 
                      srcSet="//lifeionizers.com/cdn/shop/files/icon3-4.png?v=1748995147&width=28 28w" 
                      width="28" 
                      height="28" 
                      loading="lazy" 
                    />
                    <div className={`${styles.iconsWithTextText} ${styles.rte}`}>
                      <div className={`${styles.rte} ${styles.textBodyMedium}`}>
                        <h3>Custom</h3>
                        <p>Filtration</p>
                      </div>
                    </div>
                  </li>
                  <li className={`${styles.sliderItem} ${styles.flex} ${styles.justifyCenter} ${styles.itemsCenter}`} data-cc-animate data-cc-animate-delay="0.28s">
                    <img 
                      src="//lifeionizers.com/cdn/shop/files/experience.png?v=1748995164&width=28" 
                      alt="experience" 
                      srcSet="//lifeionizers.com/cdn/shop/files/experience.png?v=1748995164&width=28 28w" 
                      width="28" 
                      height="28" 
                      loading="lazy" 
                    />
                    <div className={`${styles.iconsWithTextText} ${styles.rte}`}>
                      <div className={`${styles.rte} ${styles.textBodyMedium}`}>
                        <h3>Experience</h3>
                        <p>28 Years of Experience</p>
                      </div>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Logo List Section */}
      <section id="logo-list" className={styles.logoList}>
        <div className={`${styles.section} ${styles.sectionPadded} ${styles.sectionFullWidth} ${styles.colorSchemeNoBtns} ${styles.colorScheme1}`}>
          <div className={styles.container}>
            <ul className={`${styles.logoListGrid} ${styles.grid} ${styles.gridCols2} ${styles.smFlex} ${styles.smFlexWrap} ${styles.justifyCenter} ${styles.gapXTheme} ${styles.gapYTheme}`} role="list" data-cc-animate>
              <li className={`${styles.flex} ${styles.itemsCenter} ${styles.justifyCenter}`}>
                <div className={`${styles.logoListLogo} ${styles.textCenter}`} id="block-logo-trustpilot">
                  <img 
                    srcSet="//lifeionizers.com/cdn/shop/files/TrustPilot_Rating.png?v=1735933212&width=150, //lifeionizers.com/cdn/shop/files/TrustPilot_Rating.png?v=1735933212&width=300 2x" 
                    src="//lifeionizers.com/cdn/shop/files/TrustPilot_Rating.png?v=1735933212&width=300" 
                    className={styles.wAuto} 
                    style={{objectPosition: '50.0% 50.0%'}} 
                    loading="lazy" 
                    width="300" 
                    height="200" 
                    alt="TrustPilot Rating" 
                  />
                </div>
              </li>
              <li className={`${styles.flex} ${styles.itemsCenter} ${styles.justifyCenter}`}>
                <div className={`${styles.logoListLogo} ${styles.textCenter}`} id="block-logo-a-rating">
                  <img 
                    srcSet="//lifeionizers.com/cdn/shop/files/A_Rating.png?v=1735933212&width=150, //lifeionizers.com/cdn/shop/files/A_Rating.png?v=1735933212&width=300 2x" 
                    src="//lifeionizers.com/cdn/shop/files/A_Rating.png?v=1735933212&width=300" 
                    className={styles.wAuto} 
                    style={{objectPosition: '50.0% 50.0%'}} 
                    loading="lazy" 
                    width="300" 
                    height="200" 
                    alt="A Rating" 
                  />
                </div>
              </li>
              <li className={`${styles.flex} ${styles.itemsCenter} ${styles.justifyCenter}`}>
                <div className={`${styles.logoListLogo} ${styles.textCenter}`} id="block-logo-google">
                  <img 
                    srcSet="//lifeionizers.com/cdn/shop/files/Google_Rating.png?v=1735933211&width=150, //lifeionizers.com/cdn/shop/files/Google_Rating.png?v=1735933211&width=300 2x" 
                    src="//lifeionizers.com/cdn/shop/files/Google_Rating.png?v=1735933211&width=300" 
                    className={styles.wAuto} 
                    style={{objectPosition: '50.0% 50.0%'}} 
                    loading="lazy" 
                    width="300" 
                    height="200" 
                    alt="Google Rating" 
                  />
                </div>
              </li>
              <li className={`${styles.flex} ${styles.itemsCenter} ${styles.justifyCenter}`}>
                <div className={`${styles.logoListLogo} ${styles.textCenter}`} id="block-logo-newyork">
                  <img 
                    srcSet="//lifeionizers.com/cdn/shop/files/Newyork_raing.png?v=1735933211&width=150, //lifeionizers.com/cdn/shop/files/Newyork_raing.png?v=1735933211&width=300 2x" 
                    src="//lifeionizers.com/cdn/shop/files/Newyork_raing.png?v=1735933211&width=300" 
                    className={styles.wAuto} 
                    style={{objectPosition: '50.0% 50.0%'}} 
                    loading="lazy" 
                    width="300" 
                    height="200" 
                    alt="Newyork raing" 
                  />
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}