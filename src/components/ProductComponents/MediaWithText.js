'use client';

import { useEffect } from 'react';

const MediaWithText = () => {
  useEffect(() => {
    // Load external CSS
    const link = document.createElement('link');
    link.href = '//lifeionizers.com/cdn/shop/t/6/assets/media-with-text.css?v=48710140401465450121758104083';
    link.rel = 'stylesheet';
    link.type = 'text/css';
    link.media = 'all';
    document.head.appendChild(link);

    // Add custom styles
    const style = document.createElement('style');
    style.textContent = `
      #shopify-section-template--25503189631264__media_with_text_V3TKrC .media-with-text__text {
        padding: 3rem 3rem 3rem;
      }
    `;
    document.head.appendChild(style);

    return () => {
      // Cleanup
      if (link.parentNode) {
        link.parentNode.removeChild(link);
      }
      if (style.parentNode) {
        style.parentNode.removeChild(style);
      }
    };
  }, []);

  return (
    <div id="shopify-section-template--25503189631264__media_with_text_V3TKrC" className="shopify-section cc-media-with-text">
      <div className="section section--full-width section--padded">
        <div className="container">
          <div className="media-with-text" data-cc-animate style={{'--media-width': '50%'}}>
            <div className="media-with-text__media relative flex flex-col justify-center overflow-hidden" style={{'--media-scale': '1.0'}}>
              <div className="media w-full relative h-full video-section__media--cover" style={{paddingTop: '100.0%'}}>
                <picture>
                  <source 
                    srcSet="//lifeionizers.com/cdn/shop/files/Life_Ionizer_LC-11_Alkaline_Water_Ionizer_01.png?v=1737166172&width=690 690w, //lifeionizers.com/cdn/shop/files/Life_Ionizer_LC-11_Alkaline_Water_Ionizer_01.png?v=1737166172&width=800 800w" 
                    media="(max-width: 600px)" 
                    width="800" 
                    height="800"
                  />
                  <img 
                    srcSet="//lifeionizers.com/cdn/shop/files/Life_Ionizer_LC-11_Alkaline_Water_Ionizer_01.png?v=1737166172&width=938 536w, //lifeionizers.com/cdn/shop/files/Life_Ionizer_LC-11_Alkaline_Water_Ionizer_01.png?v=1737166172&width=1400 800w, //lifeionizers.com/cdn/shop/files/Life_Ionizer_LC-11_Alkaline_Water_Ionizer_01.png?v=1737166172&width=1876 1072w, //lifeionizers.com/cdn/shop/files/Life_Ionizer_LC-11_Alkaline_Water_Ionizer_01.png?v=1737166172&width=2240 1280w" 
                    sizes="(min-width: 1024px) 536px, (min-width: 769px) calc((50vw - 40px)  9px), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)" 
                    src="//lifeionizers.com/cdn/shop/files/Life_Ionizer_LC-11_Alkaline_Water_Ionizer_01.png?v=1737166172&width=536" 
                    className="img-fit" 
                    style={{objectPosition: '50.0% 50.0%'}} 
                    loading="lazy" 
                    width="2240.0" 
                    height="2240" 
                    alt="Life Ionizer LC 11 Alkaline Water Ionizer"
                  />
                </picture>
              </div>
            </div>
            <div className="media-with-text__text color-scheme color-scheme--1 flex flex-col justify-center" data-cc-animate>
              <div className="text-start">
                <h2 className="section__block section__block--heading h6">
                  Ensure Superior Water Quality with Genuine Life Ionizer Filters
                </h2>
                <div className="section__block reading-width rte">
                  <p>
                    Your Life Ionizer is an advanced water purification system designed to provide clean, healthy, and ionized water for your home. To maintain its peak performance and ensure the highest water quality, it is essential to use high-quality replacement filters. These filters are specifically engineered to effectively remove harmful contaminants such as chlorine, heavy metals, and other impurities that can affect both the taste and safety of your drinking water.<br/>
                    <br/>By regularly replacing your ionizer&apos;s filters, you can enjoy consistently pure and refreshing water with enhanced ionization efficiency. Clean water contributes to better health, improved hydration, and a superior taste experience. Each filter is designed to work seamlessly with your specific ionizer model, ensuring optimal filtration and long-lasting performance.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MediaWithText;