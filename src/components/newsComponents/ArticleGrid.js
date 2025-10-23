'use client';

import React from 'react';
import ArticleCard from './ArticleCard';
import styles from '@/styles/newsStyling/ArticleGrid.module.css';

const ArticleGrid = () => {
  const articles = [
    {
      title: 'How Hydrogen-Rich Alkaline Water Became Part of Ruben \'s Healing Journey',
      link: '/blogs/news/how-hydrogen-rich-alkaline-water-became-part-of-rubens-healing-journey',
      image: 'https://lifeionizers.com/cdn/shop/articles/Hydrogen-water-cancer-survivor_9ef4063e-cb5a-4345-8557-ab6f1893bee6.webp?v=1751398852&width=460',
      imageSrcSet: 'https://lifeionizers.com/cdn/shop/articles/Hydrogen-water-cancer-survivor_9ef4063e-cb5a-4345-8557-ab6f1893bee6.webp?v=1751398852&width=400 320w, https://lifeionizers.com/cdn/shop/articles/Hydrogen-water-cancer-survivor_9ef4063e-cb5a-4345-8557-ab6f1893bee6.webp?v=1751398852&width=575 460w',
      imageSizes: '(min-width: 1388px) calc((1260px - 48px) / 3), (min-width: 1280px) calc((100vw - 176px) / 3), (min-width: 1024px) calc((100vw - 112px) / 3), (min-width: 600px) calc((100vw - 88px) / 2), calc(100vw - 40px)',
      imageWidth: '575.0',
      imageHeight: '575',
      alt: 'cancer survivor with family',
      date: 'April 15, 2025',
      dateTime: '2025-04-15T22:12:11Z'
    },
    {
      title: '11 Foods and Two Beverages that lower Cholesterol',
      link: '/blogs/news/11-foods-and-two-beverages-that-lower-cholesterol',
      date: 'April 14, 2025',
      dateTime: '2025-04-14T22:59:33Z'
    },
    {
      title: 'What happens to water when it is ionized',
      link: '/blogs/news/what-happens-to-water-ionized',
      date: 'April 11, 2025',
      dateTime: '2025-04-12T01:36:42Z'
    },
    {
      title: 'Immune Building From Hydrogen, Alkaline, Ionized Water During Coronavirus Pandemic',
      link: '/blogs/news/immune-building-from-alkaline-ionized-water-during-coronavirus-pandemic',
      date: 'April 9, 2025',
      dateTime: '2025-04-09T21:44:26Z'
    },
    {
      title: 'Ionized Water: Health Benefits & Immune System Improvement',
      link: '/blogs/news/ionized-water-health-benefits-immune-system-improvement',
      date: 'April 9, 2025',
      dateTime: '2025-04-09T21:38:11Z'
    },
    {
      title: 'How to Use Alkaline Ionized Water to Fight the Coronavirus',
      link: '/blogs/news/how-to-use-alkaline-ionized-water-to-fight-the-coronavirus',
      date: 'April 9, 2025',
      dateTime: '2025-04-09T21:34:54Z'
    },
    {
      title: 'Toxic Teflon in the Drinking Water',
      link: '/blogs/news/toxic-teflon-in-the-drinking-water',
      date: 'April 9, 2025',
      dateTime: '2025-04-09T21:13:54Z'
    },
    {
      title: 'Chemicals in Our Water Linked to Low Fertility',
      link: '/blogs/news/chemicals-in-our-water-linked-to-low-fertility',
      date: 'April 9, 2025',
      dateTime: '2025-04-09T21:09:50Z'
    },
    {
      title: 'Alzheimer\'s Disease and Ionized Water',
      link: '/blogs/news/alzheimers-disease-and-ionized-water',
      date: 'April 9, 2025',
      dateTime: '2025-04-09T20:58:59Z'
    },
    {
      title: 'Did You Know You Can Use Your Life Ionizer To Detoxify Your Veggies & Fruits?',
      link: '/blogs/news/did-you-know-you-can-use-your-life-ionizer-to-detoxify-your-veggies-fruits',
      image: 'https://lifeionizers.com/cdn/shop/articles/wash-fruits-veggies-with-ionized-water.webp?v=1744231542&width=460',
      imageSrcSet: 'https://lifeionizers.com/cdn/shop/articles/wash-fruits-veggies-with-ionized-water.webp?v=1744231542&width=400 320w, https://lifeionizers.com/cdn/shop/articles/wash-fruits-veggies-with-ionized-water.webp?v=1744231542&width=575 460w',
      imageSizes: '(min-width: 1388px) calc((1260px - 48px) / 3), (min-width: 1280px) calc((100vw - 176px) / 3), (min-width: 1024px) calc((100vw - 112px) / 3), (min-width: 600px) calc((100vw - 88px) / 2), calc(100vw - 40px)',
      imageWidth: '575.0',
      imageHeight: '575',
      alt: 'Did You Know You Can Use Your Life Ionizer To Detoxify Your Veggies & Fruits?',
      date: 'April 9, 2025',
      dateTime: '2025-04-09T20:45:40Z'
    },
    {
      title: 'Is Your Water Stunting Your Plants?',
      link: '/blogs/news/is-your-water-stunting-your-plants',
      image: 'https://lifeionizers.com/cdn/shop/articles/alkaline-water-plants-1024x768.webp?v=1744231337&width=460',
      imageSrcSet: 'https://lifeionizers.com/cdn/shop/articles/alkaline-water-plants-1024x768.webp?v=1744231337&width=400 320w, https://lifeionizers.com/cdn/shop/articles/alkaline-water-plants-1024x768.webp?v=1744231337&width=575 460w, https://lifeionizers.com/cdn/shop/articles/alkaline-water-plants-1024x768.webp?v=1744231337&width=750 600w, https://lifeionizers.com/cdn/shop/articles/alkaline-water-plants-1024x768.webp?v=1744231337&width=875 700w, https://lifeionizers.com/cdn/shop/articles/alkaline-water-plants-1024x768.webp?v=1744231337&width=1000 800w, https://lifeionizers.com/cdn/shop/articles/alkaline-water-plants-1024x768.webp?v=1744231337&width=1125 900w',
      imageSizes: '(min-width: 1388px) calc((1260px - 48px) / 3), (min-width: 1280px) calc((100vw - 176px) / 3), (min-width: 1024px) calc((100vw - 112px) / 3), (min-width: 600px) calc((100vw - 88px) / 2), calc(100vw - 40px)',
      imageWidth: '1125.0',
      imageHeight: '844',
      alt: 'Is Your Water Stunting Your Plants? -',
      date: 'April 9, 2025',
      dateTime: '2025-04-09T20:42:15Z'
    },
    {
      title: 'Lactic Acid and How It Impacts Exercise',
      link: '/blogs/news/lactic-acid-and-how-it-impacts-exercise',
      image: 'https://lifeionizers.com/cdn/shop/articles/lactic-acid-and-how-it-impacts-exercise.webp?v=1744231175&width=460',
      imageSrcSet: 'https://lifeionizers.com/cdn/shop/articles/lactic-acid-and-how-it-impacts-exercise.webp?v=1744231175&width=400 320w, https://lifeionizers.com/cdn/shop/articles/lactic-acid-and-how-it-impacts-exercise.webp?v=1744231175&width=575 460w, https://lifeionizers.com/cdn/shop/articles/lactic-acid-and-how-it-impacts-exercise.webp?v=1744231175&width=750 600w, https://lifeionizers.com/cdn/shop/articles/lactic-acid-and-how-it-impacts-exercise.webp?v=1744231175&width=875 700w, https://lifeionizers.com/cdn/shop/articles/lactic-acid-and-how-it-impacts-exercise.webp?v=1744231175&width=1000 800w, https://lifeionizers.com/cdn/shop/articles/lactic-acid-and-how-it-impacts-exercise.webp?v=1744231175&width=1125 900w',
      imageSizes: '(min-width: 1388px) calc((1260px - 48px) / 3), (min-width: 1280px) calc((100vw - 176px) / 3), (min-width: 1024px) calc((100vw - 112px) / 3), (min-width: 600px) calc((100vw - 88px) / 2), calc(100vw - 40px)',
      imageWidth: '1125.0',
      imageHeight: '633',
      alt: 'Lactic Acid and How It Impacts Exercise',
      date: 'April 9, 2025',
      dateTime: '2025-04-09T20:39:32Z'
    }
  ];

  return (
    <ul className={styles.articleGrid} role="list">
      {articles.map((article, index) => (
        <ArticleCard key={index} article={article} />
      ))}
    </ul>
  );
};

export default ArticleGrid;