'use client';

import { useEffect } from 'react';

const ProductMediaGallery = () => {
    
  useEffect(() => {
    // Load external CSS and JS files
    const loadExternalAssets = () => {
      const cssFiles = [
        '//lifeionizers.com/cdn/shop/t/6/assets/media-gallery.css?v=168794727851445643501758104083'
      ];

      cssFiles.forEach(href => {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = href;
        document.head.appendChild(link);
      });

      const jsFiles = [
        '//lifeionizers.com/cdn/shop/t/6/assets/media-gallery.js?v=168794727851445643501758104083'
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
    <div id="product-media" className="product-media product-media--slider">
      <script src="//lifeionizers.com/cdn/shop/t/6/assets/media-gallery.js?v=168794727851445643501758104083" defer="defer"></script>
      <media-gallery 
        className="media-gallery" 
        role="region" 
        data-layout="slider" 
        data-zoom-trigger="hover" 
        data-media-grouping-enabled="true" 
        aria-label="Gallery Viewer" 
        style={{'--gallery-bg-color': '#f4f4f4', '--gallery-border-color': '#eeeeee'}}
      >
        <div className="media-gallery__status visually-hidden" role="status"></div>
        
        <div className="media-gallery__viewer relative">
          <ul className="media-viewer flex" id="gallery-viewer" role="list" tabIndex="0">
            
            <li className="media-viewer__item is-current-variant" data-media-id="40558902608160" data-media-type="image">
              <div className="media relative" style={{paddingTop: '100%'}}>
                <a 
                  href="//lifeionizers.com/cdn/shop/files/MXL-5_02.png?v=1741812519&width=1500" 
                  className="media--cover media--zoom media--zoom-not-loaded inline-flex overflow-hidden absolute top-0 left-0 w-full h-full js-zoom-link" 
                  target="_blank"
                >
                  <picture>
                    <source 
                      srcSet="//lifeionizers.com/cdn/shop/files/MXL-5_02.png?v=1741812519&width=690 690w, //lifeionizers.com/cdn/shop/files/MXL-5_02.png?v=1741812519&width=800 800w" 
                      media="(max-width: 600px)" 
                      width="800" 
                      height="800"
                    />
                    <img 
                      srcSet="//lifeionizers.com/cdn/shop/files/MXL-5_02.png?v=1741812519&width=800 640w, //lifeionizers.com/cdn/shop/files/MXL-5_02.png?v=1741812519&width=1125 900w, //lifeionizers.com/cdn/shop/files/MXL-5_02.png?v=1741812519&width=1517 1214w" 
                      sizes="(min-width: 1388px) 800px, (min-width: 1280px) calc(50vw), (min-width: 1024px) calc(50vw), (min-width: 769px) calc(50vw - 64px), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)" 
                      src="//lifeionizers.com/cdn/shop/files/MXL-5_02.png?v=1741812519&width=1214" 
                      className="product-image img-fit img-fit--contain w-full" 
                      loading="eager" 
                      width="1517.5" 
                      height="1518" 
                      alt="MXL 5 Life Ionizer Alkaline Water Purifier hydrogen machine"
                    />
                  </picture>
                  <img 
                    className="zoom-image zoom-image--contain top-0 absolute left-0 right-0 pointer-events-none js-zoom-image no-js-hidden" 
                    alt="MXL 5 Life Ionizer Alkaline Water Purifier hydrogen machine" 
                    src="data:image/svgxml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%201500%201500'%3E%3C/svg%3E" 
                    loading="lazy" 
                    data-src="//lifeionizers.com/cdn/shop/files/MXL-5_02.png?v=1741812519&width=1500" 
                    width="1500" 
                    height="1500" 
                    data-original-width="2500" 
                    data-original-height="2500"
                  />
                </a>
              </div>
            </li>
            
            <li className="media-viewer__item" data-media-id="40569686884640" data-media-type="image">
              <div className="media relative" style={{paddingTop: '100%'}}>
                <a 
                  href="//lifeionizers.com/cdn/shop/files/mxl_Ionizer_back_side.png?v=1741813301&width=1500" 
                  className="media--cover media--zoom media--zoom-not-loaded inline-flex overflow-hidden absolute top-0 left-0 w-full h-full js-zoom-link" 
                  target="_blank"
                >
                  <picture>
                    <source 
                      srcSet="//lifeionizers.com/cdn/shop/files/mxl_Ionizer_back_side.png?v=1741813301&width=690 690w, //lifeionizers.com/cdn/shop/files/mxl_Ionizer_back_side.png?v=1741813301&width=800 800w" 
                      media="(max-width: 600px)" 
                      width="800" 
                      height="800"
                    />
                    <img 
                      srcSet="//lifeionizers.com/cdn/shop/files/mxl_Ionizer_back_side.png?v=1741813301&width=800 640w, //lifeionizers.com/cdn/shop/files/mxl_Ionizer_back_side.png?v=1741813301&width=1125 900w, //lifeionizers.com/cdn/shop/files/mxl_Ionizer_back_side.png?v=1741813301&width=1517 1214w" 
                      sizes="(min-width: 1388px) 800px, (min-width: 1280px) calc(50vw), (min-width: 1024px) calc(50vw), (min-width: 769px) calc(50vw - 64px), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)" 
                      src="//lifeionizers.com/cdn/shop/files/mxl_Ionizer_back_side.png?v=1741813301&width=1214" 
                      className="product-image img-fit img-fit--contain w-full" 
                      loading="lazy" 
                      width="1517.5" 
                      height="1518" 
                      alt="MXL Life Ionizers"
                    />
                  </picture>
                  <img 
                    className="zoom-image zoom-image--contain top-0 absolute left-0 right-0 pointer-events-none js-zoom-image no-js-hidden" 
                    alt="MXL Life Ionizers" 
                    src="data:image/svgxml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%201500%201500'%3E%3C/svg%3E" 
                    loading="lazy" 
                    data-src="//lifeionizers.com/cdn/shop/files/mxl_Ionizer_back_side.png?v=1741813301&width=1500" 
                    width="1500" 
                    height="1500" 
                    data-original-width="2500" 
                    data-original-height="2500"
                  />
                </a>
              </div>
            </li>
            
            <li className="media-viewer__item" data-media-id="40558903132448" data-media-type="image">
              <div className="media relative" style={{paddingTop: '100%'}}>
                <a 
                  href="//lifeionizers.com/cdn/shop/files/MXL-5_01.png?v=1742078763&width=1500" 
                  className="media--cover media--zoom media--zoom-not-loaded inline-flex overflow-hidden absolute top-0 left-0 w-full h-full js-zoom-link" 
                  target="_blank"
                >
                  <picture>
                    <source 
                      srcSet="//lifeionizers.com/cdn/shop/files/MXL-5_01.png?v=1742078763&width=690 690w, //lifeionizers.com/cdn/shop/files/MXL-5_01.png?v=1742078763&width=800 800w" 
                      media="(max-width: 600px)" 
                      width="800" 
                      height="800"
                    />
                    <img 
                      srcSet="//lifeionizers.com/cdn/shop/files/MXL-5_01.png?v=1742078763&width=800 640w, //lifeionizers.com/cdn/shop/files/MXL-5_01.png?v=1742078763&width=1125 900w, //lifeionizers.com/cdn/shop/files/MXL-5_01.png?v=1742078763&width=1517 1214w" 
                      sizes="(min-width: 1388px) 800px, (min-width: 1280px) calc(50vw), (min-width: 1024px) calc(50vw), (min-width: 769px) calc(50vw - 64px), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)" 
                      src="//lifeionizers.com/cdn/shop/files/MXL-5_01.png?v=1742078763&width=1214" 
                      className="product-image img-fit img-fit--contain w-full" 
                      loading="lazy" 
                      width="1517.5" 
                      height="1518" 
                      alt="Life Ionizer MXL 5 Alkaline Water Purifier hydrogen machine"
                    />
                  </picture>
                  <img 
                    className="zoom-image zoom-image--contain top-0 absolute left-0 right-0 pointer-events-none js-zoom-image no-js-hidden" 
                    alt="Life Ionizer MXL 5 Alkaline Water Purifier hydrogen machine" 
                    src="data:image/svgxml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%201500%201500'%3E%3C/svg%3E" 
                    loading="lazy" 
                    data-src="//lifeionizers.com/cdn/shop/files/MXL-5_01.png?v=1742078763&width=1500" 
                    width="1500" 
                    height="1500" 
                    data-original-width="2500" 
                    data-original-height="2500"
                  />
                </a>
              </div>
            </li>
            
            <li className="media-viewer__item" data-media-id="40531908985120" data-media-type="image">
              <div className="media relative" style={{paddingTop: '100%'}}>
                <a 
                  href="//lifeionizers.com/cdn/shop/files/Life_Ionizer_MXL-5_Stainless_Steel_Under-Counter.png?v=1741812469&width=1500" 
                  className="media--cover media--zoom media--zoom-not-loaded inline-flex overflow-hidden absolute top-0 left-0 w-full h-full js-zoom-link" 
                  target="_blank"
                >
                  <picture>
                    <source 
                      srcSet="//lifeionizers.com/cdn/shop/files/Life_Ionizer_MXL-5_Stainless_Steel_Under-Counter.png?v=1741812469&width=690 690w, //lifeionizers.com/cdn/shop/files/Life_Ionizer_MXL-5_Stainless_Steel_Under-Counter.png?v=1741812469&width=800 800w" 
                      media="(max-width: 600px)" 
                      width="800" 
                      height="800"
                    />
                    <img 
                      srcSet="//lifeionizers.com/cdn/shop/files/Life_Ionizer_MXL-5_Stainless_Steel_Under-Counter.png?v=1741812469&width=800 640w, //lifeionizers.com/cdn/shop/files/Life_Ionizer_MXL-5_Stainless_Steel_Under-Counter.png?v=1741812469&width=1125 900w, //lifeionizers.com/cdn/shop/files/Life_Ionizer_MXL-5_Stainless_Steel_Under-Counter.png?v=1741812469&width=1517 1214w" 
                      sizes="(min-width: 1388px) 800px, (min-width: 1280px) calc(50vw), (min-width: 1024px) calc(50vw), (min-width: 769px) calc(50vw - 64px), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)" 
                      src="//lifeionizers.com/cdn/shop/files/Life_Ionizer_MXL-5_Stainless_Steel_Under-Counter.png?v=1741812469&width=1214" 
                      className="product-image img-fit img-fit--contain w-full" 
                      loading="lazy" 
                      width="1517.5" 
                      height="1518" 
                      alt="Life Ionizer MXL 5 Stainless Steel Under Counter"
                    />
                  </picture>
                  <img 
                    className="zoom-image zoom-image--contain top-0 absolute left-0 right-0 pointer-events-none js-zoom-image no-js-hidden" 
                    alt="Life Ionizer MXL 5 Stainless Steel Under Counter" 
                    src="data:image/svgxml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%201500%201500'%3E%3C/svg%3E" 
                    loading="lazy" 
                    data-src="//lifeionizers.com/cdn/shop/files/Life_Ionizer_MXL-5_Stainless_Steel_Under-Counter.png?v=1741812469&width=1500" 
                    width="1500" 
                    height="1500" 
                    data-original-width="2500" 
                    data-original-height="2500"
                  />
                </a>
              </div>
            </li>
            
            <li className="media-viewer__item" data-media-id="39478227042592" data-media-type="image">
              <div className="media relative" style={{paddingTop: '100%'}}>
                <a 
                  href="//lifeionizers.com/cdn/shop/files/Faucet-Front.jpg?v=1742937545&width=1500" 
                  className="media--cover media--zoom media--zoom-not-loaded inline-flex overflow-hidden absolute top-0 left-0 w-full h-full js-zoom-link" 
                  target="_blank"
                >
                  <picture>
                    <source 
                      srcSet="//lifeionizers.com/cdn/shop/files/Faucet-Front.jpg?v=1742937545&width=690 690w, //lifeionizers.com/cdn/shop/files/Faucet-Front.jpg?v=1742937545&width=800 800w" 
                      media="(max-width: 600px)" 
                      width="800" 
                      height="800"
                    />
                    <img 
                      srcSet="//lifeionizers.com/cdn/shop/files/Faucet-Front.jpg?v=1742937545&width=800 640w, //lifeionizers.com/cdn/shop/files/Faucet-Front.jpg?v=1742937545&width=1125 900w, //lifeionizers.com/cdn/shop/files/Faucet-Front.jpg?v=1742937545&width=1517 1214w" 
                      sizes="(min-width: 1388px) 800px, (min-width: 1280px) calc(50vw), (min-width: 1024px) calc(50vw), (min-width: 769px) calc(50vw - 64px), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)" 
                      src="//lifeionizers.com/cdn/shop/files/Faucet-Front.jpg?v=1742937545&width=1214" 
                      className="product-image img-fit img-fit--contain w-full" 
                      loading="lazy" 
                      width="1517.5" 
                      height="1518" 
                      alt="Stainless Steel Faucet"
                    />
                  </picture>
                  <img 
                    className="zoom-image zoom-image--contain top-0 absolute left-0 right-0 pointer-events-none js-zoom-image no-js-hidden" 
                    alt="Stainless Steel Faucet" 
                    src="data:image/svgxml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%201500%201500'%3E%3C/svg%3E" 
                    loading="lazy" 
                    data-src="//lifeionizers.com/cdn/shop/files/Faucet-Front.jpg?v=1742937545&width=1500" 
                    width="1500" 
                    height="1500" 
                    data-original-width="2295" 
                    data-original-height="2295"
                  />
                </a>
              </div>
            </li>
            
            <li className="media-viewer__item" data-media-id="40531909050656" data-media-type="image">
              <div className="media relative" style={{paddingTop: '100%'}}>
                <a 
                  href="//lifeionizers.com/cdn/shop/files/Life_Ionizer_MXL-5_Gold_Under-Counter.png?v=1742937382&width=1500" 
                  className="media--cover media--zoom media--zoom-not-loaded inline-flex overflow-hidden absolute top-0 left-0 w-full h-full js-zoom-link" 
                  target="_blank"
                >
                  <picture>
                    <source 
                      srcSet="//lifeionizers.com/cdn/shop/files/Life_Ionizer_MXL-5_Gold_Under-Counter.png?v=1742937382&width=690 690w, //lifeionizers.com/cdn/shop/files/Life_Ionizer_MXL-5_Gold_Under-Counter.png?v=1742937382&width=800 800w" 
                      media="(max-width: 600px)" 
                      width="800" 
                      height="800"
                    />
                    <img 
                      srcSet="//lifeionizers.com/cdn/shop/files/Life_Ionizer_MXL-5_Gold_Under-Counter.png?v=1742937382&width=800 640w, //lifeionizers.com/cdn/shop/files/Life_Ionizer_MXL-5_Gold_Under-Counter.png?v=1742937382&width=1125 900w, //lifeionizers.com/cdn/shop/files/Life_Ionizer_MXL-5_Gold_Under-Counter.png?v=1742937382&width=1517 1214w" 
                      sizes="(min-width: 1388px) 800px, (min-width: 1280px) calc(50vw), (min-width: 1024px) calc(50vw), (min-width: 769px) calc(50vw - 64px), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)" 
                      src="//lifeionizers.com/cdn/shop/files/Life_Ionizer_MXL-5_Gold_Under-Counter.png?v=1742937382&width=1214" 
                      className="product-image img-fit img-fit--contain w-full" 
                      loading="lazy" 
                      width="1517.5" 
                      height="1518" 
                      alt="Life Ionizer MXL 5 Gold Under Counter"
                    />
                  </picture>
                  <img 
                    className="zoom-image zoom-image--contain top-0 absolute left-0 right-0 pointer-events-none js-zoom-image no-js-hidden" 
                    alt="Life Ionizer MXL 5 Gold Under Counter" 
                    src="data:image/svgxml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%201500%201500'%3E%3C/svg%3E" 
                    loading="lazy" 
                    data-src="//lifeionizers.com/cdn/shop/files/Life_Ionizer_MXL-5_Gold_Under-Counter.png?v=1742937382&width=1500" 
                    width="1500" 
                    height="1500" 
                    data-original-width="2295" 
                    data-original-height="2295"
                  />
                </a>
              </div>
            </li>
            
            <li className="media-viewer__item" data-media-id="39478232023328" data-media-type="image">
              <div className="media relative" style={{paddingTop: '100%'}}>
                <a 
                  href="//lifeionizers.com/cdn/shop/files/GoldFaucetFront1.jpg?v=1742937506&width=1500" 
                  className="media--cover media--zoom media--zoom-not-loaded inline-flex overflow-hidden absolute top-0 left-0 w-full h-full js-zoom-link" 
                  target="_blank"
                >
                  <picture>
                    <source 
                      srcSet="//lifeionizers.com/cdn/shop/files/GoldFaucetFront1.jpg?v=1742937506&width=690 690w, //lifeionizers.com/cdn/shop/files/GoldFaucetFront1.jpg?v=1742937506&width=800 800w" 
                      media="(max-width: 600px)" 
                      width="800" 
                      height="800"
                    />
                    <img 
                      srcSet="//lifeionizers.com/cdn/shop/files/GoldFaucetFront1.jpg?v=1742937506&width=800 640w, //lifeionizers.com/cdn/shop/files/GoldFaucetFront1.jpg?v=1742937506&width=1125 900w, //lifeionizers.com/cdn/shop/files/GoldFaucetFront1.jpg?v=1742937506&width=1517 1214w" 
                      sizes="(min-width: 1388px) 800px, (min-width: 1280px) calc(50vw), (min-width: 1024px) calc(50vw), (min-width: 769px) calc(50vw - 64px), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)" 
                      src="//lifeionizers.com/cdn/shop/files/GoldFaucetFront1.jpg?v=1742937506&width=1214" 
                      className="product-image img-fit img-fit--contain w-full" 
                      loading="lazy" 
                      width="1517.5" 
                      height="1518" 
                      alt="Gold Faucet"
                    />
                  </picture>
                  <img 
                    className="zoom-image zoom-image--contain top-0 absolute left-0 right-0 pointer-events-none js-zoom-image no-js-hidden" 
                    alt="Gold Faucet" 
                    src="data:image/svgxml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%201500%201500'%3E%3C/svg%3E" 
                    loading="lazy" 
                    data-src="//lifeionizers.com/cdn/shop/files/GoldFaucetFront1.jpg?v=1742937506&width=1500" 
                    width="1500" 
                    height="1500" 
                    data-original-width="2295" 
                    data-original-height="2295"
                  />
                </a>
              </div>
            </li>
            
            <li className="media-viewer__item" data-media-id="40531909017888" data-media-type="image">
              <div className="media relative" style={{paddingTop: '100%'}}>
                <a 
                  href="//lifeionizers.com/cdn/shop/files/Life_Ionizer_MXL-5_black_Under-Counter.png?v=1742078763&width=1500" 
                  className="media--cover media--zoom media--zoom-not-loaded inline-flex overflow-hidden absolute top-0 left-0 w-full h-full js-zoom-link" 
                  target="_blank"
                >
                  <picture>
                    <source 
                      srcSet="//lifeionizers.com/cdn/shop/files/Life_Ionizer_MXL-5_black_Under-Counter.png?v=1742078763&width=690 690w, //lifeionizers.com/cdn/shop/files/Life_Ionizer_MXL-5_black_Under-Counter.png?v=1742078763&width=800 800w" 
                      media="(max-width: 600px)" 
                      width="800" 
                      height="800"
                    />
                    <img 
                      srcSet="//lifeionizers.com/cdn/shop/files/Life_Ionizer_MXL-5_black_Under-Counter.png?v=1742078763&width=800 640w, //lifeionizers.com/cdn/shop/files/Life_Ionizer_MXL-5_black_Under-Counter.png?v=1742078763&width=1125 900w, //lifeionizers.com/cdn/shop/files/Life_Ionizer_MXL-5_black_Under-Counter.png?v=1742078763&width=1517 1214w" 
                      sizes="(min-width: 1388px) 800px, (min-width: 1280px) calc(50vw), (min-width: 1024px) calc(50vw), (min-width: 769px) calc(50vw - 64px), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)" 
                      src="//lifeionizers.com/cdn/shop/files/Life_Ionizer_MXL-5_black_Under-Counter.png?v=1742078763&width=1214" 
                      className="product-image img-fit img-fit--contain w-full" 
                      loading="lazy" 
                      width="1517.5" 
                      height="1518" 
                      alt="Life Ionizer MXL 5 black Under Counter"
                    />
                  </picture>
                  <img 
                    className="zoom-image zoom-image--contain top-0 absolute left-0 right-0 pointer-events-none js-zoom-image no-js-hidden" 
                    alt="Life Ionizer MXL 5 black Under Counter" 
                    src="data:image/svgxml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%201500%201500'%3E%3C/svg%3E" 
                    loading="lazy" 
                    data-src="//lifeionizers.com/cdn/shop/files/Life_Ionizer_MXL-5_black_Under-Counter.png?v=1742078763&width=1500" 
                    width="1500" 
                    height="1500" 
                    data-original-width="2500" 
                    data-original-height="2500"
                  />
                </a>
              </div>
            </li>
            
            <li className="media-viewer__item" data-media-id="39478238150944" data-media-type="image">
              <div className="media relative" style={{paddingTop: '100%'}}>
                <a 
                  href="//lifeionizers.com/cdn/shop/files/BlackFaucetFront1.jpg?v=1742937570&width=1500" 
                  className="media--cover media--zoom media--zoom-not-loaded inline-flex overflow-hidden absolute top-0 left-0 w-full h-full js-zoom-link" 
                  target="_blank"
                >
                  <picture>
                    <source 
                      srcSet="//lifeionizers.com/cdn/shop/files/BlackFaucetFront1.jpg?v=1742937570&width=690 690w, //lifeionizers.com/cdn/shop/files/BlackFaucetFront1.jpg?v=1742937570&width=800 800w" 
                      media="(max-width: 600px)" 
                      width="800" 
                      height="800"
                    />
                    <img 
                      srcSet="//lifeionizers.com/cdn/shop/files/BlackFaucetFront1.jpg?v=1742937570&width=800 640w, //lifeionizers.com/cdn/shop/files/BlackFaucetFront1.jpg?v=1742937570&width=1125 900w, //lifeionizers.com/cdn/shop/files/BlackFaucetFront1.jpg?v=1742937570&width=1517 1214w" 
                      sizes="(min-width: 1388px) 800px, (min-width: 1280px) calc(50vw), (min-width: 1024px) calc(50vw), (min-width: 769px) calc(50vw - 64px), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)" 
                      src="//lifeionizers.com/cdn/shop/files/BlackFaucetFront1.jpg?v=1742937570&width=1214" 
                      className="product-image img-fit img-fit--contain w-full" 
                      loading="lazy" 
                      width="1517.5" 
                      height="1518" 
                      alt="Black Faucet"
                    />
                  </picture>
                  <img 
                    className="zoom-image zoom-image--contain top-0 absolute left-0 right-0 pointer-events-none js-zoom-image no-js-hidden" 
                    alt="Black Faucet" 
                    src="data:image/svgxml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%201500%201500'%3E%3C/svg%3E" 
                    loading="lazy" 
                    data-src="//lifeionizers.com/cdn/shop/files/BlackFaucetFront1.jpg?v=1742937570&width=1500" 
                    width="1500" 
                    height="1500" 
                    data-original-width="2295" 
                    data-original-height="2295"
                  />
                </a>
              </div>
            </li>
            
            <li className="media-viewer__item" data-media-id="40625991319840" data-media-type="image">
              <div className="media relative" style={{paddingTop: '100%'}}>
                <a 
                  href="//lifeionizers.com/cdn/shop/files/MXL_5_Rose_Gold_Under_Counter.png?v=1742855339&width=1500" 
                  className="media--cover media--zoom media--zoom-not-loaded inline-flex overflow-hidden absolute top-0 left-0 w-full h-full js-zoom-link" 
                  target="_blank"
                >
                  <picture>
                    <source 
                      srcSet="//lifeionizers.com/cdn/shop/files/MXL_5_Rose_Gold_Under_Counter.png?v=1742855339&width=690 690w, //lifeionizers.com/cdn/shop/files/MXL_5_Rose_Gold_Under_Counter.png?v=1742855339&width=800 800w" 
                      media="(max-width: 600px)" 
                      width="800" 
                      height="800"
                    />
                    <img 
                      srcSet="//lifeionizers.com/cdn/shop/files/MXL_5_Rose_Gold_Under_Counter.png?v=1742855339&width=800 640w, //lifeionizers.com/cdn/shop/files/MXL_5_Rose_Gold_Under_Counter.png?v=1742855339&width=1125 900w, //lifeionizers.com/cdn/shop/files/MXL_5_Rose_Gold_Under_Counter.png?v=1742855339&width=1517 1214w" 
                      sizes="(min-width: 1388px) 800px, (min-width: 1280px) calc(50vw), (min-width: 1024px) calc(50vw), (min-width: 769px) calc(50vw - 64px), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)" 
                      src="//lifeionizers.com/cdn/shop/files/MXL_5_Rose_Gold_Under_Counter.png?v=1742855339&width=1214" 
                      className="product-image img-fit img-fit--contain w-full" 
                      loading="lazy" 
                      width="1517.5" 
                      height="1518" 
                      alt="MXL 5 Rose Gold"
                    />
                  </picture>
                  <img 
                    className="zoom-image zoom-image--contain top-0 absolute left-0 right-0 pointer-events-none js-zoom-image no-js-hidden" 
                    alt="MXL 5 Rose Gold" 
                    src="data:image/svgxml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%201500%201500'%3E%3C/svg%3E" 
                    loading="lazy" 
                    data-src="//lifeionizers.com/cdn/shop/files/MXL_5_Rose_Gold_Under_Counter.png?v=1742855339&width=1500" 
                    width="1500" 
                    height="1500" 
                    data-original-width="2160" 
                    data-original-height="2160"
                  />
                </a>
              </div>
            </li>
            
            <li className="media-viewer__item" data-media-id="40625991057696" data-media-type="image">
              <div className="media relative" style={{paddingTop: '100%'}}>
                <a 
                  href="//lifeionizers.com/cdn/shop/files/Rose_Gold_Faucet.png?v=1742937324&width=1500" 
                  className="media--cover media--zoom media--zoom-not-loaded inline-flex overflow-hidden absolute top-0 left-0 w-full h-full js-zoom-link" 
                  target="_blank"
                >
                  <picture>
                    <source 
                      srcSet="//lifeionizers.com/cdn/shop/files/Rose_Gold_Faucet.png?v=1742937324&width=690 690w, //lifeionizers.com/cdn/shop/files/Rose_Gold_Faucet.png?v=1742937324&width=800 800w" 
                      media="(max-width: 600px)" 
                      width="800" 
                      height="800"
                    />
                    <img 
                      srcSet="//lifeionizers.com/cdn/shop/files/Rose_Gold_Faucet.png?v=1742937324&width=800 640w, //lifeionizers.com/cdn/shop/files/Rose_Gold_Faucet.png?v=1742937324&width=1125 900w, //lifeionizers.com/cdn/shop/files/Rose_Gold_Faucet.png?v=1742937324&width=1517 1214w" 
                      sizes="(min-width: 1388px) 800px, (min-width: 1280px) calc(50vw), (min-width: 1024px) calc(50vw), (min-width: 769px) calc(50vw - 64px), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)" 
                      src="//lifeionizers.com/cdn/shop/files/Rose_Gold_Faucet.png?v=1742937324&width=1214" 
                      className="product-image img-fit img-fit--contain w-full" 
                      loading="lazy" 
                      width="1517.5" 
                      height="1518" 
                      alt="Rose Gold Faucet"
                    />
                  </picture>
                  <img 
                    className="zoom-image zoom-image--contain top-0 absolute left-0 right-0 pointer-events-none js-zoom-image no-js-hidden" 
                    alt="Rose Gold Faucet" 
                    src="data:image/svgxml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%201500%201500'%3E%3C/svg%3E" 
                    loading="lazy" 
                    data-src="//lifeionizers.com/cdn/shop/files/Rose_Gold_Faucet.png?v=1742937324&width=1500" 
                    width="1500" 
                    height="1500" 
                    data-original-width="2295" 
                    data-original-height="2295"
                  />
                </a>
              </div>
            </li>
            
            <li className="media-viewer__item" data-media-id="40625991221536" data-media-type="image">
              <div className="media relative" style={{paddingTop: '100%'}}>
                <a 
                  href="//lifeionizers.com/cdn/shop/files/MXL_5_Oil_Rubbed_Under_Counter.png?v=1742936657&width=1500" 
                  className="media--cover media--zoom media--zoom-not-loaded inline-flex overflow-hidden absolute top-0 left-0 w-full h-full js-zoom-link" 
                  target="_blank"
                >
                  <picture>
                    <source 
                      srcSet="//lifeionizers.com/cdn/shop/files/MXL_5_Oil_Rubbed_Under_Counter.png?v=1742936657&width=690 690w, //lifeionizers.com/cdn/shop/files/MXL_5_Oil_Rubbed_Under_Counter.png?v=1742936657&width=800 800w" 
                      media="(max-width: 600px)" 
                      width="800" 
                      height="800"
                    />
                    <img 
                      srcSet="//lifeionizers.com/cdn/shop/files/MXL_5_Oil_Rubbed_Under_Counter.png?v=1742936657&width=800 640w, //lifeionizers.com/cdn/shop/files/MXL_5_Oil_Rubbed_Under_Counter.png?v=1742936657&width=1125 900w, //lifeionizers.com/cdn/shop/files/MXL_5_Oil_Rubbed_Under_Counter.png?v=1742936657&width=1517 1214w" 
                      sizes="(min-width: 1388px) 800px, (min-width: 1280px) calc(50vw), (min-width: 1024px) calc(50vw), (min-width: 769px) calc(50vw - 64px), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)" 
                      src="//lifeionizers.com/cdn/shop/files/MXL_5_Oil_Rubbed_Under_Counter.png?v=1742936657&width=1214" 
                      className="product-image img-fit img-fit--contain w-full" 
                      loading="lazy" 
                      width="1517.5" 
                      height="1518" 
                      alt="MXL 5 Oil Rubbed Under Counter"
                    />
                  </picture>
                  <img 
                    className="zoom-image zoom-image--contain top-0 absolute left-0 right-0 pointer-events-none js-zoom-image no-js-hidden" 
                    alt="MXL 5 Oil Rubbed Under Counter" 
                    src="data:image/svgxml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%201500%201500'%3E%3C/svg%3E" 
                    loading="lazy" 
                    data-src="//lifeionizers.com/cdn/shop/files/MXL_5_Oil_Rubbed_Under_Counter.png?v=1742936657&width=1500" 
                    width="1500" 
                    height="1500" 
                    data-original-width="2160" 
                    data-original-height="2160"
                  />
                </a>
              </div>
            </li>
            
            <li className="media-viewer__item" data-media-id="40625990697248" data-media-type="image">
              <div className="media relative" style={{paddingTop: '100%'}}>
                <a 
                  href="//lifeionizers.com/cdn/shop/files/Oil_Rubbed_Faucet.png?v=1742937352&width=1500" 
                  className="media--cover media--zoom media--zoom-not-loaded inline-flex overflow-hidden absolute top-0 left-0 w-full h-full js-zoom-link" 
                  target="_blank"
                >
                  <picture>
                    <source 
                      srcSet="//lifeionizers.com/cdn/shop/files/Oil_Rubbed_Faucet.png?v=1742937352&width=690 690w, //lifeionizers.com/cdn/shop/files/Oil_Rubbed_Faucet.png?v=1742937352&width=800 800w" 
                      media="(max-width: 600px)" 
                      width="800" 
                      height="800"
                    />
                    <img 
                      srcSet="//lifeionizers.com/cdn/shop/files/Oil_Rubbed_Faucet.png?v=1742937352&width=800 640w, //lifeionizers.com/cdn/shop/files/Oil_Rubbed_Faucet.png?v=1742937352&width=1125 900w, //lifeionizers.com/cdn/shop/files/Oil_Rubbed_Faucet.png?v=1742937352&width=1517 1214w" 
                      sizes="(min-width: 1388px) 800px, (min-width: 1280px) calc(50vw), (min-width: 1024px) calc(50vw), (min-width: 769px) calc(50vw - 64px), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)" 
                      src="//lifeionizers.com/cdn/shop/files/Oil_Rubbed_Faucet.png?v=1742937352&width=1214" 
                      className="product-image img-fit img-fit--contain w-full" 
                      loading="lazy" 
                      width="1517.5" 
                      height="1518" 
                      alt="Oil Rubbed Faucet"
                    />
                  </picture>
                  <img 
                    className="zoom-image zoom-image--contain top-0 absolute left-0 right-0 pointer-events-none js-zoom-image no-js-hidden" 
                    alt="Oil Rubbed Faucet" 
                    src="data:image/svgxml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%201500%201500'%3E%3C/svg%3E" 
                    loading="lazy" 
                    data-src="//lifeionizers.com/cdn/shop/files/Oil_Rubbed_Faucet.png?v=1742937352&width=1500" 
                    width="1500" 
                    height="1500" 
                    data-original-width="2295" 
                    data-original-height="2295"
                  />
                </a>
              </div>
            </li>
          </ul>
          
          <div className="media-ctrl media-ctrl--lg-down-static no-js-hidden">
            <button 
              type="button" 
              className="media-ctrl__btn tap-target vertical-center btn lg:hidden" 
              name="prev" 
              aria-controls="gallery-viewer" 
              disabled
            >
              <span className="visually-hidden">Previous</span>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" role="presentation" className="icon">
                <path d="m6.797 11.625 8.03-8.03 1.06 1.06-6.97 6.97 6.97 6.97-1.06 1.06z"/>
              </svg>
            </button>
            
            <div className="media-ctrl__counter text-sm">
              <span className="media-ctrl__current-item">1</span>
              <span aria-hidden="true">/ </span>
              <span className="visually-hidden">of</span>
              <span className="media-ctrl__total-items">13</span>
            </div>
            
            <button 
              type="button" 
              className="media-ctrl__btn tap-target vertical-center btn lg:hidden" 
              name="next" 
              aria-controls="gallery-viewer"
            >
              <span className="visually-hidden">Next</span>
              <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false" role="presentation" className="icon">
                <path d="m9.693 4.5 7.5 7.5-7.5 7.5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
              </svg>
            </button>
          </div>
          
          <div className="loading-spinner loading-spinner--out" role="status">
            <span className="sr-only">Loading...</span>
          </div>
        </div>
        
        <div className="media-gallery__thumbs hidden md:block no-js-hidden">
          <ul className="media-thumbs relative flex" role="list">
            <li className="media-thumbs__item" data-media-id="40558902608160">
              <button 
                className="media-thumbs__btn media relative w-full" 
                aria-current="true" 
                aria-controls="gallery-viewer" 
                style={{paddingTop: '100%'}}
              >
                <span className="visually-hidden">Load image 1 in gallery view</span>
                <img 
                  srcSet="//lifeionizers.com/cdn/shop/files/MXL-5_02.png?v=1741812519&width=80, //lifeionizers.com/cdn/shop/files/MXL-5_02.png?v=1741812519&width=160 2x" 
                  src="//lifeionizers.com/cdn/shop/files/MXL-5_02.png?v=1741812519&width=160" 
                  className="img-fit img-fit--contain w-full" 
                  loading="eager" 
                  width="160" 
                  height="160" 
                  alt="MXL 5 Life Ionizer Alkaline Water Purifier hydrogen machine"
                />
              </button>
            </li>
            
            <li className="media-thumbs__item" data-media-id="40569686884640">
              <button 
                className="media-thumbs__btn media relative w-full" 
                aria-controls="gallery-viewer" 
                style={{paddingTop: '100%'}}
              >
                <span className="visually-hidden">Load image 2 in gallery view</span>
                <img 
                  srcSet="//lifeionizers.com/cdn/shop/files/mxl_Ionizer_back_side.png?v=1741813301&width=80, //lifeionizers.com/cdn/shop/files/mxl_Ionizer_back_side.png?v=1741813301&width=160 2x" 
                  src="//lifeionizers.com/cdn/shop/files/mxl_Ionizer_back_side.png?v=1741813301&width=160" 
                  className="img-fit img-fit--contain w-full" 
                  loading="eager" 
                  width="160" 
                  height="160" 
                  alt="MXL Life Ionizers"
                />
              </button>
            </li>
            
            <li className="media-thumbs__item" data-media-id="40558903132448">
              <button 
                className="media-thumbs__btn media relative w-full" 
                aria-controls="gallery-viewer" 
                style={{paddingTop: '100%'}}
              >
                <span className="visually-hidden">Load image 3 in gallery view</span>
                <img 
                  srcSet="//lifeionizers.com/cdn/shop/files/MXL-5_01.png?v=1742078763&width=80, //lifeionizers.com/cdn/shop/files/MXL-5_01.png?v=1742078763&width=160 2x" 
                  src="//lifeionizers.com/cdn/shop/files/MXL-5_01.png?v=1742078763&width=160" 
                  className="img-fit img-fit--contain w-full" 
                  loading="eager" 
                  width="160" 
                  height="160" 
                  alt="Life Ionizer MXL 5 Alkaline Water Purifier hydrogen machine"
                />
              </button>
            </li>
            
            <li className="media-thumbs__item" data-media-id="40531908985120">
              <button 
                className="media-thumbs__btn media relative w-full" 
                aria-controls="gallery-viewer" 
                style={{paddingTop: '100%'}}
              >
                <span className="visually-hidden">Load image 4 in gallery view</span>
                <img 
                  srcSet="//lifeionizers.com/cdn/shop/files/Life_Ionizer_MXL-5_Stainless_Steel_Under-Counter.png?v=1741812469&width=80, //lifeionizers.com/cdn/shop/files/Life_Ionizer_MXL-5_Stainless_Steel_Under-Counter.png?v=1741812469&width=160 2x" 
                  src="//lifeionizers.com/cdn/shop/files/Life_Ionizer_MXL-5_Stainless_Steel_Under-Counter.png?v=1741812469&width=160" 
                  className="img-fit img-fit--contain w-full" 
                  loading="eager" 
                  width="160" 
                  height="160" 
                  alt="Life Ionizer MXL 5 Stainless Steel Under Counter"
                />
              </button>
            </li>
            
            <li className="media-thumbs__item" data-media-id="39478227042592">
              <button 
                className="media-thumbs__btn media relative w-full" 
                aria-controls="gallery-viewer" 
                style={{paddingTop: '100%'}}
              >
                <span className="visually-hidden">Load image 5 in gallery view</span>
                <img 
                  srcSet="//lifeionizers.com/cdn/shop/files/Faucet-Front.jpg?v=1742937545&width=80, //lifeionizers.com/cdn/shop/files/Faucet-Front.jpg?v=1742937545&width=160 2x" 
                  src="//lifeionizers.com/cdn/shop/files/Faucet-Front.jpg?v=1742937545&width=160" 
                  className="img-fit img-fit--contain w-full" 
                  loading="eager" 
                  width="160" 
                  height="160" 
                  alt="Stainless Steel Faucet"
                />
              </button>
            </li>
            
            <li className="media-thumbs__item" data-media-id="40531909050656">
              <button 
                className="media-thumbs__btn media relative w-full" 
                aria-controls="gallery-viewer" 
                style={{paddingTop: '100%'}}
              >
                <span className="visually-hidden">Load image 6 in gallery view</span>
                <img 
                  srcSet="//lifeionizers.com/cdn/shop/files/Life_Ionizer_MXL-5_Gold_Under-Counter.png?v=1742937382&width=80, //lifeionizers.com/cdn/shop/files/Life_Ionizer_MXL-5_Gold_Under-Counter.png?v=1742937382&width=160 2x" 
                  src="//lifeionizers.com/cdn/shop/files/Life_Ionizer_MXL-5_Gold_Under-Counter.png?v=1742937382&width=160" 
                  className="img-fit img-fit--contain w-full" 
                  loading="eager" 
                  width="160" 
                  height="160" 
                  alt="Life Ionizer MXL 5 Gold Under Counter"
                />
              </button>
            </li>
            
            <li className="media-thumbs__item" data-media-id="39478232023328">
              <button 
                className="media-thumbs__btn media relative w-full" 
                aria-controls="gallery-viewer" 
                style={{paddingTop: '100%'}}
              >
                <span className="visually-hidden">Load image 7 in gallery view</span>
                <img 
                  srcSet="//lifeionizers.com/cdn/shop/files/GoldFaucetFront1.jpg?v=1742937506&width=80, //lifeionizers.com/cdn/shop/files/GoldFaucetFront1.jpg?v=1742937506&width=160 2x" 
                  src="//lifeionizers.com/cdn/shop/files/GoldFaucetFront1.jpg?v=1742937506&width=160" 
                  className="img-fit img-fit--contain w-full" 
                  loading="eager" 
                  width="160" 
                  height="160" 
                  alt="Gold Faucet"
                />
              </button>
            </li>
            
            <li className="media-thumbs__item" data-media-id="40531909017888">
              <button 
                className="media-thumbs__btn media relative w-full" 
                aria-controls="gallery-viewer" 
                style={{paddingTop: '100%'}}
              >
                <span className="visually-hidden">Load image 8 in gallery view</span>
                <img 
                  srcSet="//lifeionizers.com/cdn/shop/files/Life_Ionizer_MXL-5_black_Under-Counter.png?v=1742078763&width=80, //lifeionizers.com/cdn/shop/files/Life_Ionizer_MXL-5_black_Under-Counter.png?v=1742078763&width=160 2x" 
                  src="//lifeionizers.com/cdn/shop/files/Life_Ionizer_MXL-5_black_Under-Counter.png?v=1742078763&width=160" 
                  className="img-fit img-fit--contain w-full" 
                  loading="eager" 
                  width="160" 
                  height="160" 
                  alt="Life Ionizer MXL 5 black Under Counter"
                />
              </button>
            </li>
            
            <li className="media-thumbs__item" data-media-id="39478238150944">
              <button 
                className="media-thumbs__btn media relative w-full" 
                aria-controls="gallery-viewer" 
                style={{paddingTop: '100%'}}
              >
                <span className="visually-hidden">Load image 9 in gallery view</span>
                <img 
                  srcSet="//lifeionizers.com/cdn/shop/files/BlackFaucetFront1.jpg?v=1742937570&width=80, //lifeionizers.com/cdn/shop/files/BlackFaucetFront1.jpg?v=1742937570&width=160 2x" 
                  src="//lifeionizers.com/cdn/shop/files/BlackFaucetFront1.jpg?v=1742937570&width=160" 
                  className="img-fit img-fit--contain w-full" 
                  loading="eager" 
                  width="160" 
                  height="160" 
                  alt="Black Faucet"
                />
              </button>
            </li>
            
            <li className="media-thumbs__item" data-media-id="40625991319840">
              <button 
                className="media-thumbs__btn media relative w-full" 
                aria-controls="gallery-viewer" 
                style={{paddingTop: '100%'}}
              >
                <span className="visually-hidden">Load image 10 in gallery view</span>
                <img 
                  srcSet="//lifeionizers.com/cdn/shop/files/MXL_5_Rose_Gold_Under_Counter.png?v=1742855339&width=80, //lifeionizers.com/cdn/shop/files/MXL_5_Rose_Gold_Under_Counter.png?v=1742855339&width=160 2x" 
                  src="//lifeionizers.com/cdn/shop/files/MXL_5_Rose_Gold_Under_Counter.png?v=1742855339&width=160" 
                  className="img-fit img-fit--contain w-full" 
                  loading="eager" 
                  width="160" 
                  height="160" 
                  alt="MXL 5 Rose Gold"
                />
              </button>
            </li>
            
            <li className="media-thumbs__item" data-media-id="40625991057696">
              <button 
                className="media-thumbs__btn media relative w-full" 
                aria-controls="gallery-viewer" 
                style={{paddingTop: '100%'}}
              >
                <span className="visually-hidden">Load image 11 in gallery view</span>
                <img 
                  srcSet="//lifeionizers.com/cdn/shop/files/Rose_Gold_Faucet.png?v=1742937324&width=80, //lifeionizers.com/cdn/shop/files/Rose_Gold_Faucet.png?v=1742937324&width=160 2x" 
                  src="//lifeionizers.com/cdn/shop/files/Rose_Gold_Faucet.png?v=1742937324&width=160" 
                  className="img-fit img-fit--contain w-full" 
                  loading="eager" 
                  width="160" 
                  height="160" 
                  alt="Rose Gold Faucet"
                />
              </button>
            </li>
            
            <li className="media-thumbs__item" data-media-id="40625991221536">
              <button 
                className="media-thumbs__btn media relative w-full" 
                aria-controls="gallery-viewer" 
                style={{paddingTop: '100%'}}
              >
                <span className="visually-hidden">Load image 12 in gallery view</span>
                <img 
                  srcSet="//lifeionizers.com/cdn/shop/files/MXL_5_Oil_Rubbed_Under_Counter.png?v=1742936657&width=80, //lifeionizers.com/cdn/shop/files/MXL_5_Oil_Rubbed_Under_Counter.png?v=1742936657&width=160 2x" 
                  src="//lifeionizers.com/cdn/shop/files/MXL_5_Oil_Rubbed_Under_Counter.png?v=1742936657&width=160" 
                  className="img-fit img-fit--contain w-full" 
                  loading="eager" 
                  width="160" 
                  height="160" 
                  alt="MXL 5 Oil Rubbed Under Counter"
                />
              </button>
            </li>
            
            <li className="media-thumbs__item" data-media-id="40625990697248">
              <button 
                className="media-thumbs__btn media relative w-full" 
                aria-controls="gallery-viewer" 
                style={{paddingTop: '100%'}}
              >
                <span className="visually-hidden">Load image 13 in gallery view</span>
                <img 
                  srcSet="//lifeionizers.com/cdn/shop/files/Oil_Rubbed_Faucet.png?v=1742937352&width=80, //lifeionizers.com/cdn/shop/files/Oil_Rubbed_Faucet.png?v=1742937352&width=160 2x" 
                  src="//lifeionizers.com/cdn/shop/files/Oil_Rubbed_Faucet.png?v=1742937352&width=160" 
                  className="img-fit img-fit--contain w-full" 
                  loading="eager" 
                  width="160" 
                  height="160" 
                  alt="Oil Rubbed Faucet"
                />
              </button>
            </li>
          </ul>
        </div>
      </media-gallery>
    </div>
  );
};

export default ProductMediaGallery;