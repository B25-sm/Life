'use client';

import { useEffect, useState } from 'react';

const MainProduct = ({ 
  product = {},
  onAddToCart = () => {},
  onShopPayCheckout = () => {},
  className = "",
  showStickyPanel = true,
  showPaymentTerms = true,
  showDescription = true,
  showBreadcrumbs = false
}) => {
  const [quantity, setQuantity] = useState(1);
  const [openAccordions, setOpenAccordions] = useState({});

  // Default product data structure
  const defaultProduct = {
    id: '9675871453472',
    variantId: '49408297599264',
    title: 'Life MXL Internal Replacement Filter #1',
    vendor: 'Life Ionizers',
    price: '69.97',
    compareAtPrice: null,
    description: 'The Life MXL Internal Replacement Filter #1 removes fine sediments, reduces mineral buildup, and eliminates chlorine and bacteria for cleaner, fresher water.',
    accordionSections: [
      {
        id: 'description',
        title: 'Description',
        content: 'The Life MXL Internal Replacement Filter #1 is the first of two internal filters designed to provide superior water filtration for Life MXL-5, MXL-7, MXL-9, MXL-11, MXL-13, and MXL-15 ionizers.',
        isOpen: false
      },
      {
        id: 'specifications',
        title: 'Specifications',
        content: `
          <ul>
            <li><strong>Filter Type:</strong> Internal Replacement Filter #1</li>
            <li><strong>Compatible Models:</strong> MXL-5, MXL-7, MXL-9, MXL-11, MXL-13, MXL-15</li>
            <li><strong>Filtration:</strong> Fine sediments, mineral buildup, chlorine, bacteria</li>
            <li><strong>Material:</strong> High-quality filtration media</li>
            <li><strong>Installation:</strong> Easy internal replacement</li>
          </ul>
        `,
        isOpen: false
      },
      {
        id: 'installation',
        title: 'Installation Guide',
        content: `
          <ol>
            <li>Turn off the water supply to your ionizer</li>
            <li>Remove the front panel to access the internal filters</li>
            <li>Locate the Filter #1 position (usually the first filter)</li>
            <li>Remove the old filter and replace with the new one</li>
            <li>Ensure proper alignment and secure placement</li>
            <li>Replace the front panel and turn water supply back on</li>
            <li>Run water for 2-3 minutes to flush the new filter</li>
          </ol>
        `,
        isOpen: false
      },
      {
        id: 'warranty',
        title: 'Warranty & Support',
        content: `
          <p><strong>Warranty:</strong> 1 year manufacturer warranty</p>
          <p><strong>Support:</strong> Our technical support team is available to help with installation and troubleshooting.</p>
          <p><strong>Replacement Schedule:</strong> Replace every 6-12 months depending on water quality and usage.</p>
        `,
        isOpen: false
      }
    ],
    images: [
      {
        id: '40534578954528',
        src: 'https://lifeionizers.com/cdn/shop/files/MXL_Internal_Replacement_Filter_1.png?v=1741141585&width=1500',
        alt: 'MXL Internal Replacement Filter 1',
        width: 1125,
        height: 1125
      }
    ],
    paymentTerms: {
      installmentAmount: '17.49',
      totalInstallments: 4,
      learnMoreUrl: '#'
    },
    sku: '',
    available: true,
    sectionId: 'template--25503189631264__main'
  };

  // Merge provided product with defaults
  const productData = { ...defaultProduct, ...product };

  useEffect(() => {
    // Load external CSS files
    const cssFiles = [
      '//lifeionizers.com/cdn/shop/t/6/assets/product.css?v=39469541301224235251758104083',
      '//lifeionizers.com/cdn/shop/t/6/assets/product-page.css?v=178784697000508416221758104083',
      '//lifeionizers.com/cdn/shop/t/6/assets/product-message.css?v=64872734686806679821758104083',
      '//lifeionizers.com/cdn/shop/t/6/assets/media-gallery.css?v=40714777479435031101758104083',
      '//lifeionizers.com/cdn/shop/t/6/assets/sticky-atc-panel.css?v=127345280256637206701758104083'
    ];

    const cssLinks = cssFiles.map(href => {
      const link = document.createElement('link');
      link.href = href;
      link.rel = 'stylesheet';
      link.type = 'text/css';
      link.media = 'all';
      document.head.appendChild(link);
      return link;
    });

    // Load external JS files
    const jsFiles = [
      '//lifeionizers.com/cdn/shop/t/6/assets/product-message.js?v=109559992369320503431758104083',
      '//lifeionizers.com/cdn/shop/t/6/assets/product-form.js?v=131379636371976267351758104083',
      '//lifeionizers.com/cdn/shop/t/6/assets/media-gallery.js?v=168794727851445643501758104083',
      '//lifeionizers.com/cdn/shop/t/6/assets/sticky-scroll-direction.js?v=32758325870558658521758104083',
      '//lifeionizers.com/cdn/shop/t/6/assets/pickup-availability.js?v=110729656532710618711758104083',
      '//lifeionizers.com/cdn/shop/t/6/assets/sticky-atc-panel.js?v=181954691680187795721758104083',
      'https://cdn.shopify.com/shopifycloud/shopify-pay/assets/shopify-pay.js',
      '//lifeionizers.com/cdn/shop/t/6/assets/payment-terms.js?v=1741141585'
    ];

    const jsScripts = jsFiles.map(src => {
      const script = document.createElement('script');
      script.src = src;
      script.defer = true;
      document.head.appendChild(script);
      return script;
    });

    // Add custom styles
    const style = document.createElement('style');
    style.textContent = `
      .media-gallery__main .media-xr-button {
        display: none;
      }

      .active .media-xr-button:not([data-shopify-xr-hidden]) {
        display: block;
      }

      /* Reduce margin of product info section */
      .product-info {
        margin-top: 1rem;
      }

      .product-info__sticky {
        padding-top: 0;
      }

      /* Image display and zoom functionality */
      .media {
        position: relative;
        width: 100%;
        height: 100%;
        display: block;
      }

      .media--cover {
        position: relative;
        width: 100%;
        height: 100%;
        display: block;
        overflow: hidden;
        cursor: zoom-in;
        transition: all 0.3s ease;
      }

      .media--zoom:hover {
        transform: scale(1.05);
      }

      .media--zoom:hover .zoom-image {
        opacity: 1;
        transform: scale(1.1);
      }

      .product-image {
        width: 100% !important;
        height: 100% !important;
        object-fit: contain !important;
        display: block !important;
      }

      .zoom-image {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        object-fit: contain;
        opacity: 0;
        transition: all 0.3s ease;
        pointer-events: none;
        z-index: 10;
      }

      .media-viewer__item {
        transition: all 0.3s ease;
        position: relative;
        width: 100%;
        height: 100%;
      }

      .media-viewer__item:hover {
        transform: scale(1.02);
      }

      /* Ensure image container has proper dimensions */
      .media-gallery__viewer {
        min-height: 400px;
      }

      .media-viewer {
        min-height: 400px;
      }

      /* Payment terms styling */
      shopify-payment-terms {
        display: block;
        margin-top: 0.5rem;
        font-size: 0.875rem;
        color: #666;
        padding: 0.5rem;
        background-color: #f8f9fa;
        border-radius: 4px;
        border: 1px solid #e9ecef;
        min-height: 60px;
      }

      /* Shop Pay icon styling in payment terms */
      shopify-payment-terms svg,
      .payment-terms-fallback svg {
        width: 16px;
        height: 16px;
        display: inline-block;
        vertical-align: middle;
        margin: 0 2px;
      }

      /* Ensure proper alignment of text and icons */
      shopify-payment-terms .shopify-payment-terms__text,
      .payment-terms-fallback div {
        display: flex;
        align-items: center;
        gap: 0.25rem;
        flex-wrap: wrap;
      }

      /* Fallback for payment terms if custom element doesn't load */
      .payment-terms-fallback {
        display: none;
        margin-top: 0.5rem;
        font-size: 0.875rem;
        color: #666;
        padding: 0.5rem;
        background-color: #f8f9fa;
        border-radius: 4px;
        border: 1px solid #e9ecef;
      }

      /* Show fallback if custom element doesn't load */
      shopify-payment-terms:not(:defined)  .payment-terms-fallback {
        display: block;
      }

      /* Payment terms styling */
      .payment-terms {
        font-size: 0.875rem;
        color: #666;
        margin-top: 0.5rem;
      }

      .payment-terms a {
        color: #007bff;
        text-decoration: underline;
      }

      /* Button styling to match original */
      .btn {
        padding: 0.75rem 1.5rem;
        border: 1px solid #dc2626;
        border-radius: 999px;
        cursor: pointer;
        font-size: 1rem;
        font-weight: 500;
        text-decoration: none;
        display: inline-block;
        text-align: center;
        transition: all 0.2s;
        background: transparent;
        color: #dc2626;
      }

      .btn--secondary {
        background: #ee6052;
        color: #fff;
        border: none;
      }

      /* Shop Pay button styling */
      .shopify-payment-button {
        margin-top: 1rem;
      }

      .shopify-payment-button__button {
        background: #5433EB !important;
        color: white !important;
        border: none !important;
        border-radius: 999px !important;
        padding: 0.75rem 1.5rem !important;
        font-size: 1rem !important;
        font-weight: 500 !important;
        width: 100% !important;
        cursor: pointer !important;
        transition: all 0.2s !important;
      }

      /* Quantity input styling */
      .qty-input {
        display: inline-flex;
        align-items: center;
        border: 1px solid #dc2626;
        border-radius: 999px;
        overflow: hidden;
        background: #fff;
      }

      .qty-input__btn {
        background: #ee6052;
        border: none;
        padding: 0.5rem;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        min-width: 40px;
        height: 40px;
        color: #fff;
        transition: all 0.2s;
      }

      .qty-input__input {
        border: none;
        text-align: center;
        width: 60px;
        height: 40px;
        padding: 0;
        font-size: 1rem;
        background: #ee6052;
        color: #fff;
        font-weight: 500;
      }

      .qty-input__input:focus {
        outline: none;
        background: #fef2f2;
      }

      .product-info__add-to-cart {
        display: flex;
        gap: 1rem;
        align-items: center;
      }

      .product-info__add-button {
        flex: 1;
      }

      .disclosure__toggle {
        cursor: pointer;
        transition: transform 0.2s;
      }

      .disclosure[open] .disclosure__toggle {
        transform: rotate(180deg);
      }

      /* Accordion sections styling */
      .accordion-section {
        border-bottom: 1px solid #e9ecef;
        margin-bottom: 0.5rem;
      }

      .accordion-section:last-child {
        border-bottom: none;
        margin-bottom: 0;
      }

      .disclosure--row {
        border: 1px solid #e9ecef;
        border-radius: 8px;
        margin-bottom: 0.5rem;
        background: #fff;
        transition: all 0.2s ease;
      }

      .disclosure--row:hover {
        border-color: #dc2626;
        box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      }

      .disclosure--row[open] {
        border-color: #dc2626;
        box-shadow: 0 4px 8px rgba(0,0,0,0.1);
      }

      .disclosure__title {
        color: #333;
        transition: color 0.2s ease;
      }

      .disclosure--row:hover .disclosure__title {
        color: #dc2626;
      }

      .disclosure__content {
        line-height: 1.6;
      }

      .disclosure__content ul,
      .disclosure__content ol {
        margin: 1rem 0;
        padding-left: 1.5rem;
      }

      .disclosure__content li {
        margin: 0.5rem 0;
      }

      .disclosure__content strong {
        color: #dc2626;
        font-weight: 600;
      }

      .sticky-atc-panel {
        z-index: 1000;
        transition: all 0.3s ease;
      }

      .sticky-atc-panel--out {
        transform: translateY(100%);
        opacity: 0;
      }

      .sticky-atc-panel--in {
        transform: translateY(0);
        opacity: 1;
      }

      /* Breadcrumb styling */
      .product-breadcrumbs {
        padding: 1rem 0;
        border-bottom: 1px solid #e9ecef;
      }

      .breadcrumbs-list {
        list-style: none;
        padding: 0;
        margin: 0;
        align-items: center;
      }

      .breadcrumbs-list__link {
        color: #007bff;
        text-decoration: none;
        transition: color 0.2s ease;
      }

      .breadcrumbs-list__link:hover {
        color: #0056b3;
        text-decoration: underline;
      }

      .breadcrumbs-list__link[aria-current="page"] {
        color: #6c757d;
        font-weight: 500;
      }

      .breadcrumbs-list__link[aria-current="page"]:hover {
        color: #6c757d;
        text-decoration: none;
      }
    `;
    document.head.appendChild(style);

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
      if (style.parentNode) {
        style.parentNode.removeChild(style);
      }
    };
  }, []);

  const handleQuantityChange = (change) => {
    setQuantity(prev => Math.max(1, prev + change));
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    const cartData = { 
      quantity, 
      productId: productData.id,
      variantId: productData.variantId
    };
    onAddToCart(cartData);
  };

  const handleShopPayCheckout = () => {
    const checkoutData = {
      productId: productData.id,
      variantId: productData.variantId,
      quantity
    };
    onShopPayCheckout(checkoutData);
  };

  const toggleAccordion = (sectionId) => {
    setOpenAccordions(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  const formatPrice = (price) => {
    return `$${parseFloat(price).toFixed(2)}`;
  };

  return (
    <div 
      id={`shopify-section-${productData.sectionId}`} 
      className={`shopify-section cc-main-product product-main ${className}`}
    >
      {/* Breadcrumb Navigation */}
      {showBreadcrumbs && productData.breadcrumbs && productData.breadcrumbs.length > 0 && (
        <div className="container product-breadcrumbs" style={{ marginBottom: '2rem' }}>
          <nav className="breadcrumbs flex justify-between w-full" aria-label="Breadcrumbs">
            <ol className="breadcrumbs-list flex has-ltr-icon">
              {productData.breadcrumbs.map((crumb, index) => (
                <li key={index} className="flex items-center">
                  <a 
                    className="breadcrumbs-list__link" 
                    href={crumb.url}
                    aria-current={index === productData.breadcrumbs.length - 1 ? "page" : undefined}
                    style={{ 
                      color: '#007bff', 
                      textDecoration: 'none',
                      marginRight: '0.5rem'
                    }}
                  >
                    {crumb.name}
                  </a>
                  {index < productData.breadcrumbs.length - 1 && (
                    <svg 
                      width="24" 
                      height="24" 
                      viewBox="0 0 24 24" 
                      aria-hidden="true" 
                      focusable="false" 
                      role="presentation" 
                      className="icon"
                      style={{ margin: '0 0.5rem' }}
                    >
                      <path 
                        d="m9.693 4.5 7.5 7.5-7.5 7.5" 
                        stroke="currentColor" 
                        strokeWidth="1.5" 
                        fill="none"
                      />
                    </svg>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        </div>
      )}

      <div className="container">
        <div className="product js-product" data-section={productData.sectionId}>
          {/* Product Media Gallery */}
          <div id="product-media" className="product-media product-media--slider">
            <div className="media-gallery" role="region" data-layout="slider" data-zoom-trigger="hover" aria-label="Gallery Viewer">
              <div className="media-gallery__status visually-hidden" role="status"></div>
              <div className="media-gallery__viewer relative">
                <ul className="media-viewer flex" id="gallery-viewer" role="list" tabIndex="0">
                  {productData.images && productData.images.length > 0 ? productData.images.map((image, index) => (
                    <li 
                      key={image.id || index}
                      className="media-viewer__item is-current-variant media-viewer__item--single" 
                      data-media-id={image.id} 
                      data-media-type="image"
                    >
                      <div className="media relative" style={{paddingTop: '100%'}}>
                        <a 
                          href={image.src} 
                          className="media--cover media--zoom media--zoom-not-loaded inline-flex overflow-hidden absolute top-0 left-0 w-full h-full js-zoom-link" 
                          target="_blank"
                          style={{ display: 'block' }}
                        >
                          <img 
                            src={image.src} 
                            className="product-image img-fit img-fit--contain w-full" 
                            loading="eager" 
                            width={image.width || 1125} 
                            height={image.height || 1125} 
                            alt={image.alt}
                            style={{ 
                              width: '100%', 
                              height: '100%', 
                              objectFit: 'contain',
                              display: 'block'
                            }}
                            onError={(e) => {
                              console.error('Image failed to load:', image.src);
                              e.target.style.display = 'none';
                            }}
                            onLoad={() => {
                              console.log('Image loaded successfully:', image.src);
                            }}
                          />
                          <img 
                            className="zoom-image zoom-image--contain top-0 absolute left-0 right-0 pointer-events-none js-zoom-image no-js-hidden" 
                            alt={image.alt} 
                            src="data:image/svgxml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%201500%201500'%3E%3C/svg%3E" 
                            data-src={image.src}
                            loading="lazy" 
                            width="1500" 
                            height="1500" 
                            style={{
                              position: 'absolute',
                              top: 0,
                              left: 0,
                              width: '100%',
                              height: '100%',
                              objectFit: 'contain',
                              opacity: 0,
                              transition: 'all 0.3s ease',
                              pointerEvents: 'none',
                              zIndex: 10
                            }}
                          />
                        </a>
                      </div>
                    </li>
                  )) : (
                    <li className="media-viewer__item is-current-variant media-viewer__item--single" data-media-type="image">
                      <div className="media relative" style={{paddingTop: '100%'}}>
                        <div className="media--cover inline-flex overflow-hidden absolute top-0 left-0 w-full h-full" style={{ 
                          background: '#f4f4f4', 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center',
                          color: '#666',
                          fontSize: '1.2rem'
                        }}>
                          No Image Available
                        </div>
                      </div>
                    </li>
                  )}
                </ul>
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div className="product-info product-info--sticky">
            <div className="product-info__sticky">
              <a className="product-options--anchor" id="product-info" rel="nofollow"></a>
              
              {/* Vendor and SKU */}
              <div className="product-info__block product-info__block--sm product-vendor-sku text-sm">
                <span className="product-vendor">
                  <a href={`/collections/vendors?q=${encodeURIComponent(productData.vendor)}`} title="">
                    {productData.vendor}
                  </a>
                </span>
                {productData.sku && (
                  <span className="product-sku">
                    &nbsp;|&nbsp;<span>SKU:</span>
                    <span className="product-sku__value">{productData.sku}</span>
                  </span>
                )}
              </div>

              {/* Product Title */}
              <div className="product-info__block product-info__block--sm product-info__title" style={{margin:0}}>
                <h6 className="product-title" style={{fontSize:'24px',margin:0}}>
                  {productData.title}
                </h6>
              </div>

              {/* Product Price */}
              <div className="product-info__block product-info__block--sm product-price" style={{margin:0}}>
                <div className="product-info__price">
                  <div className="price">
                    <div className="price__default" style={{margin:0}}>
                      <strong className="price__current" style={{fontSize:'30px'}}>
                        {formatPrice(productData.price)}
                      </strong>
                      {productData.compareAtPrice && (
                        <s className="price__was">{formatPrice(productData.compareAtPrice)}</s>
                      )}
                    </div>
                    <div className="unit-price relative" hidden>
                      <span className="visually-hidden">Unit price</span>
                      <span className="unit-price__price"></span>
                      <span className="unit-price__separator">/ </span>
                      <span className="unit-price__unit"></span>
                    </div>
                    {!productData.available && (
                      <div className="price__no-variant">
                        <strong className="price__current">Unavailable</strong>
                      </div>
                    )}
                  </div>
                </div>
                
                {/* Payment Terms */}
                {showPaymentTerms && productData.paymentTerms && (
                  <form method="post" action="/cart/add" id={`instalments-form-${productData.sectionId}`} acceptCharset="UTF-8" className="js-instalments-form text-sm mt-2" encType="multipart/form-data">
                    <input type="hidden" name="form_type" value="product"/>
                    <input type="hidden" name="utf8" value="✓"/>
                    <input type="hidden" name="id" value={productData.variantId} />
                    <div>
                      <div style={{ marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.25rem',flexWrap:'wrap' }}>
                        Pay in {productData.paymentTerms.totalInstallments} interest-free installments of <strong>${productData.paymentTerms.installmentAmount}</strong> with{' '}
                        <svg 
                          xmlns="http://www.w3.org/2000/svg" 
                          viewBox="0 0 99 25" 
                          aria-label="Shop Pay" 
                          role="img" 
                          style={{ 
                            display: 'inline-block', 
                            verticalAlign: 'middle',
                            height: '14px',
                            width: '59px'
                          }}
                        >
                          <path fill="#5a31f4" d="M70.842 7.915h2.25c1.561 0 2.328.642 2.328 1.715 0 1.074-.739 1.715-2.259 1.715h-2.32v-3.43ZM80.525 16.142c-.879 0-1.227-.474-1.227-.948 0-.642.725-.935 2.147-1.102l1.115-.125c-.07 1.227-.892 2.175-2.035 2.175Z"></path>
                          <path fill="#5a31f4" fillRule="evenodd" d="M65.645.5a3.64 3.64 0 0 0-3.64 3.64V20.7a3.64 3.64 0 0 0 3.64 3.64h29.668a3.64 3.64 0 0 0 3.64-3.64V4.14A3.64 3.64 0 0 0 95.314.5H65.645Zm5.197 16.674v-4.197h2.64c2.412 0 3.695-1.353 3.695-3.402 0-2.05-1.283-3.277-3.695-3.277h-4.341v10.876h1.7Zm9.334.223c1.297 0 2.147-.572 2.538-1.548.112 1.088.767 1.645 2.189 1.269l.014-1.157c-.572.055-.683-.154-.683-.753v-2.845c0-1.673-1.102-2.663-3.138-2.663-2.008 0-3.165 1.004-3.165 2.705h1.562c0-.809.572-1.297 1.576-1.297 1.06 0 1.547.46 1.534 1.255v.363l-1.8.195c-2.021.223-3.137.99-3.137 2.329 0 1.101.781 2.147 2.51 2.147Zm9.906.32c-.711 1.73-1.855 2.245-3.64 2.245h-.766V18.54h.822c.977 0 1.45-.307 1.966-1.185L85.3 9.923h1.757l2.259 5.424 2.008-5.424h1.715l-2.956 7.795Z" clipRule="evenodd"></path>
                          <path fill="#5a31f4" d="M6.992 11.055c-2.359-.509-3.41-.708-3.41-1.612 0-.85.711-1.274 2.134-1.274 1.25 0 2.165.544 2.839 1.61.05.081.155.11.241.066l2.655-1.335a.186.186 0 0 0 .076-.259c-1.102-1.9-3.137-2.94-5.818-2.94C2.188 5.311 0 7.037 0 9.781c0 2.915 2.664 3.651 5.027 4.16 2.362.51 3.417.709 3.417 1.613s-.769 1.33-2.303 1.33c-1.416 0-2.467-.644-3.102-1.896a.186.186 0 0 0-.251-.082L.14 16.21a.188.188 0 0 0-.083.253c1.051 2.102 3.207 3.285 6.087 3.285 3.668 0 5.885-1.698 5.885-4.527 0-2.83-2.677-3.651-5.037-4.16v-.007ZM21.218 5.311c-1.505 0-2.835.531-3.791 1.477-.06.057-.159.015-.159-.067V.687A.185.185 0 0 0 17.081.5h-3.322a.185.185 0 0 0-.187.187v18.73c0 .104.083.186.187.186h3.322a.185.185 0 0 0 .187-.186V11.2c0-1.587 1.223-2.804 2.87-2.804 1.649 0 2.843 1.191 2.843 2.804v8.216c0 .104.082.186.187.186h3.322a.185.185 0 0 0 .187-.186V11.2c0-3.452-2.274-5.89-5.459-5.89ZM33.415 4.774c-1.803 0-3.493.55-4.706 1.343a.186.186 0 0 0-.06.25l1.464 2.488c.054.089.168.12.257.066a5.853 5.853 0 0 1 3.052-.834c2.899 0 5.03 2.036 5.03 4.726 0 2.292-1.706 3.99-3.868 3.99-1.762 0-2.985-1.022-2.985-2.463 0-.825.352-1.502 1.27-1.98a.183.183 0 0 0 .073-.258l-1.381-2.327a.187.187 0 0 0-.226-.079c-1.85.683-3.15 2.327-3.15 4.533 0 3.338 2.67 5.83 6.396 5.83 4.35 0 7.478-3 7.478-7.303 0-4.612-3.64-7.982-8.644-7.982ZM51.776 5.283c-1.68 0-3.182.62-4.277 1.707a.093.093 0 0 1-.16-.066v-1.31a.185.185 0 0 0-.187-.186h-3.235a.185.185 0 0 0-.188.187v18.702c0 .104.083.186.188.186h3.32a.185.185 0 0 0 .188-.186v-6.133c0-.082.099-.123.16-.07 1.091 1.012 2.536 1.603 4.19 1.603 3.897 0 6.936-3.139 6.936-7.217 0-4.078-3.042-7.217-6.935-7.217Zm-.63 11.266c-2.215 0-3.895-1.754-3.895-4.074S48.928 8.4 51.147 8.4c2.22 0 3.893 1.726 3.893 4.075 0 2.348-1.651 4.074-3.896 4.074h.003Z"></path>
                        </svg>
                        <a href={productData.paymentTerms.learnMoreUrl} style={{ color: '#007bff', textDecoration: 'underline' }}>Learn more</a>
                      </div>
                    </div>
                    <input type="hidden" name="product-id" value={productData.id}/>
                    <input type="hidden" name="section-id" value={productData.sectionId}/>
                  </form>
                )}
              </div>

              <hr className="mt-4 mb-4" />

              {/* Product Description */}
              <div className="product-info__block rte" style={{margin:0}}>
                <div className="metafield-rich_text_field" style={{margin:0}}>
                  <p style={{margin:0}}>{productData.description}</p>
                </div>
              </div>

              <hr className="mt-4 mb-4" />

              {/* Add to Cart Form */}
              <div className="product-info__block">
                <form onSubmit={handleAddToCart} className="js-product-form js-product-form-main">
                  <input type="hidden" name="form_type" value="product" />
                  <input type="hidden" name="utf8" value="✓" />
                  <input type="hidden" name="id" value={productData.variantId} />
                  
                  <div className="product-info__add-to-cart flex qty-input--secondary-btn">
                    <div className="qty-input inline-block">
                      <label className="label visually-hidden" htmlFor={`quantity-${productData.sectionId}`}>Qty</label>
                      <div className="qty-input qty-input--combined inline-flex items-center w-full">
                        <button 
                          type="button" 
                          className="qty-input__btn btn btn--minus no-js-hidden" 
                          name="minus"
                          onClick={() => handleQuantityChange(-1)}
                        >
                          <span className="visually-hidden">-</span>
                        </button>
                        <input 
                          type="number" 
                          className="qty-input__input input" 
                          id={`quantity-${productData.sectionId}`} 
                          name="quantity" 
                          min="1" 
                          value={quantity}
                          onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                        />
                        <button 
                          type="button" 
                          className="qty-input__btn btn btn--plus no-js-hidden" 
                          name="plus"
                          onClick={() => handleQuantityChange(1)}
                        >
                          <span className="visually-hidden"></span>
                        </button>
                      </div>
                    </div>
                    <div className="product-info__add-button">
                      <button 
                        type="submit" 
                        data-add-to-cart-text="Add to cart" 
                        className="btn btn--secondary w-full" 
                        name="add"
                        disabled={!productData.available}
                      >
                        {productData.available ? 'Add to cart' : 'Unavailable'}
                      </button>
                    </div>
                  </div>
                  
                  {/* Buy with Shop Pay Button */}
                  <div className="product-info__dynamic-checkout-button mt-4">
                    <div data-shopify="payment-button" className="shopify-payment-button">
                      <button 
                        className="shopify-payment-button__button" 
                        type="button"
                        onClick={handleShopPayCheckout}
                        disabled={!productData.available}
                        style={{
                          background: '#5433EB',
                          color: 'white',
                          border: 'none',
                          borderRadius: '999px',
                          padding: '0.75rem 1.5rem',
                          fontSize: '1rem',
                          fontWeight: '500',
                          width: '100%',
                          cursor: productData.available ? 'pointer' : 'not-allowed',
                          transition: 'all 0.2s',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '8px',
                          opacity: productData.available ? 1 : 0.6
                        }}
                      >
                        <span>Buy with</span>
                        <svg xmlns="http://www.w3.org/2000/svg" width="51" height="20" aria-labelledby="shop-logo" viewBox="0 -2 206 81" style={{ height: '20px', width: '51px' }}>
                          <title id="shop-logo">Shop</title>
                          <path id="shop-logo" fill="#fff" d="M29.514 35.18c-7.934-1.697-11.469-2.36-11.469-5.374 0-2.834 2.392-4.246 7.176-4.246 4.207 0 7.283 1.813 9.546 5.363.171.274.524.369.812.222l8.927-4.447a.616.616 0 0 0 .256-.864c-3.705-6.332-10.55-9.798-19.562-9.798-11.843 0-19.2 5.752-19.2 14.898 0 9.714 8.96 12.169 16.904 13.865 7.944 1.697 11.49 2.36 11.49 5.373 0 3.014-2.584 4.436-7.742 4.436-4.763 0-8.297-2.15-10.433-6.321a.63.63 0 0 0-.843-.274L6.47 52.364a.623.623 0 0 0-.278.843c3.535 7.006 10.785 10.947 20.47 10.947 12.334 0 19.787-5.658 19.787-15.088s-9.001-12.169-16.935-13.865v-.021ZM77.353 16.036c-5.062 0-9.536 1.77-12.75 4.92-.203.19-.534.053-.534-.221V.622a.62.62 0 0 0-.63-.622h-11.17a.62.62 0 0 0-.63.622v62.426a.62.62 0 0 0 .63.621h11.17a.62.62 0 0 0 .63-.621V35.664c0-5.289 4.11-9.345 9.653-9.345 5.542 0 9.557 3.972 9.557 9.345v27.384a.62.62 0 0 0 .63.621h11.17a.62.62 0 0 0 .63-.621V35.664c0-11.505-7.646-19.618-18.356-19.618v-.01ZM118.389 14.255c-6.065 0-11.767 1.823-15.847 4.467a.618.618 0 0 0-.202.833l4.922 8.292c.182.295.566.4.865.22a19.82 19.82 0 0 1 10.262-2.78c9.749 0 16.914 6.785 16.914 15.75 0 7.64-5.734 13.297-13.006 13.297-5.926 0-10.037-3.403-10.037-8.207 0-2.75 1.185-5.005 4.271-6.596a.607.607 0 0 0 .246-.864l-4.645-7.754a.632.632 0 0 0-.759-.264c-6.225 2.276-10.593 7.755-10.593 15.109 0 11.126 8.981 19.428 21.507 19.428 14.629 0 25.147-9.998 25.147-24.338 0-15.372-12.237-26.603-29.066-26.603l.021.01ZM180.098 15.951c-5.649 0-10.689 2.055-14.373 5.68a.313.313 0 0 1-.534-.222v-4.362a.62.62 0 0 0-.63-.621H153.68a.62.62 0 0 0-.63.621v62.331a.62.62 0 0 0 .63.622h11.169a.62.62 0 0 0 .631-.622v-20.44c0-.274.331-.41.533-.231 3.674 3.371 8.532 5.342 14.096 5.342 13.102 0 23.321-10.463 23.321-24.054 0-13.592-10.23-24.054-23.321-24.054l-.011.01Zm-2.103 37.54c-7.454 0-13.103-5.847-13.103-13.58 0-7.734 5.638-13.582 13.103-13.582 7.464 0 13.091 5.753 13.091 13.581 0 7.829-5.553 13.581-13.102 13.581h.011Z"></path>
                        </svg>
                      </button>
                    </div>
                  </div>
                  
                  <input type="hidden" name="product-id" value={productData.id} />
                  <input type="hidden" name="section-id" value={productData.sectionId} />
                </form>
              </div>

              {/* Accordion Sections */}
              {showDescription && productData.accordionSections && productData.accordionSections.length > 0 && (
                <div className="product-info__block">
                  {productData.accordionSections.map((section, index) => (
                    <div key={section.id || index} className="accordion-section" style={{ marginBottom: '1rem' }}>
                      <details 
                        className="disclosure--row" 
                        style={{padding:'10px'}} 
                        open={openAccordions[section.id] || section.isOpen || false}
                      >
                        <summary onClick={() => toggleAccordion(section.id)}>
                          <div className="flex justify-between items-center">
                            <h2 style={{fontSize:'20px'}} className="disclosure__title product-info__disclosure font-body font-bold text-body flex flex-auto items-center mb-0">
                              {section.title}
                            </h2>
                            <span className="disclosure__toggle">
                              <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false" role="presentation" className="icon">
                                <path d="M20 8.5 12.5 16 5 8.5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                              </svg>
                            </span>
                          </div>
                        </summary>
                        <div className="disclosure__panel has-motion">
                          <div 
                            className="disclosure__content rte" 
                            style={{fontSize:'18px',marginTop:'15px'}}
                            dangerouslySetInnerHTML={{ __html: section.content }}
                          />
                        </div>
                      </details>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Add to Cart Panel */}
      {showStickyPanel && (
        <div className="sticky-atc-panel sticky-atc-panel--out fixed bottom-0 end invisible">
          <div className="card card--row card--related card--sticky-atc relative flex items-center">
            <div className="card__media">
              <img 
                src={productData.images && productData.images[0] ? productData.images[0].src : '/placeholder-image.png'} 
                loading="lazy" 
                width="112" 
                height="112" 
                alt={productData.images && productData.images[0] ? productData.images[0].alt : productData.title}
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>
            <div className="card__info">
              <p className="sticky-atc-panel__heading h6 regular-text text-current">{productData.title}</p>
              <div className="price">
                <div className="price__default">
                  <strong className="price__current">{formatPrice(productData.price)}</strong>
                  {productData.compareAtPrice && (
                    <s className="price__was">{formatPrice(productData.compareAtPrice)}</s>
                  )}
                </div>
              </div>
            </div>
            <div className="card__buttons">
              <a href="#product-info" rel="nofollow" className="btn btn--secondary btn--sm">View details</a>
            </div>
          </div>
        </div>
      )}

      {/* JSON-LD Schema */}
      <script 
        type="application/ldjson"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "http://schema.org/",
            "@id": `/products/${productData.id}#product`,
            "@type": "Product",
            "brand": {
              "@type": "Brand",
              "name": productData.vendor
            },
            "category": "In-Line Water Filters",
            "description": productData.description,
            "image": productData.images && productData.images[0] ? productData.images[0].src : '',
            "name": productData.title,
            "offers": {
              "@id": `/products/${productData.id}?variant=${productData.variantId}#offer`,
              "@type": "Offer",
              "availability": productData.available ? "http://schema.org/InStock" : "http://schema.org/OutOfStock",
              "price": productData.price,
              "priceCurrency": "USD",
              "url": `https://lifeionizers.com/products/${productData.id}?variant=${productData.variantId}`
            },
            "url": `https://lifeionizers.com/products/${productData.id}`
          })
        }}
      />
    </div>
  );
};

export default MainProduct;
