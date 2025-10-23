'use client';

import { useEffect, useState } from 'react';
import styles from '@/styles/homeStylings/HealthyWaterSolutions.module.css';

export default function HealthyWaterSolutions() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    if (typeof window !== 'undefined' && !customElements.get('lottie-player')) {
      import('@lottiefiles/lottie-player');
    }
  }, []);

  const solutions = [
    {
      lottie: "https://cdn.lottielab.com/l/269d7DrMANL8oJ.json",
      title: "Healthier Happier Garden"
    },
    {
      lottie: "https://cdn.lottielab.com/l/3J6FtCFsmZFNVm.json",
      title: "Cleaner Dishes, Safer Food"
    },
    {
      lottie: "https://cdn.lottielab.com/l/CfbdmyyYEXHARM.json",
      title: "Filter Every Shower And Faucet In Your Home"
    },
    {
      lottie: "https://cdn.lottielab.com/l/9DYYLhBr4qn24m.json",
      title: "Appliance protection and longevity"
    },
    {
      lottie: "https://cdn.lottielab.com/l/5jtxi67HhcLc6i.json",
      title: "Pet safe water"
    },
    {
      lottie: "https://cdn.lottielab.com/l/9q5YatHwjG4CNJ.json",
      title: "Improve Your Skin and Hair"
    },
    {
      lottie: "https://cdn.lottielab.com/l/YoLvCmZAVVr7u0.json",
      title: "Healthier Happier Garden"
    },
    {
      lottie: "https://cdn.lottielab.com/l/32Jq68u6vbsxJE.json",
      title: "Protect your home from Volatile organic compounds"
    }
  ];

  return (
    <section id="healthy-water-solutions" className={styles.healthyWaterSolutions}>
      <div className={styles.newLifeHealthyWaterSolutionSec}>
        <div className={styles.container}>
          <div className={`${styles.cmnTitle} ${styles.textCenter}`}>
            <h2>Life Ionizer Healthy Water Solutions</h2>
            <p>
              <br/>
              Say goodbye to chlorine, sediment, and heavy metals. Our <strong>Whole House Solutions</strong>
              provide the ultimate in water purification and filtration, protecting your family&apos;s health, leaving your skin and hair softer, and extending the life of your appliances.
            </p>
          </div>
          <div className={styles.newLifeHealthyWaterSolutionHolder}>
            <div className={styles.newLifeHealthyOverlayimg}>
              <img 
                src="//lifeionizers.com/cdn/shop/files/new-product1.png?v=1758196505" 
                alt="Water filtration system"
                loading="lazy"
              />
            </div>
            <div className={styles.newLifeHealthyWaterSolutionCustomRow}>
              <div className={styles.newLifeHealthyWaterSolutionItem}>
                {solutions.slice(0, 4).map((solution, index) => (
                  <div key={index} className={styles.newLifeHealthyWaterSolutionEachItem}>
                    <div className={styles.itemLeft}>
                      {isClient && (
                        <lottie-player 
                          src={solution.lottie} 
                          background="transparent" 
                          speed="1" 
                          style={{width: '44px', height: '44px'}} 
                          loop 
                          autoplay
                        ></lottie-player>
                      )}
                    </div>
                    <div className={styles.itemRight}>
                      <h3>{solution.title}</h3>
                    </div>
                  </div>
                ))}
              </div>
              <div className={styles.newLifeHealthyWaterSolutionItem}>
                {solutions.slice(4, 8).map((solution, index) => (
                  <div key={index + 4} className={styles.newLifeHealthyWaterSolutionEachItem}>
                    <div className={styles.itemLeft}>
                      {isClient && (
                        <lottie-player 
                          src={solution.lottie} 
                          background="transparent" 
                          speed="1" 
                          style={{width: '44px', height: '44px'}} 
                          loop 
                          autoplay
                        ></lottie-player>
                      )}
                    </div>
                    <div className={styles.itemRight}>
                      <h3>{solution.title}</h3>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}