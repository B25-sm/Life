'use client';

import { useEffect } from 'react';

const WhyChooseFilters = () => {

  useEffect(() => {
    // Add custom styles
    const style = document.createElement('style');
    style.textContent = `
      #shopify-section-template--25503189631264__multi_column_YedFXD .card {
        padding: 10px 30px 30px;
        color: #fff;
      }

      #shopify-section-template--25503189631264__multi_column_YedFXD .card__title {
        color: #fff;
      }

      #shopify-section-template--25503189631264__multi_column_YedFXD .multi-column:nth-child(1) {
        background-color: #000;
        border-radius: 20px;
      }

      #shopify-section-template--25503189631264__multi_column_YedFXD .multi-column:nth-child(2) {
        background-color: #0077b6;
        border-radius: 20px;
      }

      #shopify-section-template--25503189631264__multi_column_YedFXD .multi-column:nth-child(3) {
        background-color: #01bfe2;
        border-radius: 20px;
      }

      #shopify-section-template--25503189631264__multi_column_YedFXD .multi-column:nth-child(4) {
        background-color: #0c0be9;
        border-radius: 20px;
      }

      /* Grid layout for cards */
      #shopify-section-template--25503189631264__multi_column_YedFXD .slider__grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1.5rem;
      }

      @media (min-width: 640px) {
        #shopify-section-template--25503189631264__multi_column_YedFXD .slider__grid {
          grid-template-columns: repeat(2, 1fr);
        }
      }

      @media (min-width: 1024px) {
        #shopify-section-template--25503189631264__multi_column_YedFXD .slider__grid {
          grid-template-columns: repeat(4, 1fr);
        }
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
    <div id="shopify-section-template--25503189631264__multi_column_YedFXD" className="shopify-section cc-multi-column">
      <div className="section" id="template--25503189631264__multi_column_YedFXD">
        <div className="container">
          <div className="section__header items-center flex flex-row flex-wrap gap-x-theme" data-cc-animate>
            <h2 className="section__heading mb-0 flex-auto text-start">Why Choose Genuine Life Ionizer Filters?</h2>
          </div>
        </div>
        <div className="container">
          <div className="slider" id="slider-template--25503189631264__multi_column_YedFXD">
            <div className="container">
              <ul className="slider__grid grid grid-flow-col auto-cols-1 sm:auto-cols-2 md:auto-cols-3 lg:auto-cols-4 gap-x-theme gap-y-6" role="list">
                  <li className="multi-column grow w-full max-w-none slider__item" data-cc-animate data-cc-animate-delay="0.07s">
                    <div className="card relative flex flex-col h-full">
                      <div className="card__media media relative w-full" style={{paddingTop: '100%', transform: 'scale(0.65)'}}>
                        <img 
                          srcSet="//lifeionizers.com/cdn/shop/files/Superior_Filtration_technology.png?v=1741217869&width=160 128w" 
                          sizes="(min-width: 1388px) calc((1260px - 48px) / 3), (min-width: 1280px) calc((100vw - 176px) / 3), (min-width: 769px) calc((100vw - 112px) / 3), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)" 
                          src="//lifeionizers.com/cdn/shop/files/Superior_Filtration_technology.png?v=1741217869&width=700" 
                          className="video-played-hidden img-fit" 
                          style={{objectPosition: '50.0% 50.0%'}} 
                          loading="lazy" 
                          width="160.0" 
                          height="160" 
                          alt="Superior Filtration Technology"
                        />
                      </div>
                      <div className="card__info flex flex-col flex-auto items-start pt-6 text-center items-center">
                        <h3 className="card__title">Better Water Quality</h3>
                        <div className="card__rte flex-auto rte">
                          <p>Our filters remove contaminants like chlorine, heavy metals, and VOCs, ensuring clean, odor-free water that enhances hydration.</p>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className="multi-column grow w-full max-w-none slider__item" data-cc-animate data-cc-animate-delay="0.14s">
                    <div className="card relative flex flex-col h-full">
                      <div className="card__media media relative w-full" style={{paddingTop: '100%', transform: 'scale(0.65)'}}>
                        <img 
                          srcSet="//lifeionizers.com/cdn/shop/files/Optimized-ionizer-performance.png?v=1741218838&width=160 128w" 
                          sizes="(min-width: 1388px) calc((1260px - 48px) / 3), (min-width: 1280px) calc((100vw - 176px) / 3), (min-width: 769px) calc((100vw - 112px) / 3), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)" 
                          src="//lifeionizers.com/cdn/shop/files/Optimized-ionizer-performance.png?v=1741218838&width=700" 
                          className="video-played-hidden img-fit" 
                          style={{objectPosition: '50.0% 50.0%'}} 
                          loading="lazy" 
                          width="160.0" 
                          height="160" 
                          alt="Optimized Ionizer Performance"
                        />
                      </div>
                      <div className="card__info flex flex-col flex-auto items-start pt-6 text-center items-center">
                        <h3 className="card__title">Optimized Ionizer Performance</h3>
                        <div className="card__rte flex-auto rte">
                          <p>Regular filter changes keep your Life Ionizer efficient, ensuring pure alkaline water with balanced pH and ORP for maximum health benefits.</p>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className="multi-column grow w-full max-w-none slider__item" data-cc-animate data-cc-animate-delay="0.21s">
                    <div className="card relative flex flex-col h-full">
                      <div className="card__media media relative w-full" style={{paddingTop: '100%', transform: 'scale(0.65)'}}>
                        <img 
                          srcSet="//lifeionizers.com/cdn/shop/files/Healthier-Alkaline-Water.png?v=1741218879&width=160 128w" 
                          sizes="(min-width: 1388px) calc((1260px - 48px) / 3), (min-width: 1280px) calc((100vw - 176px) / 3), (min-width: 769px) calc((100vw - 112px) / 3), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)" 
                          src="//lifeionizers.com/cdn/shop/files/Healthier-Alkaline-Water.png?v=1741218879&width=700" 
                          className="video-played-hidden img-fit" 
                          style={{objectPosition: '50.0% 50.0%'}} 
                          loading="lazy" 
                          width="160.0" 
                          height="160" 
                          alt="Healthier, Alkaline Water"
                        />
                      </div>
                      <div className="card__info flex flex-col flex-auto items-start pt-6 text-center items-center">
                        <h3 className="card__title">Healthier, Alkaline Water</h3>
                        <div className="card__rte flex-auto rte">
                          <p>Our filters retain essential minerals, balance pH, and boost hydration, supporting immunity, digestion, and overall health with alkaline.</p>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className="multi-column grow w-full max-w-none slider__item" data-cc-animate data-cc-animate-delay="0.28s">
                    <div className="card relative flex flex-col h-full">
                      <div className="card__media media relative w-full" style={{paddingTop: '100%', transform: 'scale(0.65)'}}>
                        <img 
                          srcSet="//lifeionizers.com/cdn/shop/files/Perfect_Fit_Compatibility.png?v=1741219074&width=160 128w" 
                          sizes="(min-width: 1388px) calc((1260px - 48px) / 3), (min-width: 1280px) calc((100vw - 176px) / 3), (min-width: 769px) calc((100vw - 112px) / 3), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)" 
                          src="//lifeionizers.com/cdn/shop/files/Perfect_Fit_Compatibility.png?v=1741219074&width=700" 
                          className="video-played-hidden img-fit" 
                          style={{objectPosition: '50.0% 50.0%'}} 
                          loading="lazy" 
                          width="160.0" 
                          height="160" 
                          alt="Perfect Fit & Compatibility"
                        />
                      </div>
                      <div className="card__info flex flex-col flex-auto items-start pt-6 text-center items-center">
                        <h3 className="card__title">Perfect Fit &amp; Compatibility</h3>
                        <div className="card__rte flex-auto rte">
                          <p>Our high-capacity filters ensure long-term, hassle-free water purification, delivering clean and safe water for your entire home with minimal maintenance.</p>
                        </div>
                      </div>
                    </div>
                  </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyChooseFilters;