'use client';

import CollectionList from '@/components/ProductComponents/CollectionList';
import MainProduct from '@/components/ProductComponents/MainProduct';
import MediaWithText from '@/components/ProductComponents/MediaWithText';
import MultiColumn from '@/components/ProductComponents/MultiColumn';
import ProductFeatures from '@/components/ProductComponents/ProductFeatures';
/*import ProductRecommendations from '@/components/ProductComponents/ProductRecommendations';*/
import WhyChooseFilters from '@/components/ProductComponents/WhyChooseFilters';
import { useEffect } from 'react';

const life_7500_8100Filter = () => {

    const Product = {
        // Basic product information
        id: '9675857625376',
        variantId: '49408255951136',
        title: 'Life 7500/7600/8000/8100 Filter #1',
        vendor: 'Life Ionizers',
        price: '69.97',
        compareAtPrice: null,
        sku: '', // Hidden in the HTML
        available: true,
        sectionId: 'template--25503189631264__main',
      
        // Product description
        description: 'Ensure clean, purified water with the Life 7500/7600/8000/8100 Filter #1. Blocks fine sediments for improved water quality and ionizer performance.',
      
        // Breadcrumbs from JSON-LD and HTML
        breadcrumbs: [
          {
            position: 1,
            name: 'Home',
            url: 'https://lifeionizers.com/'
          },
          {
            position: 2,
            name: 'Life 7500/7600/8000/8100 Filter #1',
            url: 'https://lifeionizers.com/products/life-7500-8100-filter',
            current: true
          }
        ],
      
        // Product images
        images: [
          {
            src: '//lifeionizers.com/cdn/shop/files/7500-Replacement-1.jpg?v=1729118293&width=1214',
            srcset: '//lifeionizers.com/cdn/shop/files/7500-Replacement-1.jpg?v=1729118293&width=500 400w',
            sizes: '(min-width: 1388px) 800px, (min-width: 1280px) calc(50vw), (min-width: 1024px) calc(50vw), (min-width: 769px) calc(50vw - 64px), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)',
            alt: '7500 Feplacement 1',
            width: 500,
            height: 500,
            zoomSrc: '//lifeionizers.com/cdn/shop/files/7500-Replacement-1.jpg?v=1729118293&width=1500',
            zoomWidth: 1500,
            zoomHeight: 1500
          }
        ],
      
        // Payment terms from Shopify payment terms element
        paymentTerms: {
          variantId: '49408255951136',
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
                Upgrade your water filtration system with the <strong>Life 7500/7600/8000/8100 Filter #1</strong>
                , the first of two essential internal filters designed to keep your <strong>Life Ionizer</strong>
                performing at its best. This high-quality filter effectively <strong>blocks fine sediment, dirt, and particles</strong>
                , ensuring cleaner and healthier water with every use.
              </p>
              <p>The first of two internal filters, the Life 7500/7600/8000/8100 filter #1 contains a thin sediment layer to block fine sediments contained in your water.</p>
              <p>
                <strong>Why Choose Life Filter #1?</strong>
              </p>
              <p>
                🔹 <strong>Advanced Sediment Filtration:</strong>
                A <strong>thin sediment layer</strong>
                traps fine particles, preventing debris from entering your ionizer.
              </p>
              <p>
                🔹 <strong>Protects Your Ionizer:</strong>
                Reduces clogging and buildup, ensuring long-term <strong>efficiency and performance</strong>
                .
              </p>
              <p>
                🔹 <strong>Improves Water Quality:</strong>
                Helps deliver <strong>cleaner, clearer, and healthier</strong>
                water for optimal ionization.
              </p>
              <p>
                🔹 <strong>Perfect Compatibility:</strong>
                Designed for <strong>Life 7500, 7600, 8000, and 8100 Ionizers</strong>
                , ensuring a seamless fit and easy installation.
              </p>
              <p>
                For the best results, replace your <strong>Filter #1</strong>
                regularly and pair it with <strong>Filter #2</strong>
                for complete filtration.
              </p>
              <p>
                ✅ <strong>Order today and enjoy fresh, pure water every day!</strong>
              </p>
            `,
            isOpen: false
          }
        ],
      
        // SEO data from JSON-LD
        seoData: {
          '@context': 'http://schema.org/',
          '@id': '/products/life-7500-8100-filter#product',
          '@type': 'Product',
          brand: {
            '@type': 'Brand',
            name: 'Life Ionizers'
          },
          category: 'In-Line Water Filters',
          description: 'Upgrade your water filtration system with the Life 7500/7600/8000/8100 Filter #1, the first of two essential internal filters designed to keep your Life Ionizer performing at its best. This high-quality filter effectively blocks fine sediment, dirt, and particles, ensuring cleaner and healthier water with every use.',
          image: 'https://lifeionizers.com/cdn/shop/files/7500-Replacement-1.jpg?v=1729118293&width=1920',
          name: 'Life 7500/7600/8000/8100 Filter #1',
          offers: {
            '@id': '/products/life-7500-8100-filter?variant=49408255951136#offer',
            '@type': 'Offer',
            availability: 'http://schema.org/InStock',
            price: '69.97',
            priceCurrency: 'USD',
            url: 'https://lifeionizers.com/products/life-7500-8100-filter?variant=49408255951136'
          },
          url: 'https://lifeionizers.com/products/life-7500-8100-filter'
        },
      
        // Product specifications
        specifications: {
          type: 'Internal Water Filter',
          series: '7500/7600/8000/8100 Series',
          filterNumber: '#1',
          primaryFunction: 'Sediment Filtration',
          technology: 'Thin Sediment Layer',
          compatibleModels: ['7500', '7600', '8000', '8100'],
          replacementInterval: '6 months or 1,500 gallons',
          installationOrder: 'First (pre-filter)',
          dimensions: 'Standard 7500/7600/8000/8100 series filter size',
          material: 'High-quality filtration media'
        },
      
        // Key features
        keyFeatures: [
          'Advanced sediment filtration with thin sediment layer',
          'Compatible with Life 7500, 7600, 8000, and 8100 ionizers',
          'Blocks fine sediment, dirt, and particles',
          'Protects ionizer from clogging and buildup',
          'Improves water quality and clarity',
          'Easy installation and replacement',
          'Designed for optimal ionization performance'
        ],
      
        // Product benefits
        benefits: [
          {
            title: 'Advanced Sediment Filtration',
            description: 'A thin sediment layer traps fine particles, preventing debris from entering your ionizer'
          },
          {
            title: 'Protects Your Ionizer',
            description: 'Reduces clogging and buildup, ensuring long-term efficiency and performance'
          },
          {
            title: 'Improves Water Quality',
            description: 'Helps deliver cleaner, clearer, and healthier water for optimal ionization'
          },
          {
            title: 'Perfect Compatibility',
            description: 'Designed for Life 7500, 7600, 8000, and 8100 Ionizers, ensuring a seamless fit and easy installation'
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

export default life_7500_8100Filter