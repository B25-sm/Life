'use client';

import { useState, useEffect } from 'react';
import styles from '@/styles/productStyling/StickyATC.module.css';

const StickyATC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    // Load external CSS and JS files
    const loadExternalAssets = () => {
      // Load CSS
      const cssFiles = [
        '//lifeionizers.com/cdn/shop/t/6/assets/sticky-atc-panel.css?v=40714777479435031101758104083'
      ];

      cssFiles.forEach(href => {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = href;
        document.head.appendChild(link);
      });

      // Load JS
      const jsFiles = [
        '//lifeionizers.com/cdn/shop/t/6/assets/sticky-atc-panel.js?v=168794727851445643501758104083'
      ];

      jsFiles.forEach(src => {
        const script = document.createElement('script');
        script.src = src;
        script.defer = true;
        document.head.appendChild(script);
      });
    };

    loadExternalAssets();

    // Handle scroll visibility
    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      setIsVisible(scrollTop > 200);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`sticky-atc-panel ${styles.stickyAtcPanel} ${isVisible ? `sticky-atc-panel--visible ${styles.stickyAtcPanelVisible}` : ''}`}>
      <div className={`sticky-atc-panel__inner ${styles.stickyAtcPanelInner}`}>
        <div className={`sticky-atc-panel__product ${styles.stickyAtcPanelProduct}`}>
          <div className={`sticky-atc-panel__image ${styles.stickyAtcPanelImage}`}>
            <img 
              src="//lifeionizers.com/cdn/shop/files/MXL-5_02.png?v=1741812519&width=80" 
              alt="MXL 5 Life Ionizer" 
              width="80" 
              height="80"
            />
          </div>
          <div className={`sticky-atc-panel__details ${styles.stickyAtcPanelDetails}`}>
            <h3 className={`sticky-atc-panel__title ${styles.stickyAtcPanelTitle}`}>Best Value Ionizer Core MXL-5™</h3>
            <div className={`sticky-atc-panel__price ${styles.stickyAtcPanelPrice}`}>
              <span className={`price price--large ${styles.price} ${styles.priceLarge}`}>
                <span className={`price__current ${styles.priceCurrent}`}>$2,999.00</span>
                <span className={`price__compare ${styles.priceCompare}`}>$3,999.00</span>
              </span>
            </div>
          </div>
        </div>

        <div className={`sticky-atc-panel__actions ${styles.stickyAtcPanelActions}`}>

          <button 
            type="button" 
            className={`btn btn--full-width add-to-cart-btn ${styles.btn} ${styles.btnPrimary} ${styles.btnFullWidth} ${styles.addToCartBtn}`}
            data-product-id="123456789"
          >
            <span className={`btn__text ${styles.btnText}`}>view details</span>
            <span className={`btn__loading visually-hidden ${styles.btnLoading} ${styles.visuallyHidden}`}>Adding...</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default StickyATC;
