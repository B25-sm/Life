'use client';

import CollectionList from '@/components/ProductComponents/CollectionList';
import MainProduct from '@/components/ProductComponents/MainProduct';
import MediaWithText from '@/components/ProductComponents/MediaWithText';
import MultiColumn from '@/components/ProductComponents/MultiColumn';
import ProductFeatures from '@/components/ProductComponents/ProductFeatures';
/*import ProductRecommendations from '@/components/ProductComponents/ProductRecommendations';*/
import WhyChooseFilters from '@/components/ProductComponents/WhyChooseFilters';
import { useEffect } from 'react';

const life_7700_9200_filter = () => {

   
const Product = {
    // Basic product information
    id: '9675854315808',
    variantId: '49408248643872',
    title: 'Life 7700/9000/9100/9200 Filter #2',
    vendor: 'Life Ionizers',
    price: '69.97',
    compareAtPrice: null,
    sku: '', // Hidden in the HTML
    available: true,
    sectionId: 'template--25503189631264__main',
  
    // Product description
    description: 'Upgrade your Life 7700/9000/9100/9200 ionizer with Filter #2, designed to remove fine sediments, chlorine, chloramines, bacteria, VOCs, and heavy metals for cleaner, healthier water.',
  
    // Breadcrumbs from JSON-LD and HTML
    breadcrumbs: [
      {
        position: 1,
        name: 'Home',
        url: 'https://lifeionizers.com/'
      },
      {
        position: 2,
        name: 'Life 7700/9000/9100/9200 Filter #2',
        url: 'https://lifeionizers.com/products/life-7700-9200-filter',
        current: true
      }
    ],
  
    // Product images
    images: [
      {
        src: '//lifeionizers.com/cdn/shop/files/Life_7700_9000_9100_9200_Filter_2.png?v=1741206530&width=1214',
        srcset: '//lifeionizers.com/cdn/shop/files/Life_7700_9000_9100_9200_Filter_2.png?v=1741206530&width=800 640w, //lifeionizers.com/cdn/shop/files/Life_7700_9000_9100_9200_Filter_2.png?v=1741206530&width=1125 900w',
        sizes: '(min-width: 1388px) 800px, (min-width: 1280px) calc(50vw), (min-width: 1024px) calc(50vw), (min-width: 769px) calc(50vw - 64px), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)',
        alt: 'Life 7700_9000_9100_9200 Filter #2',
        width: 1125,
        height: 1125,
        zoomSrc: '//lifeionizers.com/cdn/shop/files/Life_7700_9000_9100_9200_Filter_2.png?v=1741206530&width=1500',
        zoomWidth: 1500,
        zoomHeight: 1500
      }
    ],
  
    // Payment terms from Shopify payment terms element
    paymentTerms: {
      variantId: '49408248643872',
      pricePerTerm: '$17.49',
      fullPrice: '$69.97',
      eligible: true,
      available: true,
      numberOfPaymentTerms: 4
    },
  
    // Inventory information
    inventory: {
      quantity: 973,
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
            Ensure the purest, healthiest drinking water with <strong>Filter #2</strong>, the second of two essential internal filters for your <strong>Life Ionizer</strong>. Designed to enhance water quality, this powerful filtration system removes harmful contaminants, reduces heavy metals, and delivers fresher, safer water every day.
          </p>
          <p>The second of two internal filters, the Life 7700/9000/9100/9200 filter #2 contains a thin sediment layer to block fine sediments contained in your water. Vitamin C Ceramic Block® helps to reduce chlorine and chloramines – combined with a layer of activated carbon to further reduce chlorine and bacteria. KDF (Kinetic Degradation Fluxion, a blend of high-purity copper & zinc), helps to reduce volatile organic chemicals and heavy metals to nearly untraceable amounts.</p>
          <p>
            🔹 <strong>Thin Sediment Layer:</strong>
            Blocks fine particles and prevents sediment buildup, keeping your ionizer working efficiently.
          </p>
          <p>
            🔹 <strong>Vitamin C Ceramic Block®:</strong>
            Effectively reduces chlorine and chloramines, ensuring safer, better-tasting water.
          </p>
          <p>
            🔹 <strong>Activated Carbon Layer:</strong>
            Further eliminates chlorine, bacteria, and impurities, enhancing your water's purity.
          </p>
          <p>
            🔹 <strong>KDF Filtration (Copper & Zinc Blend):</strong>
            Reduces <strong>volatile organic chemicals (VOCs) and heavy metals</strong> to nearly untraceable amounts, ensuring a cleaner, healthier drinking experience.
          </p>
          <p>
            🔹 <strong>Optimized for Life Ionizers:</strong>
            Specially designed for <strong>Life 7700, 9000, 9100, and 9200 models</strong> to provide seamless compatibility and superior performance.
          </p>
          <p>
            By using <strong>Life 7700/9000/9100/9200 Filter #2</strong>, you ensure that your ionizer consistently delivers <strong>crystal-clear, purified water</strong> free from harmful contaminants. Keep your water fresh and clean—upgrade your filtration system today!
          </p>
        `,
        isOpen: false
      },
    ],
  
    // SEO data from JSON-LD
    seoData: {
      '@context': 'http://schema.org/',
      '@id': '/products/life-7700-9200-filter#product',
      '@type': 'Product',
      brand: {
        '@type': 'Brand',
        name: 'Life Ionizers'
      },
      category: 'Water Filters',
      description: 'Ensure the purest, healthiest drinking water with Filter #2, the second of two essential internal filters for your Life Ionizer. Designed to enhance water quality, this powerful filtration system removes harmful contaminants, reduces heavy metals, and delivers fresher, safer water every day.',
      image: 'https://lifeionizers.com/cdn/shop/files/Life_7700_9000_9100_9200_Filter_2.png?v=1741206530&width=1920',
      name: 'Life 7700/9000/9100/9200 Filter #2',
      offers: {
        '@id': '/products/life-7700-9200-filter?variant=49408248643872#offer',
        '@type': 'Offer',
        availability: 'http://schema.org/InStock',
        price: '69.97',
        priceCurrency: 'USD',
        url: 'https://lifeionizers.com/products/life-7700-9200-filter?variant=49408248643872'
      },
      url: 'https://lifeionizers.com/products/life-7700-9200-filter'
    },
  
    // Product specifications
    specifications: {
      type: 'Water Filter',
      series: '7700/9000/9100/9200 Series',
      primaryFunction: 'Advanced Contaminant Removal',
      technology: 'Vitamin C Ceramic Block®  Activated Carbon  KDF',
      compatibleModels: ['7700', '9000', '9100', '9200'],
      installationOrder: 'Second (post-filter)',
      filtrationLayers: ['Thin Sediment Layer', 'Vitamin C Ceramic Block®', 'Activated Carbon Layer', 'KDF Filtration'],
      material: 'Multi-layer filtration media with copper & zinc blend'
    },
  
    // Key features
    keyFeatures: [
      'Thin sediment layer for fine particle removal',
      'Vitamin C Ceramic Block® for chlorine and chloramine reduction',
      'Activated carbon layer for enhanced purification',
      'KDF filtration for VOCs and heavy metals removal',
      'Compatible with Life 7700, 9000, 9100, and 9200 models',
      'Second of two essential internal filters',
      'Easy installation and replacement',
      'Superior water quality and taste'
    ],
  
    // Product benefits
    benefits: [
      {
        title: 'Thin Sediment Layer',
        description: 'Blocks fine particles and prevents sediment buildup, keeping your ionizer working efficiently'
      },
      {
        title: 'Vitamin C Ceramic Block®',
        description: 'Effectively reduces chlorine and chloramines, ensuring safer, better-tasting water'
      },
      {
        title: 'Activated Carbon Layer',
        description: 'Further eliminates chlorine, bacteria, and impurities, enhancing your water\'s purity'
      },
      {
        title: 'KDF Filtration (Copper & Zinc Blend)',
        description: 'Reduces volatile organic chemicals (VOCs) and heavy metals to nearly untraceable amounts, ensuring a cleaner, healthier drinking experience'
      },
      {
        title: 'Optimized for Life Ionizers',
        description: 'Specially designed for Life 7700, 9000, 9100, and 9200 models to provide seamless compatibility and superior performance'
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

export default life_7700_9200_filter;