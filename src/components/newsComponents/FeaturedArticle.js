'use client';

import React from 'react';
import Link from 'next/link';
import styles from '@/styles/newsStyling/FeaturedArticle.module.css';

const FeaturedArticle = () => {
  const article = {
    title: 'Is Kangen® Water a Pyramid Scheme?',
    excerpt: 'Kangen Water®, sold by Enagic®, uses a multi-level marketing (MLM) model that more than resembles a pyramid scheme.   Kangen® Water, owned by Enagic® Corporation, is the brand name for...',
    image: 'https://lifeionizers.com/cdn/shop/articles/is-kangen-water-a-pyramid-scam_9c8bc8f2-1b77-43dc-8dba-1bbd528431a1.webp?v=1757710158&width=460',
    link: '/blogs/news/kangen-water-pyramid-scheme',
    date: 'August 12, 2025',
    tags: [
      { name: 'enagic', link: '/blogs/news/tagged/enagic' },
      { name: 'Kangen Water', link: '/blogs/news/tagged/kangen-water' }
    ]
  };

  return (
    <div className={styles.featuredCard}>
      <article className={styles.card}>
        <Link href={article.link} className={styles.cardMedia}>
          <img 
            srcSet={`${article.image.replace('&width=460', '&width=400')} 320w, ${article.image} 460w`}
            sizes="(min-width: 1388px) 1260px, (min-width: 1280px) calc(100vw - 128px), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)"
            src={article.image}
            className={styles.media}
            loading="lazy"
            width="575.0"
            height="575"
            alt="is kangen water a pyramid or MLM scam? We investigated."
          />
        </Link>
        <div className={styles.cardInfo}>
          <div className={styles.flexAuto}>
            <div className={styles.cardTags}>
              {article.tags.map((tag, index) => (
                <React.Fragment key={index}>
                  <Link href={tag.link} className={styles.tagLink}>
                    {tag.name}
                  </Link>
                  {index < article.tags.length - 1 && ', '}
                </React.Fragment>
              ))}
            </div>
            <h2 className={styles.cardTitle}>
              <Link href={article.link} className={styles.cardLink}>
                {article.title}
              </Link>
            </h2>
            <p className={styles.excerpt}>{article.excerpt}</p>
            <p className={styles.date}>
              <time dateTime="2025-08-12T07:00:00Z">{article.date}</time>
            </p>
          </div>
          <Link href={article.link} className={styles.cardButton}>
            <span className={styles.visuallyHidden}>{article.title}</span>
            <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" fill="none" aria-hidden="true" focusable="false" role="presentation" className={styles.icon}>
              <path d="M4.696 12h14.686m-7.007-7.5 7.5 7.5-7.5 7.5"/>
            </svg>
          </Link>
        </div>
      </article>
    </div>
  );
};

export default FeaturedArticle;