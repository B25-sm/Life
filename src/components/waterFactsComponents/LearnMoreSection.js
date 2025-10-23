'use client';

import React from 'react';
import Link from 'next/link';
import styles from '@/styles/waterfactsStyling/LearnMoreSection.module.css';

const LearnMoreSection = () => {
  const learnMoreItems = [
    {
      id: 1,
      imageUrl: "https://lifeionizers.com/cdn/shop/files/AboutpHandORP.jpg?v=1741987912&width=700",
      imageSrcSet: "https://lifeionizers.com/cdn/shop/files/AboutpHandORP.jpg?v=1741987912&width=425 340w",
      alt: "AboutpHandORP",
      title: "About pH and ORP",
      description: "What are pH and Oxidation Reduction Potential (ORP)? They are measurements of some of the most important properties of drinking water. Learn about how pH and ORP influence the quality of water, and what kind of water a water ionizer makes.",
      link: "/pages/about-ph-and-orp",
      linkText: "Continue reading about pH and ORP…"
    },
    {
      id: 2,
      imageUrl: "https://lifeionizers.com/cdn/shop/files/AcidityintheBOdy.jpg?v=1741987912&width=700",
      imageSrcSet: "https://lifeionizers.com/cdn/shop/files/AcidityintheBOdy.jpg?v=1741987912&width=425 340w",
      alt: "AcidityintheBOdy",
      title: "Acidity in the Body",
      description: "The tissues and tissues of the body have varied pH levels, some are alkaline, and others are acidic. Some studies point to a link between acidity in the body and health problems. Learn about how acidity may affect the body.",
      link: "/pages/acidity-the-body",
      linkText: "Continue reading about acidity in the body…"
    },
    {
      id: 3,
      imageUrl: "https://lifeionizers.com/cdn/shop/files/AlkalineWaterBenefits.jpg?v=1741987912&width=700",
      imageSrcSet: "https://lifeionizers.com/cdn/shop/files/AlkalineWaterBenefits.jpg?v=1741987912&width=425 340w",
      alt: "AlkalineWaterBenefits",
      title: "Alkaline Water Benefits",
      description: "Alkaline water is relatively new to the US; most of the research done on alkaline water benefits has been done in Japan. Learn about some of the most promising research, what it reveals, and what remains to be studied.",
      link: "/pages/alkaline-water-benefits",
      linkText: "Continue reading about alkaline water benefits…"
    },
    {
      id: 4,
      imageUrl: "https://lifeionizers.com/cdn/shop/files/BottledWater.jpg?v=1741987912&width=700",
      imageSrcSet: "https://lifeionizers.com/cdn/shop/files/BottledWater.jpg?v=1741987912&width=425 340w",
      alt: "BottledWater",
      title: "Bottled Water Facts",
      description: "Bottled water can cost up to 200x more than tap water and may actually be nothing more than filtered tap water! One study done by the Environmental Working Group found toxins in 10 popular brands of bottled water.",
      link: "/pages/water-facts-bottled-water",
      linkText: "Continue reading about bottled water…"
    },
    {
      id: 5,
      imageUrl: "https://lifeionizers.com/cdn/shop/files/ProperHydration.jpg?v=1741987912&width=700",
      imageSrcSet: "https://lifeionizers.com/cdn/shop/files/ProperHydration.jpg?v=1741987912&width=425 340w",
      alt: "ProperHydration",
      title: "Proper Hydration",
      description: "Learn about the three-step process that LIFE Ionizers uses to filter and ionize water. To make sure the water you get is as clean as possible; every LIFE Ionizer includes a free pre-filter which is configured based on the toxins we find in your local water quality report.",
      link: "/pages/hydration",
      linkText: "Continue reading about proper hydration…"
    },
    {
      id: 6,
      imageUrl: "https://lifeionizers.com/cdn/shop/files/HowIonizersWork.jpg?v=1741987913&width=700",
      imageSrcSet: "https://lifeionizers.com/cdn/shop/files/HowIonizersWork.jpg?v=1741987913&width=425 340w",
      alt: "HowIonizersWork",
      title: "How Ionizers Work",
      description: "Proper hydration is essential for good health. Get the facts on hydration including how much you should drink. Athletes benefit from proper hydration as well. Studies on hydration have shown that as little as 2% dehydration impairs athletic performance.",
      link: "/pages/how-water-ionizers-work",
      linkText: "Continue reading about how ionizers work…"
    },
    {
      id: 7,
      imageUrl: "https://lifeionizers.com/cdn/shop/files/WhatisAcidicWater.jpg?v=1741987912&width=700",
      imageSrcSet: "https://lifeionizers.com/cdn/shop/files/WhatisAcidicWater.jpg?v=1741987912&width=425 340w",
      alt: "WhatisAcidicWater",
      title: "What is Acidic Water",
      description: "Acidic water has a pH of below 7. Acidic water is used externally, for hair and skin rather than consumed. Strong acidic water can be used to sanitize kitchen counters, cutting boards, and other surfaces.",
      link: "/pages/what-is-acidic-water",
      linkText: "Continue reading about what acidic water is…"
    },
    {
      id: 8,
      imageUrl: "https://lifeionizers.com/cdn/shop/files/WhatisAlkalineWater.jpg?v=1741987912&width=700",
      imageSrcSet: "https://lifeionizers.com/cdn/shop/files/WhatisAlkalineWater.jpg?v=1741987912&width=425 340w",
      alt: "WhatisAlkalineWater",
      title: "What is Alkaline Water",
      description: "Alkaline water has been consumed in Asia for decades to improve health. Discover the facts about alkaline water based on the latest research, and learn what the Mayo Clinic has to say about it.",
      link: "/pages/why-alkaline-water",
      linkText: "Continue reading about what alkaline water is…"
    },
    {
      id: 9,
      imageUrl: "https://lifeionizers.com/cdn/shop/files/WhatisIonizedWater.jpg?v=1741987912&width=700",
      imageSrcSet: "https://lifeionizers.com/cdn/shop/files/WhatisIonizedWater.jpg?v=1741987912&width=425 340w",
      alt: "WhatisIonizedWater",
      title: "What is Ionized Water",
      description: "There are two kinds of ionized water; ionized alkaline water and ionized acidic water. De-ionized water has no minerals in it, and it can't be ionized. It is made using distillation or reverse osmosis.",
      link: "/pages/what-is-ionized-water",
      linkText: "Continue reading about what ionized water is…"
    }
  ];

  return (
    <main id="main-content" className={styles.waterfactContainer}>
      {/* Rich Text Section */}
      <div className={styles.richTextSection}>
        <div className={styles.section}>
          <div className={styles.container}>
            <div className={styles.maxWidthTextLarge}>
              <h1 className={styles.sectionHeading}>
                <span className={styles.containedHeading}>Learn More About Alkaline Water, Water Ionizers, and more...</span>
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* Multi Column Section */}
      <div className={styles.multiColumnSection}>
        <div className={styles.section}>
          <div className={styles.container}>
            <ul className={styles.multiColumnList} role="list">
              {learnMoreItems.map((item, index) => (
                <li 
                  key={item.id} 
                  className={styles.multiColumn}
                  style={{ animationDelay: `${0.07 + (index * 0.07)}s` }}
                >
                  <div className={styles.card}>
                    <div className={styles.cardMedia}>
                      <img
                        srcSet={item.imageSrcSet}
                        sizes="(min-width: 1388px) calc((1260px - 24px) / 2), (min-width: 1280px) calc((100vw - 152px) / 2), (min-width: 769px) calc((100vw - 88px) / 2), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)"
                        src={item.imageUrl}
                        className={styles.cardImage}
                        style={{ objectPosition: '50.0% 50.0%' }}
                        loading="lazy"
                        width="425.0"
                        height="100"
                        alt={item.alt}
                      />
                    </div>
                    <div className={styles.cardInfo}>
                      <div className={styles.cardRte}>
                        <p>{item.description}</p>
                      </div>
                      <div className={styles.cardButtonContainer}>
                        <Link href={item.link} className={styles.cardButton}>
                          {item.linkText}
                        </Link>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
};

export default LearnMoreSection;