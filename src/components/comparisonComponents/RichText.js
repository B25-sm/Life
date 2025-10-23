import styles from '@/styles/comparison/RichText.module.css';

const RichText = ({ 
  id, 
  className = '', 
  title, 
  content, 
  maxWidth = 'text-overlay',
  textAlign = 'center',
  titleSize = 'h1'
}) => {
  return (
    <div id={id} className={`shopify-section cc-rich-text ${className}`}>
      <div className={`${styles.section} ${styles.colorSchemeTransparent}`} data-cc-animate>
        <div className={`${styles.container} ${styles.flex} ${textAlign === 'center' ? styles.justifyCenter : styles.justifyStart} ${textAlign === 'center' ? styles.textCenter : styles.textStart} ${styles.mdDownTextCenter}`}>
          <div className={maxWidth === 'text-overlay' ? styles.maxWidthTextOverlay : styles.maxWidthTextLarge}>
            <div className={`${styles.sectionBlock} ${styles.readingWidthInline} ${styles.mdDownPxGutter} ${styles.rte} ${styles.mxAuto} ${styles.enlargeText}`}>
              {title && (
                titleSize === 'h1' ? (
                  <h1>{title}</h1>
                ) : (
                  <h2 className={`${styles.sectionBlock} ${styles.sectionBlockHeading} ${styles.mdDownPxGutter} ${styles.h3}`}>
                    <span className={`${styles.containedHeading} inline-block`}>{title}</span>
                  </h2>
                )
              )}
            </div>
            {content && (
              <div className={`${styles.sectionBlock} ${styles.mdDownPxGutter} ${styles.rte} ${textAlign === 'start' ? styles.mrAuto : ''}`}>
                <div dangerouslySetInnerHTML={{ __html: content }} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RichText;