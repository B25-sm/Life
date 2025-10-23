import React from 'react';
import styles from '@/styles/homeStylings/FreshWater.module.css';

const FreshWater = () => {
  return (
    <section id="shopify-section-template--25503188058400__fresh_water_jBy73m" className={`shopify-section ${styles.freshWater}`}>
      <div className="container">
        <div className={styles.row}>
          <div className={styles.intro}>
            <div className={styles.cmnTitle}>
              <h2>A Fresh Water Approach to Health</h2>
              <p>Are you aware of what&apos;s in your water? Hidden contaminants could be lurking in every glass or bottle. At Life Ionizers, our water experts meticulously analyze your unique water supply to uncover potential risks that may be affecting both your health and the water that touches your skin. With our state-of-the-art solutions, you can finally access the clean, safe water you deserve. Your water solutions are here—and so is the help you&apos;ve been looking for.</p>
            </div>
          </div>
          <div className="col-lg-5 col-6">
            <div className="appr_img">
              <img src="//lifeionizers.com/cdn/shop/files/appr_img.png?v=1758263217" alt="" />
            </div>
          </div>
          <div className="col-lg-2 col-6">
            <div className={styles.apprList}>
              <ul>
                <li className={styles.lineCut}>Presticide</li>
                <li className={styles.lineCut}>Fluoride</li>
                <li className={styles.lineCut}>Chemicals</li>
                <li className={styles.lineCut}>Heavy Metals</li>
                <li className={styles.lineCut}>Microplastics</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FreshWater;