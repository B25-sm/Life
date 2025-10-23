import styles from '@/styles/comparison/MultiColumn.module.css';

const MultiColumn = ({ 
  id, 
  className = '', 
  title, 
  items = [], 
  columns = 2,
  showImages = true 
}) => {
  return (
    <div id={id} className={`shopify-section cc-multi-column ${className}`}>
      <div className={styles.section}>
        {title && (
          <div className={styles.container}>
            <div className={`${styles.sectionHeader} ${styles.itemsCenter} ${styles.flex} ${styles.flexRow} ${styles.flexWrap} ${styles.gapXTheme}`} data-cc-animate>
              <h2 className={`${styles.h4} ${styles.sectionHeading} ${styles.mb0} ${styles.flexAuto} ${styles.textStart}`}>{title}</h2>
            </div>
          </div>
        )}
        <div className={styles.container}>
          <ul className={`${styles.flex} ${styles.flexWrap} ${styles.gapXTheme} ${styles.gapY12} ${styles.mdGapY6}`} role="list">
            {items.map((item, index) => (
              <li 
                key={index} 
                className={`${styles.multiColumn} ${styles.grow} ${styles.wFull} ${styles.maxWNone}`} 
                data-cc-animate 
                data-cc-animate-delay={`${(index * 0.07).toFixed(2)}s`}
              >
                <div className={`${styles.card} ${styles.relative} ${styles.flex} ${styles.flexCol} ${styles.hFull}`}>
                  {showImages && item.image && (
                    <div className={`${styles.cardMedia} ${styles.media} ${styles.relative} ${styles.wFull} text-center`}>
                      <img 
                        srcSet={item.imageSet || item.image}
                        src={item.image}
                        className={styles.videoPlayedHidden} 
                        style={{ objectPosition: '50.0% 50.0%' }} 
                        loading="lazy" 
                        width="425.0" 
                        height="100" 
                        alt={item.alt || item.title}
                      />
                    </div>
                  )}
                  <div className={`${styles.cardInfo} ${styles.flex} ${styles.flexCol} ${styles.flexAuto} items-start pt-6`}>
                    {item.title && (
                      <h3 className={`${styles.h5} ${styles.cardTitle}`}>{item.title}</h3>
                    )}
                    <div className={`${styles.cardRte} ${styles.flexAuto} ${styles.rte}`}>
                      <div dangerouslySetInnerHTML={{ __html: item.content }} />
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default MultiColumn;