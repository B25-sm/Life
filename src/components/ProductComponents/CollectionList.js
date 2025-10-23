'use client';

import { useEffect } from 'react';

const CollectionList = () => {
  useEffect(() => {
    // Add custom styles
    const style = document.createElement('style');
    style.textContent = `
      #shopify-section-template--25503189631264__collection-list .card__collection--with-border .card__media .img-fit {
        position: absolute;
        top: 18px;
        left: 14px;
        width: 90%;
        height: 84%;
        object-fit: contain;
      }

      #shopify-section-template--25503189631264__collection-list .card__collection--with-border .card__media {
        border: 2px solid #0077b6;
      }

      #shopify-section-template--25503189631264__collection-list .card__media--circle .media {
        background: white;
      }

      #shopify-section-template--25503189631264__collection-list .card__info > .h6 {
        font-size: 18px;
      }

      /* Grid layout for collections */
      #shopify-section-template--25503189631264__collection-list .slider__grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 2.5rem 1rem;
      }

      @media (min-width: 640px) {
        #shopify-section-template--25503189631264__collection-list .slider__grid {
          grid-template-columns: repeat(3, 1fr);
        }
      }

      @media (min-width: 768px) {
        #shopify-section-template--25503189631264__collection-list .slider__grid {
          grid-template-columns: repeat(4, 1fr);
        }
      }

      @media (min-width: 1024px) {
        #shopify-section-template--25503189631264__collection-list .slider__grid {
          grid-template-columns: repeat(5, 1fr);
        }
      }

      @media (min-width: 1280px) {
        #shopify-section-template--25503189631264__collection-list .slider__grid {
          grid-template-columns: repeat(6, 1fr);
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
    <section id="shopify-section-template--25503189631264__collection-list" className="shopify-section cc-collection-list">
      <div className="section color-scheme--transparent">
        <div className="container">
          <div className="section__header items-center flex flex-row flex-wrap gap-x-theme" data-cc-animate>
            <h2 className="h4 mb-0 flex-auto text-start">Check out other Collection</h2>
          </div>
        </div>
        <div className="container">
          <div className="slider" id="slider-template--25503189631264__collection-list">
            <div className="container">
              <ul className="slider__grid grid grid-flow-col auto-cols-2 sm:auto-cols-3 md:auto-cols-4 lg:auto-cols-5 xl:auto-cols-6 gap-x-theme gap-y-10" role="list">
                <li className="slider__item" data-cc-animate data-cc-animate-delay="0.07s">
                  <div className="card hover:grow-media relative flex flex-col card__collection card__collection--with-border">
                    <div className="card__media relative card__media--circle">
                      <a href="/collections/life-water-ionizer-mxl-series" aria-label="LIFE WATER IONIZER MXL Series" className="media block relative" tabIndex="-1" style={{paddingTop: '100%'}}>
                        <img 
                          srcSet="//lifeionizers.com/cdn/shop/collections/mxl-15-uc-front_e0570fc2-77ed-4119-89ae-b63f5aa37e4a.jpg?v=1742078424&width=400 320w, //lifeionizers.com/cdn/shop/collections/mxl-15-uc-front_e0570fc2-77ed-4119-89ae-b63f5aa37e4a.jpg?v=1742078424&width=575 460w, //lifeionizers.com/cdn/shop/collections/mxl-15-uc-front_e0570fc2-77ed-4119-89ae-b63f5aa37e4a.jpg?v=1742078424&width=750 600w, //lifeionizers.com/cdn/shop/collections/mxl-15-uc-front_e0570fc2-77ed-4119-89ae-b63f5aa37e4a.jpg?v=1742078424&width=875 700w, //lifeionizers.com/cdn/shop/collections/mxl-15-uc-front_e0570fc2-77ed-4119-89ae-b63f5aa37e4a.jpg?v=1742078424&width=1000 800w, //lifeionizers.com/cdn/shop/collections/mxl-15-uc-front_e0570fc2-77ed-4119-89ae-b63f5aa37e4a.jpg?v=1742078424&width=1125 900w, //lifeionizers.com/cdn/shop/collections/mxl-15-uc-front_e0570fc2-77ed-4119-89ae-b63f5aa37e4a.jpg?v=1742078424&width=1500 1200w" 
                          sizes="(min-width: 1388px) calc((1260px - 72px) / 4), (min-width: 1280px) calc((100vw - 200px) / 4), (min-width: 1024px) calc((100vw - 112px) / 3), (min-width: 600px) calc((100vw - 88px) / 2), calc(100vw - 40px)" 
                          src="//lifeionizers.com/cdn/shop/collections/mxl-15-uc-front_e0570fc2-77ed-4119-89ae-b63f5aa37e4a.jpg?v=1742078424&width=460" 
                          className="img-fit" 
                          loading="lazy" 
                          width="1500.0" 
                          height="1500" 
                          alt="LIFE WATER IONIZER MXL Series"
                        />
                      </a>
                    </div>
                    <div className="card__info relative text-center">
                      <p className="card__title h6 mb-2 last:mb-0">
                        <a href="/collections/life-water-ionizer-mxl-series" className="card-link text-current">LIFE WATER IONIZER MXL Series</a>
                      </p>
                      <a href="/collections/life-water-ionizer-mxl-series" className="text-theme-text inline-flex card__collection--arrow">
                        View collection
                        <span className="has-ltr-icon flex items-center mis-2">
                          <svg width="18" height="19" viewBox="0 0 17.99 18.62" aria-hidden="true" focusable="false" role="presentation" className="icon">
                            <path d="M4.77 9.31h7.81M8.86 5.17l4 4.14-4 4.14" fill="none" stroke="currentColor" strokeWidth="1.25"/>
                            <ellipse cx="9" cy="9.31" rx="8.37" ry="8.69" fill="none" stroke="currentColor" strokeWidth="1.25"/>
                          </svg>
                        </span>
                      </a>
                    </div>
                  </div>
                </li>
                <li className="slider__item" data-cc-animate data-cc-animate-delay="0.14s">
                  <div className="card hover:grow-media relative flex flex-col card__collection card__collection--with-border">
                    <div className="card__media relative card__media--circle">
                      <a href="/collections/commerical-water-ionizers" aria-label="Commerical Water Ionizers" className="media block relative" tabIndex="-1" style={{paddingTop: '100%'}}>
                        <img 
                          srcSet="//lifeionizers.com/cdn/shop/collections/LC-30Front.jpg?v=1741188972&width=400 320w, //lifeionizers.com/cdn/shop/collections/LC-30Front.jpg?v=1741188972&width=575 460w, //lifeionizers.com/cdn/shop/collections/LC-30Front.jpg?v=1741188972&width=750 600w, //lifeionizers.com/cdn/shop/collections/LC-30Front.jpg?v=1741188972&width=875 700w, //lifeionizers.com/cdn/shop/collections/LC-30Front.jpg?v=1741188972&width=1000 800w, //lifeionizers.com/cdn/shop/collections/LC-30Front.jpg?v=1741188972&width=1125 900w, //lifeionizers.com/cdn/shop/collections/LC-30Front.jpg?v=1741188972&width=1500 1200w" 
                          sizes="(min-width: 1388px) calc((1260px - 72px) / 4), (min-width: 1280px) calc((100vw - 200px) / 4), (min-width: 1024px) calc((100vw - 112px) / 3), (min-width: 600px) calc((100vw - 88px) / 2), calc(100vw - 40px)" 
                          src="//lifeionizers.com/cdn/shop/collections/LC-30Front.jpg?v=1741188972&width=460" 
                          className="img-fit" 
                          loading="lazy" 
                          width="1500.0" 
                          height="1500" 
                          alt="Life Water Ionizer LC Series"
                        />
                      </a>
                    </div>
                    <div className="card__info relative text-center">
                      <p className="card__title h6 mb-2 last:mb-0">
                        <a href="/collections/commerical-water-ionizers" className="card-link text-current">Commerical Water Ionizers</a>
                      </p>
                      <a href="/collections/commerical-water-ionizers" className="text-theme-text inline-flex card__collection--arrow">
                        View collection
                        <span className="has-ltr-icon flex items-center mis-2">
                          <svg width="18" height="19" viewBox="0 0 17.99 18.62" aria-hidden="true" focusable="false" role="presentation" className="icon">
                            <path d="M4.77 9.31h7.81M8.86 5.17l4 4.14-4 4.14" fill="none" stroke="currentColor" strokeWidth="1.25"/>
                            <ellipse cx="9" cy="9.31" rx="8.37" ry="8.69" fill="none" stroke="currentColor" strokeWidth="1.25"/>
                          </svg>
                        </span>
                      </a>
                    </div>
                  </div>
                </li>
                <li className="slider__item" data-cc-animate data-cc-animate-delay="0.21s">
                  <div className="card hover:grow-media relative flex flex-col card__collection card__collection--with-border">
                    <div className="card__media relative card__media--circle">
                      <a href="/collections/ionizer-whole-home-systems" aria-label="Life Ionizer Whole Home Systems" className="media block relative" tabIndex="-1" style={{paddingTop: '100%'}}>
                        <img 
                          srcSet="//lifeionizers.com/cdn/shop/collections/Double-Dolphin-Whole-Home-Filtration.jpg?v=1741207016&width=400 320w, //lifeionizers.com/cdn/shop/collections/Double-Dolphin-Whole-Home-Filtration.jpg?v=1741207016&width=575 460w, //lifeionizers.com/cdn/shop/collections/Double-Dolphin-Whole-Home-Filtration.jpg?v=1741207016&width=750 600w, //lifeionizers.com/cdn/shop/collections/Double-Dolphin-Whole-Home-Filtration.jpg?v=1741207016&width=875 700w, //lifeionizers.com/cdn/shop/collections/Double-Dolphin-Whole-Home-Filtration.jpg?v=1741207016&width=1000 800w, //lifeionizers.com/cdn/shop/collections/Double-Dolphin-Whole-Home-Filtration.jpg?v=1741207016&width=1125 900w" 
                          sizes="(min-width: 1388px) calc((1260px - 72px) / 4), (min-width: 1280px) calc((100vw - 200px) / 4), (min-width: 1024px) calc((100vw - 112px) / 3), (min-width: 600px) calc((100vw - 88px) / 2), calc(100vw - 40px)" 
                          src="//lifeionizers.com/cdn/shop/collections/Double-Dolphin-Whole-Home-Filtration.jpg?v=1741207016&width=460" 
                          className="img-fit" 
                          loading="lazy" 
                          width="1125.0" 
                          height="1125" 
                          alt="Alkaline Water Ionizers Set"
                        />
                      </a>
                    </div>
                    <div className="card__info relative text-center">
                      <p className="card__title h6 mb-2 last:mb-0">
                        <a href="/collections/ionizer-whole-home-systems" className="card-link text-current">Life Ionizer Whole Home Systems</a>
                      </p>
                      <a href="/collections/ionizer-whole-home-systems" className="text-theme-text inline-flex card__collection--arrow">
                        View collection
                        <span className="has-ltr-icon flex items-center mis-2">
                          <svg width="18" height="19" viewBox="0 0 17.99 18.62" aria-hidden="true" focusable="false" role="presentation" className="icon">
                            <path d="M4.77 9.31h7.81M8.86 5.17l4 4.14-4 4.14" fill="none" stroke="currentColor" strokeWidth="1.25"/>
                            <ellipse cx="9" cy="9.31" rx="8.37" ry="8.69" fill="none" stroke="currentColor" strokeWidth="1.25"/>
                          </svg>
                        </span>
                      </a>
                    </div>
                  </div>
                </li>
                <li className="slider__item" data-cc-animate data-cc-animate-delay="0.28s">
                  <div className="card hover:grow-media relative flex flex-col card__collection card__collection--with-border">
                    <div className="card__media relative card__media--circle">
                      <a href="/collections/life-ionizer" aria-label="Whole House Filter and Ionizer Combos" className="media block relative" tabIndex="-1" style={{paddingTop: '100%'}}>
                        <img 
                          srcSet="//lifeionizers.com/cdn/shop/collections/hydrogen_water_machine_and_whole_house_filter.webp?v=1742078462&width=400 320w, //lifeionizers.com/cdn/shop/collections/hydrogen_water_machine_and_whole_house_filter.webp?v=1742078462&width=575 460w, //lifeionizers.com/cdn/shop/collections/hydrogen_water_machine_and_whole_house_filter.webp?v=1742078462&width=750 600w, //lifeionizers.com/cdn/shop/collections/hydrogen_water_machine_and_whole_house_filter.webp?v=1742078462&width=875 700w, //lifeionizers.com/cdn/shop/collections/hydrogen_water_machine_and_whole_house_filter.webp?v=1742078462&width=1000 800w, //lifeionizers.com/cdn/shop/collections/hydrogen_water_machine_and_whole_house_filter.webp?v=1742078462&width=1125 900w" 
                          sizes="(min-width: 1388px) calc((1260px - 72px) / 4), (min-width: 1280px) calc((100vw - 200px) / 4), (min-width: 1024px) calc((100vw - 112px) / 3), (min-width: 600px) calc((100vw - 88px) / 2), calc(100vw - 40px)" 
                          src="//lifeionizers.com/cdn/shop/collections/hydrogen_water_machine_and_whole_house_filter.webp?v=1742078462&width=460" 
                          className="img-fit" 
                          loading="lazy" 
                          width="1125.0" 
                          height="1125" 
                          alt="Alkaline Water Ionizers Set"
                        />
                      </a>
                    </div>
                    <div className="card__info relative text-center">
                      <p className="card__title h6 mb-2 last:mb-0">
                        <a href="/collections/life-ionizer" className="card-link text-current">Whole House Filter and Ionizer Combos</a>
                      </p>
                      <a href="/collections/life-ionizer" className="text-theme-text inline-flex card__collection--arrow">
                        View collection
                        <span className="has-ltr-icon flex items-center mis-2">
                          <svg width="18" height="19" viewBox="0 0 17.99 18.62" aria-hidden="true" focusable="false" role="presentation" className="icon">
                            <path d="M4.77 9.31h7.81M8.86 5.17l4 4.14-4 4.14" fill="none" stroke="currentColor" strokeWidth="1.25"/>
                            <ellipse cx="9" cy="9.31" rx="8.37" ry="8.69" fill="none" stroke="currentColor" strokeWidth="1.25"/>
                          </svg>
                        </span>
                      </a>
                    </div>
                  </div>
                </li>
                <li className="slider__item" data-cc-animate data-cc-animate-delay="0.35s">
                  <div className="card hover:grow-media relative flex flex-col card__collection card__collection--with-border">
                    <div className="card__media relative card__media--circle">
                      <a href="/collections/mxl-series-faucet-conversion-kit" aria-label="MXL Series Faucet Conversion Kit" className="media block relative" tabIndex="-1" style={{paddingTop: '100%'}}>
                        <img 
                          srcSet="//lifeionizers.com/cdn/shop/collections/GoldFaucetTop1.jpg?v=1741206987&width=400 320w, //lifeionizers.com/cdn/shop/collections/GoldFaucetTop1.jpg?v=1741206987&width=575 460w, //lifeionizers.com/cdn/shop/collections/GoldFaucetTop1.jpg?v=1741206987&width=750 600w, //lifeionizers.com/cdn/shop/collections/GoldFaucetTop1.jpg?v=1741206987&width=875 700w, //lifeionizers.com/cdn/shop/collections/GoldFaucetTop1.jpg?v=1741206987&width=1000 800w, //lifeionizers.com/cdn/shop/collections/GoldFaucetTop1.jpg?v=1741206987&width=1125 900w" 
                          sizes="(min-width: 1388px) calc((1260px - 72px) / 4), (min-width: 1280px) calc((100vw - 200px) / 4), (min-width: 1024px) calc((100vw - 112px) / 3), (min-width: 600px) calc((100vw - 88px) / 2), calc(100vw - 40px)" 
                          src="//lifeionizers.com/cdn/shop/collections/GoldFaucetTop1.jpg?v=1741206987&width=460" 
                          className="img-fit" 
                          loading="lazy" 
                          width="1125.0" 
                          height="1125" 
                          alt="MXL Series Faucet Conversion Kit"
                        />
                      </a>
                    </div>
                    <div className="card__info relative text-center">
                      <p className="card__title h6 mb-2 last:mb-0">
                        <a href="/collections/mxl-series-faucet-conversion-kit" className="card-link text-current">MXL Series Faucet Conversion Kit</a>
                      </p>
                      <a href="/collections/mxl-series-faucet-conversion-kit" className="text-theme-text inline-flex card__collection--arrow">
                        View collection
                        <span className="has-ltr-icon flex items-center mis-2">
                          <svg width="18" height="19" viewBox="0 0 17.99 18.62" aria-hidden="true" focusable="false" role="presentation" className="icon">
                            <path d="M4.77 9.31h7.81M8.86 5.17l4 4.14-4 4.14" fill="none" stroke="currentColor" strokeWidth="1.25"/>
                            <ellipse cx="9" cy="9.31" rx="8.37" ry="8.69" fill="none" stroke="currentColor" strokeWidth="1.25"/>
                          </svg>
                        </span>
                      </a>
                    </div>
                  </div>
                </li>
                <li className="slider__item" data-cc-animate data-cc-animate-delay="0.42s">
                  <div className="card hover:grow-media relative flex flex-col card__collection card__collection--with-border">
                    <div className="card__media relative card__media--circle">
                      <a href="/collections/life-ionizer-m-mx-mxl-series" aria-label="Life Ionizer M/MX/MXL Series Replacement Filters" className="media block relative" tabIndex="-1" style={{paddingTop: '100%'}}>
                        <img 
                          srcSet="//lifeionizers.com/cdn/shop/collections/MX_MXL_Filter1.jpg?v=1741206900&width=400 320w, //lifeionizers.com/cdn/shop/collections/MX_MXL_Filter1.jpg?v=1741206900&width=575 460w, //lifeionizers.com/cdn/shop/collections/MX_MXL_Filter1.jpg?v=1741206900&width=750 600w, //lifeionizers.com/cdn/shop/collections/MX_MXL_Filter1.jpg?v=1741206900&width=875 700w, //lifeionizers.com/cdn/shop/collections/MX_MXL_Filter1.jpg?v=1741206900&width=1000 800w, //lifeionizers.com/cdn/shop/collections/MX_MXL_Filter1.jpg?v=1741206900&width=1125 900w" 
                          sizes="(min-width: 1388px) calc((1260px - 72px) / 4), (min-width: 1280px) calc((100vw - 200px) / 4), (min-width: 1024px) calc((100vw - 112px) / 3), (min-width: 600px) calc((100vw - 88px) / 2), calc(100vw - 40px)" 
                          src="//lifeionizers.com/cdn/shop/collections/MX_MXL_Filter1.jpg?v=1741206900&width=460" 
                          className="img-fit" 
                          loading="lazy" 
                          width="1125.0" 
                          height="1125" 
                          alt="Life Ionizer M/MX/MXL Series"
                        />
                      </a>
                    </div>
                    <div className="card__info relative text-center">
                      <p className="card__title h6 mb-2 last:mb-0">
                        <a href="/collections/life-ionizer-m-mx-mxl-series" className="card-link text-current">Life Ionizer M/MX/MXL Series Replacement Filters</a>
                      </p>
                      <a href="/collections/life-ionizer-m-mx-mxl-series" className="text-theme-text inline-flex card__collection--arrow">
                        View collection
                        <span className="has-ltr-icon flex items-center mis-2">
                          <svg width="18" height="19" viewBox="0 0 17.99 18.62" aria-hidden="true" focusable="false" role="presentation" className="icon">
                            <path d="M4.77 9.31h7.81M8.86 5.17l4 4.14-4 4.14" fill="none" stroke="currentColor" strokeWidth="1.25"/>
                            <ellipse cx="9" cy="9.31" rx="8.37" ry="8.69" fill="none" stroke="currentColor" strokeWidth="1.25"/>
                          </svg>
                        </span>
                      </a>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CollectionList;