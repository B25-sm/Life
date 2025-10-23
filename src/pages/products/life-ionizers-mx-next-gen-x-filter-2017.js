'use client';

import CollectionList from '@/components/ProductComponents/CollectionList';
import MainProduct from '@/components/ProductComponents/MainProduct';
import MediaWithText from '@/components/ProductComponents/MediaWithText';
import MultiColumn from '@/components/ProductComponents/MultiColumn';
import ProductFeatures from '@/components/ProductComponents/ProductFeatures';
/*import ProductRecommendations from '@/components/ProductComponents/ProductRecommendations';*/
import WhyChooseFilters from '@/components/ProductComponents/WhyChooseFilters';
import { useEffect } from 'react';

const lifeIonizersMxNextGenXFilter2017 = () => {

    const Product = {
        // Basic product information
        id: '9675870470432',
        variantId: '49408293699872',
        title: 'Life Ionizers MX & Next Gen X Filter #1 (2017 MX & Next Gen X)',
        vendor: 'Life Ionizers',
        price: '69.97',
        compareAtPrice: null,
        sku: '', // Hidden in the HTML
        available: true,
        sectionId: 'template--25503189631264__main',
      
        // Product description
        description: 'The Life Ionizers MX & Next Gen X Filter #1 removes fine sediments and enhances water purity. Designed for MX-5, MX-7, MX-9, MX-11, and MX-13 ionizers.',
      
        // Breadcrumbs from JSON-LD and HTML
        breadcrumbs: [
          {
            position: 1,
            name: 'Home',
            url: 'https://lifeionizers.com/'
          },
          {
            position: 2,
            name: 'Life Ionizers MX & Next Gen X Filter #1 (2017 MX & Next Gen X)',
            url: 'https://lifeionizers.com/products/life-ionizers-mx-next-gen-x-filter-2017',
            current: true
          }
        ],
      
        // Product images
        images: [
          {
            src: '//lifeionizers.com/cdn/shop/files/2017_MX_Next_Gen_X_Filter_1.png?v=1741140811&width=1214',
            srcset: '//lifeionizers.com/cdn/shop/files/2017_MX_Next_Gen_X_Filter_1.png?v=1741140811&width=800 640w, //lifeionizers.com/cdn/shop/files/2017_MX_Next_Gen_X_Filter_1.png?v=1741140811&width=1125 900w',
            sizes: '(min-width: 1388px) 800px, (min-width: 1280px) calc(50vw), (min-width: 1024px) calc(50vw), (min-width: 769px) calc(50vw - 64px), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)',
            alt: 'MX & Next Gen X Filter #1',
            width: 1125,
            height: 1125,
            zoomSrc: '//lifeionizers.com/cdn/shop/files/2017_MX_Next_Gen_X_Filter_1.png?v=1741140811&width=1500',
            zoomWidth: 1500,
            zoomHeight: 1500
          }
        ],
      
        // Payment terms from Shopify payment terms element
        paymentTerms: {
          variantId: '49408293699872',
          pricePerTerm: '$17.49',
          fullPrice: '$69.97',
          eligible: true,
          available: true,
          numberOfPaymentTerms: 4
        },
      
        // Accordion sections from the description
        accordionSections: [
          {
            id: 'description',
            title: 'Description',
            content: `
              <p>
                The <strong>Life Ionizers MX & Next Gen X Filter #1</strong>
                is the first of two internal filters designed to improve water quality by removing fine particles and impurities. This essential filter features a <strong>thin sediment layer</strong>
                that effectively blocks dust, dirt, and other fine sediments, preventing them from affecting your water's clarity and taste.
              </p>
              <p>The first of two internal filters, the Life MX filter #1 contains a thin sediment layer to block fine sediments contained in your water.</p>
              <p>
                Compatible with <strong>Life MX-5, MX-7, MX-9, MX-11, and MX-13 ionizers</strong>
                , this filter plays a crucial role in maintaining clean, safe, and refreshing drinking water. By trapping unwanted particles before they enter your ionizer, it enhances the efficiency and longevity of your system.
              </p>
              <p>
                <strong>Key Benefits:</strong>
              </p>
              <ul>
                <li>
                  <strong>Sediment Removal:</strong>
                  Filters out fine sediments, ensuring cleaner water.
                </li>
                <li>
                  <strong>Enhanced Water Clarity:</strong>
                  Reduces particles that can affect water taste and appearance.
                </li>
                <li>
                  <strong>Optimized for Life Ionizers:</strong>
                  Designed to work seamlessly with multiple MX series models.
                </li>
                <li>
                  <strong>Protects Your Ionizer System:</strong>
                  Helps prevent clogging and buildup, extending the life of your device.
                </li>
              </ul>
              <p>
                Ensure the highest water quality with the <strong>Life Ionizers MX & Next Gen X Filter #1</strong>
                , the first step in your ionization filtration process. Regular replacement is recommended for optimal performance.
              </p>
            `,
            isOpen: false
          },
        ],
      
        // SEO data from JSON-LD
        seoData: {
          '@context': 'http://schema.org/',
          '@id': '/products/life-ionizers-mx-next-gen-x-filter-2017#product',
          '@type': 'Product',
          brand: {
            '@type': 'Brand',
            name: 'Life Ionizers'
          },
          category: 'Water Filters',
          description: "The Life Ionizers MX & Next Gen X Filter #1 is the first of two internal filters designed to improve water quality by removing fine particles and impurities. This essential filter features a thin sediment layer that effectively blocks dust, dirt, and other fine sediments, preventing them from affecting your water's clarity and taste.",
          image: 'https://lifeionizers.com/cdn/shop/files/2017_MX_Next_Gen_X_Filter_1.png?v=1741140811&width=1920',
          name: 'Life Ionizers MX & Next Gen X Filter #1 (2017 MX & Next Gen X)',
          offers: {
            '@id': '/products/life-ionizers-mx-next-gen-x-filter-2017?variant=49408293699872#offer',
            '@type': 'Offer',
            availability: 'http://schema.org/InStock',
            price: '69.97',
            priceCurrency: 'USD',
            url: 'https://lifeionizers.com/products/life-ionizers-mx-next-gen-x-filter-2017?variant=49408293699872'
          },
          url: 'https://lifeionizers.com/products/life-ionizers-mx-next-gen-x-filter-2017'
        },
      
        // Product specifications
        specifications: {
          type: 'Internal Water Filter',
          series: 'MX & Next Gen X (2017)',
          filterNumber: '#1',
          primaryFunction: 'Sediment Removal',
          technology: 'Thin Sediment Layer',
          compatibleModels: ['MX-5', 'MX-7', 'MX-9', 'MX-11', 'MX-13'],
          replacementInterval: '6 months or 1,500 gallons',
          installationOrder: 'First (pre-filter)',
          dimensions: 'Standard MX series filter size',
          material: 'High-quality filtration media'
        },
      
        // Key features
        keyFeatures: [
          'Thin sediment layer for fine particle removal',
          'Compatible with multiple MX series models',
          'Enhances water clarity and taste',
          'Protects ionizer system from clogging',
          'Easy installation and replacement',
          'Designed for 2017 MX & Next Gen X series'
        ],
      
        // Product benefits
        benefits: [
          {
            title: 'Sediment Removal',
            description: 'Filters out fine sediments, ensuring cleaner water'
          },
          {
            title: 'Enhanced Water Clarity',
            description: 'Reduces particles that can affect water taste and appearance'
          },
          {
            title: 'Optimized for Life Ionizers',
            description: 'Designed to work seamlessly with multiple MX series models'
          },
          {
            title: 'Protects Your Ionizer System',
            description: 'Helps prevent clogging and buildup, extending the life of your device'
          }
        ]
      };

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
        <>
            <MainProduct
                product={Product}
            />
            <MediaWithText />
            <MultiColumn />
            <ProductFeatures />
            <WhyChooseFilters />
            <CollectionList />
            {/*<ProductRecommendations />*/}
        </>
    );
}

export default lifeIonizersMxNextGenXFilter2017