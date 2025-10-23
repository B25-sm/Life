import React from 'react';
import styles from '@/styles/AboutStyles/StatsSection.module.css';

const StatsSection = () => {
  const statsItems = [
    {
      id: 1,
      image: "https://lifeionizers.com/cdn/shop/files/About_UsL_LifeIonizers_wde1.png?v=1741814701&width=700",
      srcSet: "https://lifeionizers.com/cdn/shop/files/About_UsL_LifeIonizers_wde1.png?v=1741814701&width=575 460w, https://lifeionizers.com/cdn/shop/files/About_UsL_LifeIonizers_wde1.png?v=1741814701&width=875 700w, https://lifeionizers.com/cdn/shop/files/About_UsL_LifeIonizers_wde1.png?v=1741814701&width=1075 860w",
      sizes: "(min-width: 1388px) calc((1260px - 24px) / 2), (min-width: 1280px) calc((100vw - 152px) / 2), (min-width: 769px) calc((100vw - 88px) / 2), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)",
      alt: "MXL Life Ionizers",
      width: 1075,
      height: 1114,
      title: "1,000,000",
      subtitle: "Sold"
    },
    {
      id: 2,
      image: "https://lifeionizers.com/cdn/shop/files/About_us_Bottles.png?v=1741814666&width=700",
      srcSet: "https://lifeionizers.com/cdn/shop/files/About_us_Bottles.png?v=1741814666&width=418 335w",
      sizes: "(min-width: 1388px) calc((1260px - 24px) / 2), (min-width: 1280px) calc((100vw - 152px) / 2), (min-width: 769px) calc((100vw - 88px) / 2), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)",
      alt: "About us Bottles",
      width: 418,
      height: 472,
      title: "1,000,000,000",
      subtitle: "Plastic Bottles\nEliminiated"
    }
  ];

  return (
    <div className={styles.multiColumnSection}>
      <div className={styles.section}>
        <div className={styles.container}>
          <ul className={styles.imageGrid} role="list">
            {statsItems.map((item, index) => (
              <li 
                key={item.id} 
                className={styles.multiColumn}
                style={{ animationDelay: `${0.07 + (index * 0.07)}s` }}
              >
                <div className={styles.card}>
                  <div className={styles.cardMedia}>
                    <img
                      srcSet={item.srcSet}
                      sizes={item.sizes}
                      src={item.image}
                      className={styles.image}
                      style={{ objectPosition: '50.0% 50.0%' }}
                      loading="lazy"
                      width={item.width}
                      height={item.height}
                      alt={item.alt}
                    />
                  </div>
                  <div className={styles.cardInfo}>
                    <div className={styles.cardContent}>
                      <h2 className={styles.statTitle}>{item.title}</h2>
                      <h4 className={styles.statSubtitle}>
                        {item.subtitle.split('\n').map((line, i) => (
                          <React.Fragment key={i}>
                            {line}
                            {i < item.subtitle.split('\n').length - 1 && <br />}
                          </React.Fragment>
                        ))}
                      </h4>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default StatsSection;