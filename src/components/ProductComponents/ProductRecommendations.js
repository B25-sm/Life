'use client';

import { useEffect } from 'react';

const ProductRecommendations = () => {
  useEffect(() => {
    // Load external CSS files
    const cssFiles = [
      '//lifeionizers.com/cdn/shop/t/6/assets/product.css?v=39469541301224235251758104083',
      '//lifeionizers.com/cdn/shop/t/6/assets/quick-add.css?v=35249579494178169851758104083'
    ];

    const cssLinks = cssFiles.map(href => {
      const link = document.createElement('link');
      link.href = href;
      link.rel = 'stylesheet';
      link.type = 'text/css';
      link.media = 'print';
      link.onload = function() {
        this.media = 'all';
      };
      document.head.appendChild(link);
      return link;
    });

    // Load external JS files
    const jsFiles = [
      '//lifeionizers.com/cdn/shop/t/6/assets/product-card-image-slider.js?v=154565535323743282431758104083',
      '//lifeionizers.com/cdn/shop/t/6/assets/quick-add.js?v=36670813702257243391758104083',
      '//lifeionizers.com/cdn/shop/t/6/assets/variant-picker.js?v=143941507225618734201758104083',
      '//lifeionizers.com/cdn/shop/t/6/assets/product-form.js?v=131379636371976267351758104083',
      '//lifeionizers.com/cdn/shop/t/6/assets/custom-select.js?v=165097283151564761351758104083'
    ];

    const jsScripts = jsFiles.map(src => {
      const script = document.createElement('script');
      script.src = src;
      script.defer = true;
      document.head.appendChild(script);
      return script;
    });

    // Cleanup function
    return () => {
      cssLinks.forEach(link => {
        if (link.parentNode) {
          link.parentNode.removeChild(link);
        }
      });
      jsScripts.forEach(script => {
        if (script.parentNode) {
          script.parentNode.removeChild(script);
        }
      });
    };
  }, []);

  // Sample product data
  const products = [
    {
      id: '1',
      title: 'Life Ionizer LC-11 Alkaline Water Ionizer',
      price: '$1,299.00',
      image: '//lifeionizers.com/cdn/shop/files/Life_Ionizer_LC-11_Alkaline_Water_Ionizer_01.png?v=1737166172&width=400',
      imageAlt: 'Life Ionizer LC-11',
      link: '/products/life-ionizer-lc-11'
    },
    {
      id: '2',
      title: 'Life Ionizer MXL-15 Under Counter',
      price: '$1,599.00',
      image: '//lifeionizers.com/cdn/shop/files/mxl-15-uc-front_e0570fc2-77ed-4119-89ae-b63f5aa37e4a.jpg?v=1742078424&width=400',
      imageAlt: 'Life Ionizer MXL-15',
      link: '/products/life-ionizer-mxl-15'
    },
    {
      id: '3',
      title: 'Life Ionizer LC-30 Commercial',
      price: '$2,299.00',
      image: '//lifeionizers.com/cdn/shop/files/LC-30Front.jpg?v=1741188972&width=400',
      imageAlt: 'Life Ionizer LC-30',
      link: '/products/life-ionizer-lc-30'
    },
    {
      id: '4',
      title: 'Whole Home Filtration System',
      price: '$899.00',
      image: '//lifeionizers.com/cdn/shop/files/Double-Dolphin-Whole-Home-Filtration.jpg?v=1741207016&width=400',
      imageAlt: 'Whole Home Filtration',
      link: '/products/whole-home-filtration'
    },
    {
      id: '5',
      title: 'MXL Series Faucet Conversion Kit',
      price: '$199.00',
      image: '//lifeionizers.com/cdn/shop/files/GoldFaucetTop1.jpg?v=1741206987&width=400',
      imageAlt: 'MXL Series Faucet Kit',
      link: '/products/mxl-faucet-kit'
    },
    {
      id: '6',
      title: 'Replacement Filter Set',
      price: '$149.00',
      image: '//lifeionizers.com/cdn/shop/files/MX_MXL_Filter1.jpg?v=1741206900&width=400',
      imageAlt: 'Replacement Filters',
      link: '/products/replacement-filters'
    }
  ];
//style={{backgroundColor:'#ee6052',border:'none',color:'#fff'}}
  return (
    <section id="shopify-section-template--25503189631264__recommendations" className="shopify-section cc-product-recommendations cc-product-card-grid">
      <div className="section">
        <div className="container">
          <div className="section__header mb-8">
            <h2 className="text-2xl font-bold mb-4">You may also like</h2>
          </div>
          <div className="product-grid grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div key={product.id} className="product-card bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <div className="product-card__media relative">
                  <a href={product.link} className="block">
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      className="w-full h-64 object-cover"
                      loading="lazy"
                    />
                  </a>
                </div>
                <div className="product-card__info p-4">
                  <h3 className="product-card__title text-lg font-semibold mb-2">
                    <a href={product.link} className="text-gray-900 hover:text-blue-600">
                      {product.title}
                    </a>
                  </h3>
                  <div className="product-card__price text-xl font-bold text-blue-600 mb-4">
                    {product.price}
                  </div>
                  <div className="product-card__actions">
                    <a
                      href={product.link}
                      className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors w-full text-center"
                    >
                      View Product
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductRecommendations;