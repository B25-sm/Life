'use client';

import React from 'react';
import styles from '@/styles/AboutStyles/MediaSections.module.css';

const MediaSections = () => {

  const mediaItems = [
    {
      id: 1,
      image: "https://lifeionizers.com/cdn/shop/files/Yellow_Bar.png?v=1741814833&width=536",
      srcSet: "https://lifeionizers.com/cdn/shop/files/Yellow_Bar.png?v=1741814833&width=300 300w, https://lifeionizers.com/cdn/shop/files/Yellow_Bar.png?v=1741814833&width=468 300w",
      sizes: "(min-width: 1024px) 536px, (min-width: 769px) calc((50vw - 40px)  9px), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)",
      alt: "Yellow Bar",
      width: 468,
      height: 264,
      paddingTop: "56.33333333333334%"
    },
    {
      id: 2,
      image: "https://lifeionizers.com/cdn/shop/files/years_of_reaserch.png?v=1740866076&width=536",
      srcSet: "https://lifeionizers.com/cdn/shop/files/years_of_reaserch.png?v=1740866076&width=690 690w, https://lifeionizers.com/cdn/shop/files/years_of_reaserch.png?v=1740866076&width=800 800w, https://lifeionizers.com/cdn/shop/files/years_of_reaserch.png?v=1740866076&width=837 536w, https://lifeionizers.com/cdn/shop/files/years_of_reaserch.png?v=1740866076&width=1250 800w",
      sizes: "(min-width: 1024px) 536px, (min-width: 769px) calc((50vw - 40px)  9px), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)",
      alt: "years of reaserch",
      width: 1250,
      height: 1250,
      paddingTop: "100.0%",
      title: "YEARS OF RESEARCH",
      content: "Gaining knowledge from all avenues of health, Life Ionizers was created to help you reclaim your health as it did for the founder.",
      scale: "0.84"
    },
    {
      id: 3,
      image: "https://lifeionizers.com/cdn/shop/files/Manufacturing_quality.png?v=1740866076&width=536",
      srcSet: "https://lifeionizers.com/cdn/shop/files/Manufacturing_quality.png?v=1740866076&width=690 690w, https://lifeionizers.com/cdn/shop/files/Manufacturing_quality.png?v=1740866076&width=800 800w, https://lifeionizers.com/cdn/shop/files/Manufacturing_quality.png?v=1740866076&width=837 536w, https://lifeionizers.com/cdn/shop/files/Manufacturing_quality.png?v=1740866076&width=1250 800w",
      sizes: "(min-width: 1024px) 536px, (min-width: 769px) calc((50vw - 40px)  9px), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)",
      alt: "Manufacturing quality",
      width: 1250,
      height: 1250,
      paddingTop: "100.0%",
      title: "Manufacturing = Quality",
      content: "Engineers with decades of experience and a factory with quality control like no other all came together to create the first Life Water Ionizer.",
      scale: "0.84",
      reverse: false
    },
    {
      id: 4,
      image: "https://lifeionizers.com/cdn/shop/files/Lifetime_Warranties.png?v=1740866076&width=536",
      srcSet: "https://lifeionizers.com/cdn/shop/files/Lifetime_Warranties.png?v=1740866076&width=690 690w, https://lifeionizers.com/cdn/shop/files/Lifetime_Warranties.png?v=1740866076&width=800 800w, https://lifeionizers.com/cdn/shop/files/Lifetime_Warranties.png?v=1740866076&width=837 536w, https://lifeionizers.com/cdn/shop/files/Lifetime_Warranties.png?v=1740866076&width=1250 800w",
      sizes: "(min-width: 1024px) 536px, (min-width: 769px) calc((50vw - 40px)  9px), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)",
      alt: "Lifetime Warranties",
      width: 1250,
      height: 1250,
      paddingTop: "100.0%",
      title: "Lifetime Warranties",
      content: "We are proud to be the first water ionizer company to offer a lifetime warranty.",
      scale: "0.84",
      reverse: true
    },
    {
      id: 5,
      image: "https://lifeionizers.com/cdn/shop/files/Yellow_Bar.png?v=1741814833&width=536",
      srcSet: "https://lifeionizers.com/cdn/shop/files/Yellow_Bar.png?v=1741814833&width=300 300w, https://lifeionizers.com/cdn/shop/files/Yellow_Bar.png?v=1741814833&width=468 300w",
      sizes: "(min-width: 1024px) 536px, (min-width: 769px) calc((50vw - 40px)  9px), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)",
      alt: "Yellow Bar",
      width: 468,
      height: 264,
      paddingTop: "56.33333333333334%",
      reverse: true
    }
  ];

  return (
    <div className={styles.mediaSections}>
      {mediaItems.map((item,i) => (
        <div key={item.id} className={styles.mediaSection}>
          <div className={styles.section}>
            <div className={styles.container}>
              <div className={`${styles.mediaWithText} ${ i % 2 === 0 ? styles.reverse : ''}`}>
                <div className={styles.mediaWithTextMedia} style={{ '--media-scale': item.scale || '1.0' }}>
                  <div className={styles.media} style={{ paddingTop: item.paddingTop }}>
                    <picture>
                      <source 
                        srcSet={item.srcSet.split(', ')[0]} 
                        media="(max-width: 600px)" 
                        width="300" 
                        height="169"
                      />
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
                    </picture>
                  </div>
                </div>
                <div className={styles.mediaWithTextText}>
                  <div className={styles.textCenter}>
                    {item.title && (
                      <h2 className={styles.sectionHeading}>{item.title}</h2>
                    )}
                    {item.content && (
                      <div className={styles.sectionContent}>
                        <p>{item.content}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MediaSections;