'use client';

import CollectionList from '@/components/ProductComponents/CollectionList';
import MainProduct from '@/components/ProductComponents/MainProduct';
import MediaWithText from '@/components/ProductComponents/MediaWithText';
import MultiColumn from '@/components/ProductComponents/MultiColumn';
import ProductFeatures from '@/components/ProductComponents/ProductFeatures';
/*import ProductRecommendations from '@/components/ProductComponents/ProductRecommendations';*/
import WhyChooseFilters from '@/components/ProductComponents/WhyChooseFilters';
import { useEffect } from 'react';

const life_7700_9000_9100_9200_filter = () => {

    const Product = {
        // Basic product information
        id: '9675853529376',
        variantId: '49408247365920',
        title: 'Life 7700/9000/9100/9200 Filter #1',
        vendor: 'Life Ionizers',
        price: '69.97',
        compareAtPrice: null,
        sku: '', // Hidden in the HTML
        available: true,
        sectionId: 'template--25503189631264__main',
      
        // Product description
        description: 'Enhance your Life 7700/9000/9100/9200 ionizer with Filter #1, designed to block fine sediments, reduce hard water deposits, and remove chlorine and bacteria. Featuring CleanTech™ Filtration, this advanced filter ensures cleaner, healthier, and better-tasting water for your home.',
      
        // Breadcrumbs from JSON-LD and HTML
        breadcrumbs: [
          {
            position: 1,
            name: 'Home',
            url: 'https://lifeionizers.com/'
          },
          {
            position: 2,
            name: 'Life 7700/9000/9100/9200 Filter #1',
            url: 'https://lifeionizers.com/products/life-7700-9000-9100-9200-filter',
            current: true
          }
        ],
      
        // Product images
        images: [
          {
            src: '//lifeionizers.com/cdn/shop/files/Life_7700_9000_9100_9200_Filter_1.png?v=1741206506&width=1214',
            srcset: '//lifeionizers.com/cdn/shop/files/Life_7700_9000_9100_9200_Filter_1.png?v=1741206506&width=800 640w, //lifeionizers.com/cdn/shop/files/Life_7700_9000_9100_9200_Filter_1.png?v=1741206506&width=1125 900w',
            sizes: '(min-width: 1388px) 800px, (min-width: 1280px) calc(50vw), (min-width: 1024px) calc(50vw), (min-width: 769px) calc(50vw - 64px), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)',
            alt: 'Life 7700_9000_9100_9200 Filter #1',
            width: 1125,
            height: 1125,
            zoomSrc: '//lifeionizers.com/cdn/shop/files/Life_7700_9000_9100_9200_Filter_1.png?v=1741206506&width=1500',
            zoomWidth: 1500,
            zoomHeight: 1500
          }
        ],
      
        // Payment terms from Shopify payment terms element
        paymentTerms: {
          variantId: '49408247365920',
          pricePerTerm: '$17.49',
          fullPrice: '$69.97',
          eligible: true,
          available: true,
          numberOfPaymentTerms: 4
        },
      
        // Inventory information
        inventory: {
          quantity: 941,
          available: true,
          policy: 'deny',
          thresholdLow: 20,
          thresholdVeryLow: 8
        },
      
        // Accordion sections from the description
        accordionSections: [
          {
            id: 'description',
            title: 'Description',
            content: `
              <p>
                Upgrade your <strong>Life Ionizer</strong> with <strong>Filter #1</strong>, the first of two essential internal filters that ensure your water is pure and free from harmful contaminants. This high-performance filter is designed to provide superior filtration, removing fine particles, chlorine, and bacteria to give you fresh, great-tasting water.
              </p>
              <p>The first of two internal filters, the Life 7700/9000/9100/9200 filter #1 contains a thin sediment layer to block fine sediments contained in your water. Our proprietary CleanTech™ Filtration helps to reduce hard water deposits and mineral buildup in even the most hard, stubborn water sources. On top of this, a layer of activated carbon ensures that your water is chlorine and bacteria free</p>
              <p>
                <strong>Thin Sediment Layer:</strong>
                Blocks fine particles, preventing sediment buildup and keeping your ionizer functioning efficiently.
              </p>
              <p>
                🔹 <strong>CleanTech™ Filtration:</strong>
                Reduces hard water deposits and minimizes mineral accumulation, even in areas with stubborn hard water.
              </p>
              <p>
                🔹 <strong>Activated Carbon Layer:</strong>
                Eliminates chlorine, bacteria, and other impurities, ensuring your drinking water is safe and refreshing.
              </p>
              <p>
                🔹 <strong>Optimized for Life Ionizers:</strong>
                Specifically designed for <strong>Life 7700, 9000, 9100, and 9200 models</strong>, providing a seamless fit and hassle-free replacement.
              </p>
              <p>
                With <strong>Life 7700/9000/9100/9200 Filter #1</strong>, you can enjoy water that is cleaner, purer, and better for your health. Regular filter changes keep your ionizer in top condition, ensuring optimal performance and water quality.
              </p>
              <p>
                <strong>Upgrade your filtration system today and experience the difference in taste and purity!</strong>
              </p>
            `,
            isOpen: false
          }
         
        ],
      
        // SEO data from JSON-LD
        seoData: {
          '@context': 'http://schema.org/',
          '@id': '/products/life-7700-9000-9100-9200-filter#product',
          '@type': 'Product',
          brand: {
            '@type': 'Brand',
            name: 'Life Ionizers'
          },
          category: 'In-Line Water Filters',
          description: 'Upgrade your Life Ionizer with Filter #1, the first of two essential internal filters that ensure your water is pure and free from harmful contaminants. This high-performance filter is designed to provide superior filtration, removing fine particles, chlorine, and bacteria to give you fresh, great-tasting water.',
          image: 'https://lifeionizers.com/cdn/shop/files/Life_7700_9000_9100_9200_Filter_1.png?v=1741206506&width=1920',
          name: 'Life 7700/9000/9100/9200 Filter #1',
          offers: {
            '@id': '/products/life-7700-9000-9100-9200-filter?variant=49408247365920#offer',
            '@type': 'Offer',
            availability: 'http://schema.org/InStock',
            price: '69.97',
            priceCurrency: 'USD',
            url: 'https://lifeionizers.com/products/life-7700-9000-9100-9200-filter?variant=49408247365920'
          },
          url: 'https://lifeionizers.com/products/life-7700-9000-9100-9200-filter'
        },
      
        // Product specifications
        specifications: {
          type: 'Water Filter',
          series: '7700/9000/9100/9200 Series',
          primaryFunction: 'Sediment & Hard Water Protection',
          technology: 'CleanTech™ Filtration  Activated Carbon',
          compatibleModels: ['7700', '9000', '9100', '9200'],
          installationOrder: 'First (pre-filter)',
          filtrationLayers: ['Thin Sediment Layer', 'CleanTech™ Filtration', 'Activated Carbon Layer'],
          material: 'Multi-layer filtration media'
        },
      
        // Key features
        keyFeatures: [
          'Thin sediment layer for fine particle removal',
          'CleanTech™ Filtration technology for hard water treatment',
          'Activated carbon layer for chlorine and bacteria removal',
          'Compatible with Life 7700, 9000, 9100, and 9200 models',
          'First of two essential internal filters',
          'Easy installation and replacement',
          'Superior filtration performance',
          'Maintains ionizer efficiency'
        ],
      
        // Product benefits
        benefits: [
          {
            title: 'Thin Sediment Layer',
            description: 'Blocks fine particles, preventing sediment buildup and keeping your ionizer functioning efficiently'
          },
          {
            title: 'CleanTech™ Filtration',
            description: 'Reduces hard water deposits and minimizes mineral accumulation, even in areas with stubborn hard water'
          },
          {
            title: 'Activated Carbon Layer',
            description: 'Eliminates chlorine, bacteria, and other impurities, ensuring your drinking water is safe and refreshing'
          },
          {
            title: 'Optimized for Life Ionizers',
            description: 'Specifically designed for Life 7700, 9000, 9100, and 9200 models, providing a seamless fit and hassle-free replacement'
          },
          {
            title: 'Superior Water Quality',
            description: 'Ensures cleaner, purer, and better-tasting water for your health and well-being'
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

export default life_7700_9000_9100_9200_filter;