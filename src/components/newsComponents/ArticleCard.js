'use client';

import React from 'react';
import Link from 'next/link';
import styles from '@/styles/newsStyling/ArticleCard.module.css';

const ArticleCard = ({ article }) => {
  return (
    <li className={styles.paginationResult}>
      <article className={styles.card}>
        <Link href={article.link} className={styles.cardMedia}>
          {article.image && (
            <div className={styles.media} style={{ paddingTop: '50.0%' }}>
              <img 
                srcSet={article.imageSrcSet}
                sizes={article.imageSizes}
                src={article.image}
                className={styles.imgFit}
                loading="lazy"
                width={article.imageWidth || "575.0"}
                height={article.imageHeight || "575"}
                alt={article.alt}
              />
            </div>
          )}
        </Link>
        <div className={styles.cardInfo}>
          <div className={styles.flexAuto}>
            <div className={styles.cardTags}>
              {article.tags && article.tags.map((tag, index) => (
                <Link key={index} href={tag.link} className={styles.tagLink}>
                  {tag.name}
                </Link>
              ))}
            </div>
            <h2 className={styles.cardTitle}>
              <Link href={article.link} className={styles.cardLink}>
                {article.title}
              </Link>
            </h2>
            <p className={styles.date}>
              <time dateTime={article.dateTime}>{article.date}</time>
            </p>
          </div>
        </div>
      </article>
    </li>
  );
};

export default ArticleCard;