'use client';

import { useEffect, useState } from 'react';
import styles from '@/styles/homeStylings/BenefitsEveryGlass.module.css';

export default function BenefitsEveryGlass() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    if (typeof window !== 'undefined' && !customElements.get('lottie-player')) {
      import('@lottiefiles/lottie-player');
    }
  }, []);

  return (
    <section id="benefits-every-glass" className={styles.benefitsEveryGlass}>
      <div className={styles.benefitWrap}>
        <div className={styles.container}>
          <div className={styles.row}>
            <div className={styles.colMd4}>
              <div className={styles.lotieHolder}>
                <div className={styles.lotieBox}>
                  {isClient && (
                    <lottie-player 
                      src="https://cdn.lottielab.com/l/36Qv4DJ6uTJYoy.json" 
                      background="transparent" 
                      speed="1" 
                      style={{width: '150px', height: '150px'}} 
                      loop 
                      autoplay
                    ></lottie-player>
                  )}
                  <h4>Boost Your Immunity from the Inside Out</h4>
                </div>
                <div className={styles.lotieBox}>
                  {isClient && (
                    <lottie-player 
                      src="https://cdn.lottielab.com/l/79Ew3FfCLdJ5Nn.json" 
                      background="transparent" 
                      speed="1" 
                      style={{width: '150px', height: '150px'}} 
                      loop 
                      autoplay
                    ></lottie-player>
                  )}
                  <h4>Hydrogen Water</h4>
                </div>
              </div>
            </div>
            <div className={styles.colMd4}>
              <div className={styles.healthBenefitsImg}>
                <img 
                  src="https://lifeionizers.com/cdn/shop/files/m_1.webp?v=1758173284" 
                  alt="Health benefits illustration" 
                  loading="lazy" 
                  fetchPriority="auto"
                />
              </div>
            </div>
            <div className={styles.colMd4}>
              <div className={styles.lotieHolder}>
                <div className={styles.lotieBox}>
                  {isClient && (
                    <lottie-player 
                      src="https://cdn.lottielab.com/l/7P6LJ425dwvv8e.json" 
                      background="transparent" 
                      speed="1" 
                      style={{width: '150px', height: '150px'}} 
                      loop 
                      autoplay
                    ></lottie-player>
                  )}
                  <h4>Free Radicals? No thanks.</h4>
                </div>
                <div className={styles.lotieBox}>
                  {isClient && (
                    <lottie-player 
                      src="https://cdn.lottielab.com/l/3b11RTw2LWvsAE.json" 
                      background="transparent" 
                      speed="1" 
                      style={{width: '150px', height: '150px'}} 
                      loop 
                      autoplay
                    ></lottie-player>
                  )}
                  <h4>Boost Your Energy/Fuel Your Cells</h4>
                </div>
              </div>
            </div>
            <div className={styles.col12}>
              <div className={styles.lotieHolder}>
                <div className={styles.lotieBox}>
                  {isClient && (
                    <lottie-player 
                      src="https://cdn.lottielab.com/l/7wRR77m1Tbo5QX.json" 
                      background="transparent" 
                      speed="1" 
                      style={{width: '150px', height: '150px'}} 
                      loop 
                      autoplay
                    ></lottie-player>
                  )}
                  <h4>Detoxification</h4>
                </div>
                <div className={styles.lotieBox}>
                  {isClient && (
                    <lottie-player 
                      src="https://cdn.lottielab.com/l/CUwKYKZQs6ZJri.json" 
                      background="transparent" 
                      speed="1" 
                      style={{width: '150px', height: '150px'}} 
                      loop 
                      autoplay
                    ></lottie-player>
                  )}
                  <h4>Neutralize acidity</h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}