'use client';

import { useEffect } from 'react';
import styles from '@/styles/productStyling/ProductReviews.module.css';

const ProductReviews = () => {
  useEffect(() => {
    // Load Judge.me reviews CSS
    const loadReviewsCSS = () => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://cdn.judge.me/shopify_v2.css';
      link.id = 'judge-me-reviews-css';
      document.head.appendChild(link);
    };

    loadReviewsCSS();
  }, []);

  return (
    <section id="shopify-section-template--25503189795104__1745954155931ce46e" className={`shopify-section cc-apps section ${styles.productReviews}`}>
      <div className="container">
        <div id="shopify-block-AdnozMU5udkx4RmZvR__judge_me_reviews_review_widget_PnP6Fr" className="shopify-block shopify-app-block">
          <div className='jdgm-rev-widg' data-updated-at='2025-05-22T04:05:12Z' data-average-rating='4.97' data-number-of-reviews='34' data-number-of-questions='0'>
            <div className='jdgm-rev-widg__header'>
              <h3 className='jdgm-rev-widg__title'>Customer Reviews</h3>
              <div className='jdgm-rev-widg__summary'>
                <div className='jdgm-rev-widg__summary-stars'>
                  <span className='jdgm-star jdgm--on'></span>
                  <span className='jdgm-star jdgm--on'></span>
                  <span className='jdgm-star jdgm--on'></span>
                  <span className='jdgm-star jdgm--on'></span>
                  <span className='jdgm-star jdgm--on'></span>
                </div>
                <div className='jdgm-rev-widg__summary-text'>
                  <span className='jdgm-rev-widg__summary-text__rating'>4.97</span>
                  <span className='jdgm-rev-widg__summary-text__separator'>/</span>
                  <span className='jdgm-rev-widg__summary-text__max-rating'>5</span>
                  <span className='jdgm-rev-widg__summary-text__reviews-count'>(34 reviews)</span>
                </div>
              </div>
            </div>
            
            <div className='jdgm-histogram jdgm-temp-hidden'>
              <div className='jdgm-histogram__bar'>
                <div className='jdgm-histogram__bar__fill' style={{width: '100%'}}></div>
              </div>
            </div>
            
            <div className='jdgm-rev-widg__reviews'>
              <div className='jdgm-rev'>
                <div className='jdgm-rev__header'>
                  <div className='jdgm-rev__icon'>J</div>
                  <div className='jdgm-rev__rating'>
                    <span className='jdgm-star jdgm--on'></span>
                    <span className='jdgm-star jdgm--on'></span>
                    <span className='jdgm-star jdgm--on'></span>
                    <span className='jdgm-star jdgm--on'></span>
                    <span className='jdgm-star jdgm--on'></span>
                  </div>
                  <div className='jdgm-rev__timestamp'>2 days ago</div>
                </div>
                <div className='jdgm-rev__br'></div>
                <div className='jdgm-rev__author'>John Smith</div>
                <div className='jdgm-rev__location'>California, USA</div>
                <div className='jdgm-rev__content'>
                  <div className='jdgm-rev__title'>Amazing water quality!</div>
                  <div className='jdgm-rev__body'>
                    <p>This ionizer has completely changed my daily routine. The water tastes incredible and I feel more energized throughout the day. Installation was straightforward and the customer service was excellent.</p>
                  </div>
                </div>
              </div>
              
              <div className='jdgm-rev'>
                <div className='jdgm-rev__header'>
                  <div className='jdgm-rev__icon'>S</div>
                  <div className='jdgm-rev__rating'>
                    <span className='jdgm-star jdgm--on'></span>
                    <span className='jdgm-star jdgm--on'></span>
                    <span className='jdgm-star jdgm--on'></span>
                    <span className='jdgm-star jdgm--on'></span>
                    <span className='jdgm-star jdgm--on'></span>
                  </div>
                  <div className='jdgm-rev__timestamp'>1 week ago</div>
                </div>
                <div className='jdgm-rev__br'></div>
                <div className='jdgm-rev__author'>Sarah Johnson</div>
                <div className='jdgm-rev__location'>Texas, USA</div>
                <div className='jdgm-rev__content'>
                  <div className='jdgm-rev__title'>Best investment for health</div>
                  <div className='jdgm-rev__body'>
                    <p>I&apos;ve been using this for 3 months now and the difference in water quality is remarkable. My family loves the different pH levels and the hydrogen boost is noticeable. Highly recommend!</p>
                  </div>
                </div>
              </div>
              
              <div className='jdgm-rev'>
                <div className='jdgm-rev__header'>
                  <div className='jdgm-rev__icon'>M</div>
                  <div className='jdgm-rev__rating'>
                    <span className='jdgm-star jdgm--on'></span>
                    <span className='jdgm-star jdgm--on'></span>
                    <span className='jdgm-star jdgm--on'></span>
                    <span className='jdgm-star jdgm--on'></span>
                    <span className='jdgm-star jdgm--on'></span>
                  </div>
                  <div className='jdgm-rev__timestamp'>2 weeks ago</div>
                </div>
                <div className='jdgm-rev__br'></div>
                <div className='jdgm-rev__author'>Mike Davis</div>
                <div className='jdgm-rev__location'>Florida, USA</div>
                <div className='jdgm-rev__content'>
                  <div className='jdgm-rev__title'>Excellent build quality</div>
                  <div className='jdgm-rev__body'>
                    <p>The MXL-5 is built like a tank. The chrome finish is beautiful and the controls are intuitive. Water flow is strong and consistent. Worth every penny!</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className='jdgm-paginate'>
              <a href='#' className='jdgm-paginate__page jdgm-curt'>1</a>
              <a href='#' className='jdgm-paginate__page'>2</a>
              <a href='#' className='jdgm-paginate__page'>3</a>
              <a href='#' className='jdgm-paginate__next-page'>Next</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductReviews;