import React, { useEffect, useRef } from 'react';
import styles from '@/styles/homeStylings/LottieAnimation.module.css';

const WaterAnimationSection = () => {
  const animationContainerRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    // Load Lottie script dynamically
    const loadLottieScript = () => {
      return new Promise((resolve, reject) => {
        if (typeof window !== 'undefined' && window.lottie) {
          resolve();
          return;
        }

        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lottie-web/5.10.1/lottie.min.js';
        script.onload = () => {
          console.log('Lottie script loaded');
          resolve();
        };
        script.onerror = () => {
          console.error('Failed to load Lottie script');
          reject();
        };
        document.head.appendChild(script);
      });
    };

    const initializeAnimation = async () => {
      try {
        await loadLottieScript();
        
        if (animationContainerRef.current && window.lottie) {
          console.log('Initializing Lottie animation...');
          
          animationRef.current = window.lottie.loadAnimation({
            container: animationContainerRef.current,
            path: 'https://cdn.shopify.com/s/files/1/0792/4026/6016/files/whole_animation_upscaledtext_2_1.json?v=1733615194',
            renderer: 'svg',
            loop: true,
            autoplay: false,
          });

          console.log('Lottie animation loaded:', animationRef.current);

          // Intersection Observer to detect when the section is in view
          const observer = new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  console.log('Animation playing');
                  if (animationRef.current) {
                    animationRef.current.play();
                  }
                } else {
                  console.log('Animation stopping');
                  if (animationRef.current) {
                    animationRef.current.stop();
                  }
                }
              });
            },
            {
              threshold: 0.5,
            }
          );

          observer.observe(animationContainerRef.current);

          // Cleanup function
          return () => {
            if (animationRef.current) {
              animationRef.current.destroy();
            }
            observer.disconnect();
          };
        } else {
          console.log('Container not ready:', animationContainerRef.current);
        }
      } catch (error) {
        console.error('Error initializing animation:', error);
      }
    };

    // Small delay to ensure DOM is ready
    const timer = setTimeout(() => {
      initializeAnimation();
    }, 100);

    return () => {
      clearTimeout(timer);
      if (animationRef.current) {
        animationRef.current.destroy();
      }
    };
  }, []);

  return (
    <section id="shopify-section-template--25503188058400__custom_liquid_yMHATX" className={`shopify-section cc-custom-liquid ${styles.shopifySection}`}>
      <div className="section relative section--full-width" data-cc-animate>
        <div id="lottie-animation-container" className={styles.lottieAnimationContainer} ref={animationContainerRef}>
            
        </div>
      </div>
    </section>
  );
};

export default WaterAnimationSection;