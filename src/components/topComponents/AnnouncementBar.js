'use client';

import React from 'react';
import styles from '@/styles/topStyling/AnnouncementBar.module.css';

const AnnouncementBar = () => {
  return (
    <div className={styles.announcement}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.textContainer}>
            <div className={styles.text}>
              <div className={styles.rte}>
                <p>
                  <strong>29 Years in Business for a Reason. Call 844-335-2174 or Chat with us Online for More Information.</strong>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnnouncementBar;