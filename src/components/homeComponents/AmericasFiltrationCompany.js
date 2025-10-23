'use client';

import { useEffect, useState } from 'react';
import styles from '@/styles/homeStylings/AmericasFiltrationCompany.module.css';

export default function AmericasFiltrationCompany() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    if (typeof window !== 'undefined' && !customElements.get('lottie-player')) {
      import('@lottiefiles/lottie-player');
    }
  }, []);

  return (
    <section id="americas-filtration-company" className={styles.americasFiltrationCompany}>
      {isClient && (
        <lottie-player 
          src="https://cdn.lottielab.com/l/Du9YAT1NiUDZBi.json" 
          speed="1" 
          loop 
          autoplay
          className={styles.lottiePlayer}
        ></lottie-player>
      )}
      <div className={styles.container}>
        <div className={`${styles.cmnTitle} ${styles.textCenter}`}>
          <h2>Americas First and Highest Rated Water Filtration Company</h2>
        </div>
        <div className={styles.row}>
          <div className={`${styles.colXl4} ${styles.colMd4}`}>
            <div className={styles.lftImg}>
              <img 
                src="https://lifeionizers.com/cdn/shop/files/fil1.webp?v=1758173284" 
                alt="Water filtration system" 
                loading="lazy"
              />
            </div>
          </div>
          <div className={`${styles.colXl7} ${styles.colMd8}`}>
            <div className={styles.rgtText}>
              <p>
                Born in San Diego 29 years ago, our family-owned business has pioneered alkaline hydrogen antioxidant-rich water systems and custom whole-house solutions, selling over 600,000 units trusted by pro athletes and doctors, and earning 5-star TrustPilot and A BBB ratings for unmatched quality and performance.
              </p>
              <div className={styles.rgtImg}>
                <img 
                  src="https://lifeionizers.com/cdn/shop/files/fil2.webp?v=1758173284" 
                  alt="Water filtration technology" 
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}