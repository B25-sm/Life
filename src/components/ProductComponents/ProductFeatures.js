'use client';

import { useEffect, useState } from 'react';

const ProductFeatures = () => {
  const [activeHotspot, setActiveHotspot] = useState(null);

  useEffect(() => {
    // Load external CSS and JS files
    const loadExternalAssets = () => {
      // Load CSS
      const cssLink = document.createElement('link');
      cssLink.rel = 'stylesheet';
      cssLink.href = '//lifeionizers.com/cdn/shop/t/6/assets/hotspots-image.css?v=116084009529044875431758104083';
      cssLink.media = 'print';
      cssLink.onload = () => {
        cssLink.media = 'all';
      };
      document.head.appendChild(cssLink);

      // Load JS
      const jsScript = document.createElement('script');
      jsScript.src = '//lifeionizers.com/cdn/shop/t/6/assets/hotspots-image.js?v=26831080853938289531758104083';
      jsScript.defer = true;
      document.head.appendChild(jsScript);
    };

    loadExternalAssets();

    // Add custom styles
    const style = document.createElement('style');
    style.textContent = `
      #template--25503189631264__product-features {
        --hotspot-color: 0 181 225;
        --hotspot-cross-color: #000;
      }

      /* Hotspot button styles */
      .hotspot__btn {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background-color: rgba(0, 181, 225, 0.8);
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.3s ease;
        z-index: 5;
      }

      .hotspot__btn:hover {
        background-color: rgba(0, 181, 225, 1);
        transform: scale(1.1);
      }

      .hotspot__btn svg {
        color: #000;
        width: 20px;
        height: 20px;
      }

      /* Hotspot card styles */
      .hotspot__card {
        background: white;
        border-radius: 8px;
        padding: 15px;
        min-width: 200px;
        max-width: 250px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 10;
        position: absolute;
        top: 50px;
        left: 50%;
        transform: translateX(-50%);
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
      }

      .hotspot__card.active {
        opacity: 1;
        visibility: visible;
        display: block !important;
      }

      .hotspot__card h6 {
        margin: 0 0 10px 0;
        font-size: 16px;
        font-weight: bold;
        color: #000;
      }

      .hotspot__card p {
        margin: 0;
        font-size: 14px;
        color: #333;
        line-height: 1.4;
      }

      /* Ensure hotspots are visible */
      .hotspot {
        z-index: 5;
      }

      .product-features__image {
        position: relative;
      }
    `;
    document.head.appendChild(style);

    return () => {
      // Cleanup
      const cssLink = document.querySelector('link[href*="hotspots-image.css"]');
      const jsScript = document.querySelector('script[src*="hotspots-image.js"]');
      if (cssLink && cssLink.parentNode) {
        cssLink.parentNode.removeChild(cssLink);
      }
      if (jsScript && jsScript.parentNode) {
        jsScript.parentNode.removeChild(jsScript);
      }
      if (style.parentNode) {
        style.parentNode.removeChild(style);
      }
    };
  }, []);

  const toggleHotspot = (index) => {
    setActiveHotspot(activeHotspot === index ? null : index);
  };

  const closeHotspot = () => {
    setActiveHotspot(null);
  };

  // Close hotspot when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (activeHotspot !== null && !event.target.closest('.hotspot')) {
        closeHotspot();
      }
    };

    if (activeHotspot !== null) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [activeHotspot]);

  const hotspots = [
    {
      id: 1,
      title: "Citric Acid Cleaning Cartridge",
      description: "Clean your chamber & plates every 4 months (2 users) & at 3 months for 3 or more users.",
      position: { top: "38%", left: "50%" }
    },
    {
      id: 2,
      title: "Filter #1",
      description: "Replace every 600 gallons or 8 months, whichever comes first.",
      position: { top: "30%", left: "60%" }
    },
    {
      id: 3,
      title: "Filter #2",
      description: "Replace every 1,000 gallons or 12 months, whichever comes first.",
      position: { top: "31%", left: "40%" }
    },
    {
      id: 4,
      title: "7500/7600/8000 Series",
      description: "Enhancing ionization, removing fluoride, chlorine, and industrial contaminants.",
      position: { top: "56%", left: "30%" }
    },
    {
      id: 5,
      title: "7700/9000/Next Gen Series",
      description: "Dual-stage filtration for eliminating pharmaceuticals, lead, and bacteria.",
      position: { top: "56%", left: "70%" }
    }
  ];

  return (
    <section id="shopify-section-template--25503189631264__product-features" className="shopify-section cc-product-features">
      <div className="container" id="template--25503189631264__product-features">
        <div className="section">
          <div className="product-features__text text-center" data-cc-animate>
            <div className="card card--wide h-full">
              <div className="card__info reading-width--inline mx-auto">
                <h2 className="section__block section__block--heading h3">Types of Life Ionizer Replacement Filters</h2>
                <div className="section__block overflow-auto rte">
                  <p>Life Ionizer offers a variety of filters designed for different models and water conditions</p>
                </div>
              </div>
            </div>
          </div>
          <div className="product-features relative">
            <div className="product-features__image block relative overflow-hidden" data-cc-animate>
              <img 
                srcSet="//lifeionizers.com/cdn/shop/files/Types_of_Life_Ionizer_Replacement_Filters_2.png?v=1741219479&width=600 480w, //lifeionizers.com/cdn/shop/files/Types_of_Life_Ionizer_Replacement_Filters_2.png?v=1741219479&width=1225 980w, //lifeionizers.com/cdn/shop/files/Types_of_Life_Ionizer_Replacement_Filters_2.png?v=1741219479&width=1500 1200w" 
                sizes="(min-width: 1280px) 1400px, (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)" 
                src="//lifeionizers.com/cdn/shop/files/Types_of_Life_Ionizer_Replacement_Filters_2.png?v=1741219479&width=1200" 
                className="block mx-auto w-full" 
                style={{objectPosition: '50.0% 50.0%'}} 
                loading="lazy" 
                width="1500.0" 
                height="845" 
                alt="Types of Life Ionizer Replacement Filters 2"
              />
              
              {hotspots.map((hotspot, index) => (
                <div 
                  key={hotspot.id}
                  className="hotspot absolute" 
                  data-x="50" 
                  data-y="50" 
                  style={{top: hotspot.position.top, left: hotspot.position.left}}
                >
                  <button 
                    type="button" 
                    className="hotspot__btn relative tap-target no-js-hidden" 
                    aria-expanded={activeHotspot === index}
                    onClick={() => toggleHotspot(index)}
                  >
                    <span className="visually-hidden">View details</span>
                    <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" focusable="false" role="presentation" className="icon">
                      {activeHotspot === index ? (
                        <path d="M4 4l16 16M20 4L4 20" stroke="currentColor" strokeWidth="2" fill="none"/>
                      ) : (
                        <>
                          <path className="h-line" d="M4 12h16"/>
                          <path className="v-line" d="M12 4v16"/>
                        </>
                      )}
                    </svg>
                  </button>
                  <div 
                    className={`hotspot__card hotspot__card--wide absolute no-js-hidden text-start ${activeHotspot === index ? 'active' : ''}`}
                    aria-hidden={activeHotspot !== index}
                  >
                    <h6>{hotspot.title}</h6>
                    <div className="rte">
                      <p>{hotspot.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductFeatures;