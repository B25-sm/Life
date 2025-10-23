'use client';

import { useEffect } from 'react';

const MultiColumn = () => {
  useEffect(() => {
    // Add custom styles
    const style = document.createElement('style');
    style.textContent = `
      #shopify-section-template--25503189631264__multi_column_TxBdNJ .card {
        padding: 10px 30px 30px;
        color: #fff;
      }

      #shopify-section-template--25503189631264__multi_column_TxBdNJ .card__title {
        color: #fff;
      }

      #shopify-section-template--25503189631264__multi_column_TxBdNJ .multi-column:nth-child(1) {
        background-color: #000;
        border-radius: 20px;
      }

      #shopify-section-template--25503189631264__multi_column_TxBdNJ .multi-column:nth-child(2) {
        background-color: #0077b6;
        border-radius: 20px;
      }

      #shopify-section-template--25503189631264__multi_column_TxBdNJ .multi-column:nth-child(3) {
        background-color: #01bfe2;
        border-radius: 20px;
      }

      #shopify-section-template--25503189631264__multi_column_TxBdNJ .multi-column:nth-child(4) {
        background-color: #0c0be9;
        border-radius: 20px;
      }

      #shopify-section-template--25503189631264__multi_column_TxBdNJ .multi-column:nth-child(5) {
        background-color: #000;
        border-radius: 20px;
      }

      /* Make navigation buttons visible */
      #shopify-section-template--25503189631264__multi_column_TxBdNJ .slider-nav {
        display: block !important;
      }

      #shopify-section-template--25503189631264__multi_column_TxBdNJ .slider-nav__btn {
        display: flex !important;
        align-items: center;
        justify-content: center;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background-color: #007bff;
        color: white;
        border: none;
        cursor: pointer;
        margin: 0 5px;
      }

      #shopify-section-template--25503189631264__multi_column_TxBdNJ .slider-nav__btn:hover {
        background-color: #0056b3;
      }
    `;
    document.head.appendChild(style);

    return () => {
      if (style.parentNode) {
        style.parentNode.removeChild(style);
      }
    };
  }, []);

  return (
    <div id="shopify-section-template--25503189631264__multi_column_TxBdNJ" className="shopify-section cc-multi-column">
      <div className="section" id="template--25503189631264__multi_column_TxBdNJ">
        <div className="container">
          <div className="section__header items-center flex flex-row flex-wrap gap-x-theme" data-cc-animate>
            <h2 className="section__heading mb-0 flex-auto text-start">Why Replacing Your Life Ionizer Filters is Important</h2>
          </div>
        </div>
        <carousel-slider className="carousel block" inactive>
          <div className="container relative">
            <div className="slider" id="slider-template--25503189631264__multi_column_TxBdNJ">
              <div className="container">
                <ul className="slider__grid grid grid-flow-col auto-cols-1 sm:auto-cols-2 md:auto-cols-3 lg:auto-cols-4 gap-x-theme gap-y-6" role="list">
                  <li className="multi-column grow w-full max-w-none slider__item" data-cc-animate data-cc-animate-delay="0.07s">
                    <div className="card relative flex flex-col h-full">
                      <div className="card__media media relative w-full" style={{paddingTop: '100%', transform: 'scale(0.65)'}}>
                        <img 
                          srcSet="//lifeionizers.com/cdn/shop/files/better-water-quality.png?v=1741218634&width=160 128w" 
                          sizes="(min-width: 1388px) calc((1260px - 48px) / 3), (min-width: 1280px) calc((100vw - 176px) / 3), (min-width: 769px) calc((100vw - 112px) / 3), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)" 
                          src="//lifeionizers.com/cdn/shop/files/better-water-quality.png?v=1741218634&width=700" 
                          className="video-played-hidden img-fit" 
                          style={{objectPosition: '50.0% 50.0%'}} 
                          loading="lazy" 
                          width="160.0" 
                          height="160" 
                          alt="Maintain Water Purity"
                        />
                      </div>
                      <div className="card__info flex flex-col flex-auto items-start text-center items-center">
                        <h3 className="h6 card__title" style={{fontSize:'22px'}}>Maintain Water Purity</h3>
                        <div className="card__rte flex-auto rte">
                          <p>Removes chlorine, heavy metals, bacteria, and other harmful contaminants.</p>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className="multi-column grow w-full max-w-none slider__item" data-cc-animate data-cc-animate-delay="0.14s">
                    <div className="card relative flex flex-col h-full">
                      <div className="card__media media relative w-full" style={{paddingTop: '100%', transform: 'scale(0.65)'}}>
                        <img 
                          srcSet="//lifeionizers.com/cdn/shop/files/Enhance-ionization-efficency.png?v=1741218671&width=160 128w" 
                          sizes="(min-width: 1388px) calc((1260px - 48px) / 3), (min-width: 1280px) calc((100vw - 176px) / 3), (min-width: 769px) calc((100vw - 112px) / 3), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)" 
                          src="//lifeionizers.com/cdn/shop/files/Enhance-ionization-efficency.png?v=1741218671&width=700" 
                          className="video-played-hidden img-fit" 
                          style={{objectPosition: '50.0% 50.0%'}} 
                          loading="lazy" 
                          width="160.0" 
                          height="160" 
                          alt="Enhance Ionization Efficiency"
                        />
                      </div>
                      <div className="card__info flex flex-col flex-auto items-start text-center items-center">
                        <h3 className="h5 card__title" style={{fontSize:'22px'}}>Enhance Ionization Efficiency</h3>
                        <div className="card__rte flex-auto rte">
                          <p>Ensures proper pH balancing and antioxidant potential.</p>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className="multi-column grow w-full max-w-none slider__item" data-cc-animate data-cc-animate-delay="0.21s">
                    <div className="card relative flex flex-col h-full">
                      <div className="card__media media relative w-full" style={{paddingTop: '100%', transform: 'scale(0.65)'}}>
                        <img 
                          srcSet="//lifeionizers.com/cdn/shop/files/Improve-taste-Odour.png?v=1741218236&width=160 128w" 
                          sizes="(min-width: 1388px) calc((1260px - 48px) / 3), (min-width: 1280px) calc((100vw - 176px) / 3), (min-width: 769px) calc((100vw - 112px) / 3), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)" 
                          src="//lifeionizers.com/cdn/shop/files/Improve-taste-Odour.png?v=1741218236&width=700" 
                          className="video-played-hidden img-fit" 
                          style={{objectPosition: '50.0% 50.0%'}} 
                          loading="lazy" 
                          width="160.0" 
                          height="160" 
                          alt="Improve taste Odour"
                        />
                      </div>
                      <div className="card__info flex flex-col flex-auto items-start text-center items-center">
                        <h3 className="h5 card__title" style={{fontSize:'22px'}}>Improve Taste &amp; Odor</h3>
                        <div className="card__rte flex-auto rte">
                          <p>Keeps your water fresh, crisp, and free from unpleasant smells.</p>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className="multi-column grow w-full max-w-none slider__item" data-cc-animate data-cc-animate-delay="0.28s">
                    <div className="card relative flex flex-col h-full">
                      <div className="card__media media relative w-full" style={{paddingTop: '100%', transform: 'scale(0.65)'}}>
                        <img 
                          srcSet="//lifeionizers.com/cdn/shop/files/Protect-your-health.png?v=1741218723&width=160 128w" 
                          sizes="(min-width: 1388px) calc((1260px - 48px) / 3), (min-width: 1280px) calc((100vw - 176px) / 3), (min-width: 769px) calc((100vw - 112px) / 3), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)" 
                          src="//lifeionizers.com/cdn/shop/files/Protect-your-health.png?v=1741218723&width=700" 
                          className="video-played-hidden img-fit" 
                          style={{objectPosition: '50.0% 50.0%'}} 
                          loading="lazy" 
                          width="160.0" 
                          height="160" 
                          alt="Protect your health"
                        />
                      </div>
                      <div className="card__info flex flex-col flex-auto items-start text-center items-center">
                        <h3 className="h5 card__title" style={{fontSize:'22px'}}>Protect Your Health</h3>
                        <div className="card__rte flex-auto rte">
                          <p>Prevents buildup of contaminants that can affect overall well-being.</p>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className="multi-column grow w-full max-w-none slider__item" data-cc-animate data-cc-animate-delay="0.35s">
                    <div className="card relative flex flex-col h-full">
                      <div className="card__media media relative w-full" style={{paddingTop: '100%', transform: 'scale(0.65)'}}>
                        <img 
                          srcSet="//lifeionizers.com/cdn/shop/files/Long-Lasting_Low_Maintenance.png?v=1741132221&width=160 128w" 
                          sizes="(min-width: 1388px) calc((1260px - 48px) / 3), (min-width: 1280px) calc((100vw - 176px) / 3), (min-width: 769px) calc((100vw - 112px) / 3), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)" 
                          src="//lifeionizers.com/cdn/shop/files/Long-Lasting_Low_Maintenance.png?v=1741132221&width=700" 
                          className="video-played-hidden img-fit" 
                          style={{objectPosition: '50.0% 50.0%'}} 
                          loading="lazy" 
                          width="160.0" 
                          height="160" 
                          alt="Long-Lasting & Low Maintenance"
                        />
                      </div>
                      <div className="card__info flex flex-col flex-auto items-start text-center items-center">
                        <h3 className="h5 card__title" style={{fontSize:'22px'}}>Extend the Lifespan</h3>
                        <div className="card__rte flex-auto rte">
                          <p>Helps keep internal components clean and functioning</p>
                        </div>
                      </div>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
            <div className="slider-nav absolute top-middle end slider-nav--show-on-hover no-hover-hidden md:block">
              <button type="button" className="slider-nav__btn tap-target btn btn--primary has-ltr-icon" name="next" aria-controls="slider-template--25503189631264__multi_column_TxBdNJ">
                <span className="visually-hidden">Next</span>
                <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false" role="presentation" className="icon">
                  <path d="m9.693 4.5 7.5 7.5-7.5 7.5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                </svg>
              </button>
              <button type="button" className="slider-nav__btn tap-target btn btn--primary has-ltr-icon" name="prev" aria-controls="slider-template--25503189631264__multi_column_TxBdNJ">
                <span className="visually-hidden">Previous</span>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" role="presentation" className="icon">
                  <path d="m6.797 11.625 8.03-8.03 1.06 1.06-6.97 6.97 6.97 6.97-1.06 1.06z"/>
                </svg>
              </button>
            </div>
          </div>
        </carousel-slider>
      </div>
    </div>
  );
};

export default MultiColumn;