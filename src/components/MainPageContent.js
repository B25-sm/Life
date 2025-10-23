'use client';

import React, { useEffect } from 'react';
import styles from '@/styles/MainPageContent.module.css';

const MainPageContent = ({ 
  title = "Our Company", 
  content = "",
  className = ""
}) => {
  useEffect(() => {
    // Add scrollable table functionality
    const addScrollableTables = () => {
      const tables = document.querySelectorAll('.page__content table');
      tables.forEach((table) => {
        // Check if wrapper already exists
        if (!table.parentNode.classList.contains('scrollable-table')) {
          const wrapper = document.createElement('div');
          wrapper.className = 'scrollable-table';
          table.parentNode.insertBefore(wrapper, table);
          wrapper.appendChild(table);
        }
      });
    };

    // Run on mount and when content changes
    addScrollableTables();

    // Cleanup function
    return () => {
      // Remove any added wrappers if needed
      const wrappers = document.querySelectorAll('.scrollable-table');
      wrappers.forEach((wrapper) => {
        const table = wrapper.querySelector('table');
        if (table) {
          wrapper.parentNode.insertBefore(table, wrapper);
          wrapper.remove();
        }
      });
    };
  }, [content]);

  return (
    <main id="main-content" className={`${styles.mainPage} ${className}`}>
      <div className={styles.section}>
        <div className={styles.container}>
          <div className={styles.titleContainer}>
            <h1 className={styles.pageTitle}>
              {title}
            </h1>
          </div>
          
          <div className={styles.pageContent}>
            {content && (
              <div 
                className={styles.articleContent}
                dangerouslySetInnerHTML={{ __html: content }}
              />
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default MainPageContent;