'use client';

import React from 'react';
import Link from 'next/link';
import styles from '@/styles/newsStyling/Pagination.module.css';

const Pagination = () => {
  return (
    <div className={styles.paginationContainer}>
      <hr className={styles.divider} />
      <nav aria-label="Pagination">
        <ul className={styles.pagination}>
          <li className={styles.paginationItem}>
            <a className={styles.paginationArrow} role="link" aria-disabled="true">
              <span className={styles.paginationArrowIcon} aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" role="presentation" className={styles.icon}>
                  <path d="m6.797 11.625 8.03-8.03 1.06 1.06-6.97 6.97 6.97 6.97-1.06 1.06z"/>
                </svg>
              </span>
              <span className={styles.paginationPrevLabel}>Previous</span>
            </a>
          </li>
          <li className={styles.paginationItem}>
            <span className={styles.paginationPageCurrent}>1</span>
          </li>
          <li>
            <Link href="/blogs/news?page=2" className={styles.paginationPageLink}>2</Link>
          </li>
          <li>
            <Link href="/blogs/news?page=3" className={styles.paginationPageLink}>3</Link>
          </li>
          <li>
            <span className={styles.paginationEllipsis}>&hellip;</span>
          </li>
          <li>
            <Link href="/blogs/news?page=53" className={styles.paginationPageLink}>53</Link>
          </li>
          <li className={styles.paginationItem}>
            <Link href="/blogs/news?page=2" className={styles.paginationArrow}>
              <span className={styles.paginationNextLabel}>Next</span>
              <span className={styles.paginationArrowIcon} aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false" role="presentation" className={styles.icon}>
                  <path d="m9.693 4.5 7.5 7.5-7.5 7.5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                </svg>
              </span>
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Pagination;