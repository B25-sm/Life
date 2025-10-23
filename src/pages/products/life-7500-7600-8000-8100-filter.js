'use client';

import CollectionList from '@/components/ProductComponents/CollectionList';
import MainProduct from '@/components/ProductComponents/MainProduct';
import MediaWithText from '@/components/ProductComponents/MediaWithText';
import MultiColumn from '@/components/ProductComponents/MultiColumn';
import ProductFeatures from '@/components/ProductComponents/ProductFeatures';
/*import ProductRecommendations from '@/components/ProductComponents/ProductRecommendations';*/
import WhyChooseFilters from '@/components/ProductComponents/WhyChooseFilters';
import { useEffect } from 'react';

const life_7500_7600_8000_8100Filter = () => {
// Extracted product data for Life 7500/7600/8000/8100 Filter #2

const Product = {
    // Basic product information
    id: '9675858379040',
    variantId: '49408258244896',
    title: 'Life 7500/7600/8000/8100 Filter #2',
    vendor: 'Life Ionizers',
    price: '69.97',
    compareAtPrice: null,
    sku: '7500 Filter 2',
    available: true,
    sectionId: 'template--25503189631264__main',
  
    // Product description
    description: 'Enhance your water quality with the Life 7500/7600/8000/8100 Filter #2. Removes chlorine, bacteria, VOCs, and heavy metals for fresher, healthier water.',
  
    // Breadcrumbs from JSON-LD and HTML
    breadcrumbs: [
      {
        position: 1,
        name: 'Home',
        url: 'https://lifeionizers.com/'
      },
      {
        position: 2,
        name: 'Life 7500/7600/8000/8100 Filter #2',
        url: 'https://lifeionizers.com/products/life-7500-7600-8000-8100-filter',
        current: true
      }
    ],
  
    // Product images
    images: [
      {
        src: '//lifeionizers.com/cdn/shop/files/7600-Replacement-2.jpg?v=1729118391&width=1214',
        srcset: '//lifeionizers.com/cdn/shop/files/7600-Replacement-2.jpg?v=1729118391&width=500 400w',
        sizes: '(min-width: 1388px) 800px, (min-width: 1280px) calc(50vw), (min-width: 1024px) calc(50vw), (min-width: 769px) calc(50vw - 64px), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)',
        alt: '7600 Replacement 2',
        width: 500,
        height: 500,
        zoomSrc: '//lifeionizers.com/cdn/shop/files/7600-Replacement-2.jpg?v=1729118391&width=1500',
        zoomWidth: 1500,
        zoomHeight: 1500
      }
    ],
  
    // Payment terms from Shopify payment terms element
    paymentTerms: {
      variantId: '49408258244896',
      pricePerTerm: '$17.49',
      fullPrice: '$69.97',
      eligible: true,
      available: true,
      numberOfPaymentTerms: 4
    },
  
    // Inventory information
    inventory: {
      quantity: 992,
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
            The <strong>Life 7500/7600/8000/8100 Filter #2</strong>
            is the second stage of a <strong>powerful dual-filtration system</strong>
            , ensuring your <strong>Life Ionizer</strong>
            delivers the cleanest, healthiest water possible. While <strong>Filter #1</strong>
            removes fine sediments, <strong>Filter #2 goes even further</strong>
            , eliminating <strong>chlorine, chloramines, volatile organic compounds (VOCs), heavy metals, and bacteria</strong>
            for <strong>exceptional water purity</strong>
            .
          </p>
          <p>The second of two internal filters, the Life 7500/7600/8000/8100 filter #2 contains a thin sediment layer to block fine sediments contained in your water. Vitamin C Ceramic Block® helps to reduce chlorine and chloramines – combined with a layer of activated carbon to further reduce chlorine and bacteria. KDF (Kinetic Degradation Fluxion, a blend of high-purity copper & zinc), helps to reduce volatile organic chemicals and heavy metals to nearly untraceable amounts.</p>
          <p>
            <strong>What Makes Filter #2 Essential?</strong>
          </p>
          <p>
            🔹 <strong>Vitamin C Ceramic Block®:</strong>
            Effectively <strong>neutralizes chlorine and chloramines</strong>
            , improving taste and odor.
          </p>
          <p>
            🔹 <strong>Activated Carbon Layer:</strong>
            Captures <strong>bacteria, contaminants, and organic impurities</strong>
            for cleaner, fresher water.
          </p>
          <p>
            🔹 <strong>KDF (Copper & Zinc Blend):</strong>
            Reduces <strong>volatile organic chemicals, heavy metals, and harmful contaminants</strong>
            to nearly untraceable levels.
          </p>
          <p>
            🔹 <strong>Enhanced Water Purity:</strong>
            Works alongside <strong>Filter #1</strong>
            to provide <strong>comprehensive filtration</strong>
            , ensuring your water is <strong>safe, clean, and healthy</strong>
            .
          </p>
          <p>
            🔹 <strong>Perfect Fit for Life Ionizers:</strong>
            Specially designed for <strong>Life 7500, 7600, 8000, and 8100 models</strong>
            for seamless installation.
          </p>
          <p>
            For the best filtration performance, replace <strong>Filter #2</strong>
            regularly and use it in conjunction with <strong>Filter #1</strong>
            .
          </p>
          <p>
            ✅ <strong>Upgrade your water filtration today for cleaner, healthier hydration!</strong>
          </p>
        `,
        isOpen: false
      },
    ],
  
    // SEO data from JSON-LD
    seoData: {
      '@context': 'http://schema.org/',
      '@id': '/products/life-7500-7600-8000-8100-filter#product',
      '@type': 'Product',
      brand: {
        '@type': 'Brand',
        name: 'Life Ionizers'
      },
      category: 'Water Filters',
      description: 'The Life 7500/7600/8000/8100 Filter #2 is the second stage of a powerful dual-filtration system, ensuring your Life Ionizer delivers the cleanest, healthiest water possible. While Filter #1 removes fine sediments, Filter #2 goes even further, eliminating chlorine, chloramines, volatile organic compounds (VOCs), heavy metals, and bacteria for exceptional water purity.',
      image: 'https://lifeionizers.com/cdn/shop/files/7600-Replacement-2.jpg?v=1729118391&width=1920',
      name: 'Life 7500/7600/8000/8100 Filter #2',
      offers: {
        '@id': '/products/life-7500-7600-8000-8100-filter?variant=49408258244896#offer',
        '@type': 'Offer',
        availability: 'http://schema.org/InStock',
        price: '69.97',
        priceCurrency: 'USD',
        url: 'https://lifeionizers.com/products/life-7500-7600-8000-8100-filter?variant=49408258244896'
      },
      sku: '7500 Filter 2',
      url: 'https://lifeionizers.com/products/life-7500-7600-8000-8100-filter'
    },
  
    // Product specifications
    specifications: {
      type: 'Internal Water Filter',
      series: '7500/7600/8000/8100 Series',
      filterNumber: '#2',
      primaryFunction: 'Advanced Contaminant Removal',
      technology: 'Vitamin C Ceramic Block®  Activated Carbon  KDF',
      compatibleModels: ['7500', '7600', '8000', '8100'],
      replacementInterval: '6 months or 1,500 gallons',
      installationOrder: 'Second (post-filter)',
      dimensions: 'Standard 7500/7600/8000/8100 series filter size',
      material: 'High-quality filtration media with KDF technology'
    },
  
    // Key features
    keyFeatures: [
      'Vitamin C Ceramic Block® for chlorine neutralization',
      'Activated carbon layer for bacteria and organic impurity removal',
      'KDF (Copper & Zinc Blend) for VOC and heavy metal reduction',
      'Compatible with Life 7500, 7600, 8000, and 8100 ionizers',
      'Second stage in dual-filtration system',
      'Comprehensive contaminant removal',
      'Enhanced water taste and odor improvement',
      'Easy installation and replacement'
    ],
  
    // Product benefits
    benefits: [
      {
        title: 'Vitamin C Ceramic Block®',
        description: 'Effectively neutralizes chlorine and chloramines, improving taste and odor'
      },
      {
        title: 'Activated Carbon Layer',
        description: 'Captures bacteria, contaminants, and organic impurities for cleaner, fresher water'
      },
      {
        title: 'KDF Technology',
        description: 'Reduces volatile organic chemicals, heavy metals, and harmful contaminants to nearly untraceable levels'
      },
      {
        title: 'Enhanced Water Purity',
        description: 'Works alongside Filter #1 to provide comprehensive filtration, ensuring your water is safe, clean, and healthy'
      },
      {
        title: 'Perfect Compatibility',
        description: 'Specially designed for Life 7500, 7600, 8000, and 8100 models for seamless installation'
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

export default life_7500_7600_8000_8100Filter