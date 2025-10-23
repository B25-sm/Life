import React from 'react';
import styles from '@/styles/comparison/RichTextSection.module.css';

const RichTextSection = ({ id = 'template--25503188451616__rich_text_3Kk4PJ' }) => {
  return (
    <div id={`shopify-section-${id}`} className={styles.shopifySectionRichText}>
      <div className={styles.section} id={id} data-cc-animate>
        <div className={styles.container}>
          <div className={styles.maxWTextOverlay}>
            <div className={`${styles.sectionBlock} ${styles.readingWidthInline} ${styles.enlargeText}`}>
              <h1>Life Ionizers 2025 MXL Ionizer Models Compared</h1>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RichTextSection;