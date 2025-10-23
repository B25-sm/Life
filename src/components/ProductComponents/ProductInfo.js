'use client';

import { useState, useEffect } from 'react';
import styles from '@/styles/productStyling/ProductInfo.module.css';

const ProductInfo = () => {
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    // Load external CSS and JS files
    const loadExternalAssets = () => {
      // Load CSS
      const cssFiles = [
        '//lifeionizers.com/cdn/shop/t/6/assets/product.css?v=40714777479435031101758104083',
        '//lifeionizers.com/cdn/shop/t/6/assets/product-page.css?v=40714777479435031101758104083',
        '//lifeionizers.com/cdn/shop/t/6/assets/reviews.css?v=40714777479435031101758104083',
        '//lifeionizers.com/cdn/shop/t/6/assets/modal.css?v=40714777479435031101758104083',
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
        '//lifeionizers.com/cdn/shop/t/6/assets/product-message.js?v=168794727851445643501758104083',
        '//lifeionizers.com/cdn/shop/t/6/assets/product-form.js?v=168794727851445643501758104083',
        '//lifeionizers.com/cdn/shop/t/6/assets/sticky-scroll-direction.js?v=168794727851445643501758104083',
        '//lifeionizers.com/cdn/shop/t/6/assets/variant-label.js?v=168794727851445643501758104083',
        '//lifeionizers.com/cdn/shop/t/6/assets/variant-picker.js?v=168794727851445643501758104083',
        '//lifeionizers.com/cdn/shop/t/6/assets/pickup-availability.js?v=168794727851445643501758104083',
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
  }, []);

  return (
    <div className={`${styles.productInfo}`}>
      <div className={`product-info__inner ${styles.productInfoInner}`}>
        <div className={`product-info__header ${styles.productInfoHeader}`}>
          <h1 className={`product-info__title h2 ${styles.productInfoTitle} ${styles.h2}`}>
            Best Value Ionizer Core MXL-5™ Alkaline Water Hydrogen Machine
          </h1>
          <div className={`product-info__price ${styles.productInfoPrice}`}>
            <span className={`price price--large ${styles.price} ${styles.priceLarge}`}>
              <span className={`price__current ${styles.priceCurrent}`}>$2,999.00</span>
              <span className={`price__compare ${styles.priceCompare}`}>$3,999.00</span>
            </span>
          </div>
        </div>

        <div className={`product-info__body ${styles.productInfoBody}`}>

          <div className={`product-info__variants ${styles.productInfoVariants}`}>
            <div className={`variant-picker ${styles.variantPicker}`}>
              <fieldset className={`variant-picker__fieldset ${styles.variantPickerFieldset}`}>
                <legend className={`variant-picker__legend ${styles.variantPickerLegend}`}>Color</legend>
                <div className={`variant-picker__options ${styles.variantPickerOptions}`}>
                  <input 
                    type="radio" 
                    id="variant-1" 
                    name="color" 
                    value="stainless-steel" 
                    className={`variant-picker__input ${styles.variantPickerInput}`}
                    defaultChecked
                  />
                  <label htmlFor="variant-1" className={`variant-picker__label ${styles.variantPickerLabel}`}>
                    <span className={`variant-picker__color ${styles.variantPickerColor}`} style={{backgroundColor: '#C0C0C0'}}></span>
                    <span className={`variant-picker__text ${styles.variantPickerText}`}>Stainless Steel</span>
                  </label>
                </div>
              </fieldset>
            </div>
          </div>

          <div className={`product-info__quantity ${styles.productInfoQuantity}`}>
            <label htmlFor="quantity" className={`quantity-label ${styles.quantityLabel}`}>Quantity</label>
            <div className={`quantity-input ${styles.quantityInput}`}>
              <button 
                type="button" 
                className={`quantity-input__btn quantity-input__btn--minus ${styles.btnPrimary} ${styles.quantityInputBtn} ${styles.quantityInputBtnMinus}`}
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                <span className={`visually-hidden ${styles.visuallyHidden}`}>Decrease quantity</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M4 8h8"/>
                </svg>
              </button>
              <input 
                type="number" 
                id="quantity" 
                name="quantity" 
                value={quantity} 
                min="1" 
                className={`quantity-input__field ${styles.quantityInputField} ${styles.btnPrimary}`}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
              />
              <button 
                type="button" 
                className={`quantity-input__btn quantity-input__btn--plus ${styles.quantityInputBtn} ${styles.btnPrimary} ${styles.quantityInputBtnPlus}`}
                onClick={() => setQuantity(quantity + 1)}
              >
                <span className={`visually-hidden ${styles.visuallyHidden}`}>Increase quantity</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 4v8M4 8h8"/>
                </svg>
              </button>
            </div>
          </div>

          <div className={`product-info__actions ${styles.productInfoActions}`}>
            <button 
              type="button" 
              className={`btn btn--full-width add-to-cart-btn ${styles.btn} ${styles.btnPrimary} ${styles.btnFullWidth} ${styles.addToCartBtn}`}
              data-product-id="123456789"
            >
              <span className={`btn__text ${styles.btnText}`}>Add to Cart</span>
              <span className={`btn__loading visually-hidden ${styles.btnLoading} ${styles.visuallyHidden}`}>Adding...</span>
            </button>
            
            <button 
              type="button" 
              className={`btn btn--full-width buy-now-btn ${styles.btn} ${styles.btnSecondary} ${styles.btnFullWidth} ${styles.buyNowBtn}`}
            >
              <span className={`btn__text ${styles.btnText}`}>Buy Now</span>
            </button>
          </div>

          <div className={`product-info__features ${styles.productInfoFeatures}`}>
            <div className={`feature-list ${styles.featureList}`}>
              <div className={`feature-list__item ${styles.featureListItem}`}>
                <svg className={`feature-list__icon ${styles.featureListIcon}`} width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"/>
                </svg>
                <span className={`feature-list__text ${styles.featureListText}`}>Free Shipping</span>
              </div>
              <div className={`feature-list__item ${styles.featureListItem}`}>
                <svg className={`feature-list__icon ${styles.featureListIcon}`} width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"/>
                </svg>
                <span className={`feature-list__text ${styles.featureListText}`}>5 Year Warranty</span>
              </div>
              <div className={`feature-list__item ${styles.featureListItem}`}>
                <svg className={`feature-list__icon ${styles.featureListIcon}`} width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"/>
                </svg>
                <span className={`feature-list__text ${styles.featureListText}`}>30 Day Money Back</span>
              </div>
            </div>
          </div>

          <div className={`product-info__details ${styles.productInfoDetails}`}>
            <div className={`collapsible-details ${styles.collapsibleDetails}`}>
              <button 
                type="button" 
                className={`collapsible-details__toggle ${styles.collapsibleDetailsToggle}`}
                aria-expanded="false"
                aria-controls="product-details"
              >
                <span className={`collapsible-details__title ${styles.collapsibleDetailsTitle}`}>Product Details</span>
                <svg className={`collapsible-details__icon ${styles.collapsibleDetailsIcon}`} width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 4l4 4-4 4"/>
                </svg>
              </button>
              <div className={`collapsible-details__content ${styles.collapsibleDetailsContent}`} id="product-details">
                <div className={`product-details ${styles.productDetails}`}>
                  <h3>Specifications</h3>
                  <ul>
                    <li>pH Range: 2.5 - 11.5</li>
                    <li>ORP Range: -800mV to 800mV</li>
                    <li>Water Flow Rate: 3.5 L/min</li>
                    <li>Power Consumption: 220W</li>
                    <li>Dimensions: 12&ldquo; x 8&ldquo; x 16&ldquo;</li>
                    <li>Weight: 25 lbs</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductInfo;
