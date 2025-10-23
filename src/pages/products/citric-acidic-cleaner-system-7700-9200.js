'use client';

import CollectionList from '@/components/ProductComponents/CollectionList';
import MainProduct from '@/components/ProductComponents/MainProduct';
import MediaWithText from '@/components/ProductComponents/MediaWithText';
import MultiColumn from '@/components/ProductComponents/MultiColumn';
import ProductFeatures from '@/components/ProductComponents/ProductFeatures';
/*import ProductRecommendations from '@/components/ProductComponents/ProductRecommendations';*/
import WhyChooseFilters from '@/components/ProductComponents/WhyChooseFilters';
import { useEffect } from 'react';

const CitricAcidicCleanerSystem_7700_9200 = () => {

    const Product = {
        // Basic product information
        id: '9675750211872',
        variantId: '49407947342112',
        title: 'Citric Acidic Cleaner System (7700/9000/9100/9200)',
        vendor: 'Life Ionizers',
        price: '34.97',
        compareAtPrice: null,
        sku: '', // Hidden in the HTML
        available: true,
        sectionId: 'template--25503189631264__main',
      
        // Product description
        description: 'Maintain peak performance of your Life 7700/9000/9100/9200 Ionizer with our Citric Acidic Cleaner System. Effectively removes hard-water buildup, ensuring clean and efficient operation.',
      
        // Breadcrumbs from JSON-LD and HTML
        breadcrumbs: [
          {
            position: 1,
            name: 'Home',
            url: 'https://lifeionizers.com/'
          },
          {
            position: 2,
            name: 'Citric Acidic Cleaner System (7700/9000/9100/9200)',
            url: 'https://lifeionizers.com/products/citric-acidic-cleaner-system-7700-9200',
            current: true
          }
        ],
      
        // Product images
        images: [
          {
            src: '//lifeionizers.com/cdn/shop/files/Citric_Acidic_Cleaner_System_7700_9000_9100_9200.png?v=1741206522&width=1214',
            srcset: '//lifeionizers.com/cdn/shop/files/Citric_Acidic_Cleaner_System_7700_9000_9100_9200.png?v=1741206522&width=800 640w, //lifeionizers.com/cdn/shop/files/Citric_Acidic_Cleaner_System_7700_9000_9100_9200.png?v=1741206522&width=1125 900w',
            sizes: '(min-width: 1388px) 800px, (min-width: 1280px) calc(50vw), (min-width: 1024px) calc(50vw), (min-width: 769px) calc(50vw - 64px), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)',
            alt: 'Citric Acidic Cleaner System (7700_9000_9100_9200)',
            width: 1125,
            height: 1125,
            zoomSrc: '//lifeionizers.com/cdn/shop/files/Citric_Acidic_Cleaner_System_7700_9000_9100_9200.png?v=1741206522&width=1500',
            zoomWidth: 1500,
            zoomHeight: 1500
          }
        ],
      
        // Payment terms from Shopify payment terms element
        paymentTerms: {
          variantId: '49407947342112',
          pricePerTerm: '$17.48',
          fullPrice: '$34.97',
          eligible: false,
          available: true,
          numberOfPaymentTerms: 2
        },
      
        // Inventory information
        inventory: {
          quantity: 985,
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
                Ensure your <strong>Life Ionizer</strong> stays in top condition with regular cleaning using the <strong>Citric Acidic Cleaner System</strong>. Over time, hard-water buildup can affect your ionizer's performance, reducing efficiency and water quality. This specially formulated <strong>citric acid cleaning cartridge</strong> removes <strong>mineral deposits, scale, and internal buildup</strong>, extending the life of your device.
              </p>
              <p>Keep your Ionizer running at peak performance with regular uses of our citric acid cleaning cartridges. It is recommended to clean your Ionizer at least 3 times a year at regular intervals (every 4 months). Utilizing a proprietary citric acid cleaning compound, remove hard-water buildup from your plates, chamber, and internal plastics.</p>
              <p>
                🔹 <strong>Powerful Cleaning Formula:</strong>
                Utilizes a <strong>proprietary citric acid compound</strong> to dissolve stubborn hard-water deposits.
              </p>
              <p>
                🔹 <strong>Deep Cleans Internal Components:</strong>
                Effectively removes buildup from <strong>plates, chambers, and internal plastics</strong> to maintain optimal performance.
              </p>
              <p>
                🔹 <strong>Recommended Every 4 Months:</strong>
                Regular cleaning <strong>(at least 3 times a year)</strong> keeps your ionizer working like new.
              </p>
              <p>
                🔹 <strong>Specifically Designed for Life Ionizers:</strong>
                Perfect fit for <strong>Life 7700, 9000, 9100, and 9200 models</strong> for hassle-free maintenance.
              </p>
              <p>
                Regular cleaning with the <strong>Citric Acidic Cleaner System</strong> ensures <strong>pure, great-tasting water</strong> and prolongs your ionizer's lifespan. Keep your system running smoothly—<strong>order yours today!</strong>
              </p>
            `,
            isOpen: false
          },
        ],
      
        // SEO data from JSON-LD
        seoData: {
          '@context': 'http://schema.org/',
          '@id': '/products/citric-acidic-cleaner-system-7700-9200#product',
          '@type': 'Product',
          brand: {
            '@type': 'Brand',
            name: 'Life Ionizers'
          },
          category: 'Personal Care',
          description: "Ensure your Life Ionizer stays in top condition with regular cleaning using the Citric Acidic Cleaner System. Over time, hard-water buildup can affect your ionizer's performance, reducing efficiency and water quality. This specially formulated citric acid cleaning cartridge removes mineral deposits, scale, and internal buildup, extending the life of your device.",
          image: 'https://lifeionizers.com/cdn/shop/files/Citric_Acidic_Cleaner_System_7700_9000_9100_9200.png?v=1741206522&width=1920',
          name: 'Citric Acidic Cleaner System (7700/9000/9100/9200)',
          offers: {
            '@id': '/products/citric-acidic-cleaner-system-7700-9200?variant=49407947342112#offer',
            '@type': 'Offer',
            availability: 'http://schema.org/InStock',
            price: '34.97',
            priceCurrency: 'USD',
            url: 'https://lifeionizers.com/products/citric-acidic-cleaner-system-7700-9200?variant=49407947342112'
          },
          url: 'https://lifeionizers.com/products/citric-acidic-cleaner-system-7700-9200'
        },
      
        // Product specifications
        specifications: {
          type: 'Cleaning System',
          series: '7700/9000/9100/9200 Series',
          primaryFunction: 'Ionizer Maintenance & Cleaning',
          technology: 'Proprietary Citric Acid Formula',
          compatibleModels: ['7700', '9000', '9100', '9200'],
          usageFrequency: 'Every 4 months (3 times per year)',
          application: 'Internal ionizer cleaning',
          dimensions: 'Standard cleaning cartridge size',
          material: 'Citric acid-based cleaning formula'
        },
      
        // Key features
        keyFeatures: [
          'Proprietary citric acid formula for effective cleaning',
          'Compatible with Life 7700, 9000, 9100, and 9200 ionizers',
          'Dissolves hard-water buildup and mineral deposits',
          'Deep cleans internal components and chambers',
          'Easy to use with hassle-free installation',
          'Extends ionizer lifespan and performance',
          'Prevents scaling and clogging',
          'Maintains optimal water quality and ionization'
        ],
      
        // Product benefits
        benefits: [
          {
            title: 'Powerful Cleaning Formula',
            description: 'Utilizes a proprietary citric acid compound to dissolve stubborn hard-water deposits'
          },
          {
            title: 'Deep Cleans Internal Components',
            description: 'Effectively removes buildup from plates, chambers, and internal plastics to maintain optimal performance'
          },
          {
            title: 'Recommended Every 4 Months',
            description: 'Regular cleaning (at least 3 times a year) keeps your ionizer working like new'
          },
          {
            title: 'Specifically Designed for Life Ionizers',
            description: 'Perfect fit for Life 7700, 9000, 9100, and 9200 models for hassle-free maintenance'
          },
          {
            title: 'Extends Ionizer Lifespan',
            description: 'Regular cleaning ensures pure, great-tasting water and prolongs your ionizer\'s lifespan'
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

export default CitricAcidicCleanerSystem_7700_9200;