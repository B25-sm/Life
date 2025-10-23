'use client';

import React, { useState } from 'react';
import styles from '@/styles/financeStyling/BenefitsList.module.css';

const BenefitsList = () => {
  const [activePopup, setActivePopup] = useState(null);

  const benefits = [
    {
      id: 1,
      icon: '💧',
      title: 'Clean, Purified Water',
      description: 'Enjoy crystal-clear, healthy water with Life Ionizers\' advanced filtration system. Our ionizers effectively remove toxins, chlorine, heavy metals, and harmful contaminants, ensuring every sip is safe, pure, and refreshing. Using cutting-edge filtration technology, our systems eliminate impurities while preserving essential minerals for optimal hydration. Experience the benefits of alkaline water with superior purification—better taste, better health, and total peace of mind!',
      popupId: 'benefit-1'
    },
    {
      id: 2,
      icon: '⚡',
      title: 'Enhanced Energy & Metabolism',
      description: 'Boost your energy and metabolism with alkaline water! By helping to maintain an optimal pH balance, Life Ionizers\' water supports cellular hydration and nutrient absorption, ensuring your body functions at its best. Proper hydration enhances energy levels, digestion, and overall wellness, reducing acidity and fatigue. Stay refreshed, revitalized, and ready to take on the day with every sip of pure, ionized water!',
      popupId: 'benefit-2'
    },
    {
      id: 3,
      icon: '💰',
      title: 'Save Money on Bottled Water',
      description: 'Stop wasting money on expensive bottled water! With Life Ionizers, you get unlimited fresh alkaline water right from your tap—no more frequent trips to the store or plastic waste. Our advanced filtration system ensures clean, great-tasting water at a fraction of the cost of bottled brands. Make the smart switch today and enjoy healthier hydration while saving money and reducing your environmental impact!',
      popupId: 'benefit-3'
    }
  ];

  const openPopup = (popupId) => {
    setActivePopup(popupId);
  };

  const closePopup = () => {
    setActivePopup(null);
  };

  return (
    <div className={styles.benefitsListSection}>
      <div className={styles.section}>
        <div className={styles.container}>
          <h3 className={styles.sectionHeading}>The Benefits of Owning a Life Ionizer</h3>
          <div className={styles.benefitsGrid}>
            {benefits.map((benefit) => (
              <div key={benefit.id} className={styles.benefitItem}>
                <div className={styles.benefitIcon}>{benefit.icon}</div>
                <div className={styles.benefitContent}>
                  <h2 className={styles.benefitTitle}>{benefit.title}</h2>
                  <p className={styles.benefitDescription}>{benefit.description}</p>
                  {/*<button 
                    className={styles.readMoreButton} 
                    onClick={() => openPopup(benefit.popupId)}
                  >
                    Read More
            </button>*/}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Popup Modals */}
      {benefits.map((benefit) => (
        <div
          key={benefit.popupId}
          className={`${styles.popupOverlay} ${activePopup === benefit.popupId ? styles.active : ''}`}
          onClick={closePopup}
        >
          <div className={styles.popupContent} onClick={(e) => e.stopPropagation()}>
            <h2>{benefit.title}</h2>
            <div className={styles.popupDescription}>
              <p>{benefit.description}</p>
            </div>
            <button className={styles.popupClose} onClick={closePopup}>
              Close
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BenefitsList;