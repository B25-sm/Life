'use client';

import { useEffect, useRef } from 'react';
import styles from '@/styles/homeStylings/SeparationOfIons.module.css';

export default function SeparationOfIons() {
  const counterRefs = useRef([]);

  useEffect(() => {
    const animateCounter = (counter) => {
      const targetValue = parseInt(counter.getAttribute("data-counter"));
      const animationDuration = 1000;
      const startTimestamp = performance.now();

      function updateCounter(timestamp) {
        const elapsed = timestamp - startTimestamp;
        const progress = Math.min(elapsed / animationDuration, 1);

        const currentValue = Math.floor(targetValue * progress);
        counter.textContent = currentValue;

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        }
      }

      requestAnimationFrame(updateCounter);
    };

    const startCounterAnimation = (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const counter = entry.target.querySelector(".counters");
          animateCounter(counter);
        }
      });
    };

    const observer = new IntersectionObserver(startCounterAnimation, {
      rootMargin: "0px",
      threshold: 0.2,
    });

    const counterBlocks = document.querySelectorAll(".count_start");
    counterBlocks.forEach((counterBlock) => {
      observer.observe(counterBlock);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section id="separation-of-ions" className={styles.separationOfIons}>
      <div className={styles.container}>
        <div className={styles.row}>
          <div className={`${styles.colLg6} ${styles.colMd5}`}>
            <div className={styles.counterImgWrap}>
              <div className={styles.row}>
                <div className={styles.col8}>
                  <div className={styles.counterImg}>
                    <img 
                      src="//lifeionizers.com/cdn/shop/files/cnt1.png?v=1758261024" 
                      alt="Water filtration system"
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className={styles.col4}>
                  <div className={styles.counterImg}>
                    <svg width="163" height="211" viewBox="0 0 163 211" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M81.4883 0.5C91.9917 0.500031 102.033 2.53212 111.263 6.2207C105.664 6.20709 98.9218 6.92364 91.083 9.20605H91.0811C82.042 11.8646 72.9137 18.0891 66.2061 26.1191C59.7089 33.8974 55.4436 43.419 55.7803 53.0947L55.8271 54.0322C56.4601 63.7162 61.0804 69.2233 66.5898 71.6787C72.057 74.1152 78.3593 73.5245 82.3447 71.1113L82.3438 71.1104C86.0189 68.8976 88.7206 66.0986 90.6348 62.1855C92.5419 58.2867 93.6554 53.3077 94.208 46.7539C94.5758 42.518 95.5644 36.8812 98.7227 31.6465L99.0352 31.1416C101.942 26.5611 106.565 22.3239 113.991 19.6982C120.168 17.5189 125.996 17.0049 130.669 17.2949C149.973 32.2317 162.435 55.7885 162.498 82.2725L162.477 82.2949V82.5C162.477 127.802 126.22 164.5 81.4883 164.5C36.7569 164.5 0.5 127.802 0.5 82.5C0.5 61.4059 8.35297 42.1946 21.2734 27.6631C-0.534259 72.2213 14.4651 115.934 48.0703 132.42C81.5795 148.858 110.475 134.466 122.751 123.088C130.465 115.939 134.52 106.964 134.08 98.5039C133.637 89.9937 126.671 81.2057 116.22 80.1377H116.219C111.647 79.6768 107.769 80.9 104.102 82.915C100.457 84.9176 96.9722 87.7338 93.2334 90.459C85.852 95.8392 77.2769 101.034 63.6777 99.8379L63.0264 99.7764C39.1421 97.3367 28.4806 78.0636 26.6133 65.5C24.9731 54.4899 25.7345 42.6544 28.6143 32.5732C31.4966 22.4829 36.4747 14.2347 43.1973 10.2695C54.5813 4.01357 67.6297 0.5 81.4883 0.5Z" stroke="url(#paint0_linear_2041_2)"></path>
                      <path d="M162.976 128.5C162.976 174.072 126.501 211 81.488 211C36.4747 211 0 174.072 0 128.5C0 105.98 8.89743 85.5913 23.3438 70.6991C-0.693617 116.15 14.1833 161.238 48.2901 177.971C81.5598 194.292 110.237 180.005 122.411 168.721C130.041 161.65 134.012 152.812 133.581 144.53C133.151 136.249 126.358 127.677 116.169 126.635C98.3979 124.844 91.2943 149.155 62.9756 146.274C38.7947 143.804 28.0078 124.287 26.1183 111.574C22.8176 89.4172 29.1797 63.9432 42.9564 55.8312C54.4131 49.5354 67.5439 46 81.488 46C92.9925 46 103.947 48.4215 113.897 52.7802C107.869 52.5138 100.287 53.0465 91.2226 55.6859C73.356 60.9406 55.0349 80.3367 56.3265 99.9991C57.5702 119.032 74.4084 121.332 82.086 116.683C89.2852 112.349 92.6098 105.762 93.7101 92.7105C94.0927 88.3033 95.1451 82.3465 98.6132 76.8739C101.579 72.2005 106.291 67.8902 113.825 65.2266C120.139 62.9988 126.095 62.4903 130.854 62.8051C150.395 77.8667 163 101.694 163 128.476L162.976 128.5Z" fill="#00B5E2"></path>
                      <defs>
                        <linearGradient id="paint0_linear_2041_2" x1="81.5" y1="0" x2="81.5" y2="74.5" gradientUnits="userSpaceOnUse">
                          <stop stopColor="#00B0A7"></stop>
                          <stop offset="1" stopColor="white"></stop>
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                </div>
                <div className={styles.col12}>
                  <div className={styles.counterImg}>
                    <img 
                      src="//lifeionizers.com/cdn/shop/files/cnt2.png?v=1758261024" 
                      alt="Water filtration technology"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={`${styles.colLg6} ${styles.colMd7}`}>
            <div className={styles.counterContent}>
              <div className={styles.cmnTitle}>
                <h2>The Separation of Ions What Sets it Apart</h2>
                <p>
                  Hydrogen-rich water is the future of hydration and vitality. Backed by growing scientific studies on molecular hydrogen&apos;s powerful antioxidant benefits, Life Ionizers provides superior water for health, energy, and cognitive focus. Plus, you get naturally-generated acidic water for household sterilization and beauty—all built on 29 years of trusted innovation.
                </p>
              </div>
              <div className={styles.counterSec}>
                <div className={`${styles.counterWrapper} ${styles.counter}`}>
                  <div className={`${styles.counterPart} ${styles.countStart}`} data-scroll data-scroll-speed="-1">
                    <div className={styles.countContent}>
                      <div className={styles.counterHolder}>
                        <div className={`${styles.counterNum} ${styles.counters}`} data-counter="1350">
                          <span>1350</span>
                        </div>
                        <div className={styles.countIcon}>
                          <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M7.16 0.936001V8.616H0.248V13.176H7.16V20.664H12.344V13.176H19.304V8.616H12.344V0.936001H7.16Z" fill="url(#paint0_linear_506_1700)"></path>
                            <defs>
                              <linearGradient id="paint0_linear_506_1700" x1="10" y1="40" x2="10" y2="-9" gradientUnits="userSpaceOnUse">
                                <stop stopColor="#00B5E2"></stop>
                                <stop offset="1" stopColor="#00B0A7"></stop>
                              </linearGradient>
                            </defs>
                          </svg>
                        </div>
                      </div>
                      <p>Scientific Studies</p>
                    </div>
                  </div>
                  <div className={`${styles.counterPart} ${styles.countStart}`} data-scroll data-scroll-speed="-1">
                    <div className={styles.countContent}>
                      <div className={styles.counterHolder}>
                        <div className={`${styles.counterNum} ${styles.counters}`} data-counter="45">
                          <span>45</span>
                        </div>
                        <div className={styles.countIcon}>
                          <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M7.16 0.936001V8.616H0.248V13.176H7.16V20.664H12.344V13.176H19.304V8.616H12.344V0.936001H7.16Z" fill="url(#paint0_linear_506_1700)"></path>
                            <defs>
                              <linearGradient id="paint0_linear_506_1700" x1="10" y1="40" x2="10" y2="-9" gradientUnits="userSpaceOnUse">
                                <stop stopColor="#00B5E2"></stop>
                                <stop offset="1" stopColor="#00B0A7"></stop>
                              </linearGradient>
                            </defs>
                          </svg>
                        </div>
                      </div>
                      <p>Health Benefits</p>
                    </div>
                  </div>
                  <div className={`${styles.counterPart} ${styles.countStart}`} data-scroll data-scroll-speed="-1">
                    <div className={styles.countContent}>
                      <div className={styles.counterHolder}>
                        <div className={`${styles.counterNum} ${styles.counters}`} data-counter="140">
                          <span>140</span>
                        </div>
                        <div className={styles.countIcon}>
                          <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M7.16 0.936001V8.616H0.248V13.176H7.16V20.664H12.344V13.176H19.304V8.616H12.344V0.936001H7.16Z" fill="url(#paint0_linear_506_1700)"></path>
                            <defs>
                              <linearGradient id="paint0_linear_506_1700" x1="10" y1="40" x2="10" y2="-9" gradientUnits="userSpaceOnUse">
                                <stop stopColor="#00B5E2"></stop>
                                <stop offset="1" stopColor="#00B0A7"></stop>
                              </linearGradient>
                            </defs>
                          </svg>
                        </div>
                      </div>
                      <p>Years of Research</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}