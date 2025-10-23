'use client';

import CollectionList from '@/components/ProductComponents/CollectionList';
import MainProduct from '@/components/ProductComponents/MainProduct';
import MediaWithText from '@/components/ProductComponents/MediaWithText';
import MultiColumn from '@/components/ProductComponents/MultiColumn';
import ProductFeatures from '@/components/ProductComponents/ProductFeatures';
/*import ProductRecommendations from '@/components/ProductComponents/ProductRecommendations';*/
import WhyChooseFilters from '@/components/ProductComponents/WhyChooseFilters';
import { useEffect } from 'react';

const lifeMxlInternalReplacementFilter = () => {

// Default product data structure
const Product = {
  // Basic product information
  id: '9675871453472',
  variantId: '49408297599264',
  title: 'Life MXL Internal Replacement Filter #1',
  vendor: 'Life Ionizers',
  price: '69.97',
  compareAtPrice: null,
  description: 'The Life MXL Internal Replacement Filter #1 removes fine sediments, reduces mineral buildup, and eliminates chlorine and bacteria for cleaner, fresher water.',
  
  // Breadcrumb data
  breadcrumbs: [
    {
      name: 'Home',
      url: 'https://lifeionizers.com/'
    },
    {
      name: 'Life MXL Internal Replacement Filter #1',
      url: 'https://lifeionizers.com/products/life-mxl-internal-replacement-filter'
    }
  ],
  
  // Product images
  images: [
    {
      id: '40534578954528',
      src: 'https://lifeionizers.com/cdn/shop/files/MXL_Internal_Replacement_Filter_1.png?v=1741141585&width=1500',
      alt: 'MXL Internal Replacement Filter 1',
      width: 1125,
      height: 1125
    }
  ],
  
  // Payment terms
  paymentTerms: {
    installmentAmount: '17.49',
    totalInstallments: 4,
    learnMoreUrl: '#'
  },
  
  // Accordion sections (extracted from the description details)
  accordionSections: [
    {
      id: 'description',
      title: 'Description',
      content: `
        <p>The <strong>Life MXL Internal Replacement Filter #1</strong> is the first of two internal filters designed to provide superior water filtration for <strong>Life MXL-5, MXL-7, MXL-9, MXL-11, MXL-13, and MXL-15 ionizers</strong>. This advanced filter enhances water purity by removing sediments, preventing mineral buildup, and ensuring your water remains fresh and safe to drink.</p>
        
        <p>The first of two internal filters, the Life MXL filter #1 contains a thin sediment layer to block fine sediments contained in your water. Our proprietary CleanTech™ Filtration helps to reduce hard water deposits and mineral buildup in even the most hard, stubborn water sources. On top of this, a layer of activated carbon ensures that your water is chlorine and bacteria free.</p>
        
        <p>Get notified automatically when your filter capacity is reach and it's time to be replaced with Easy-Notify Filter Change™ technology: ensure your water is always fresh without ever having to mark your calendars!</p>
        
        <p><strong>Innovative Multi-Layer Filtration</strong></p>
        <ul>
          <li><strong>Sediment Filtration:</strong> A <strong>thin sediment layer</strong> blocks fine particles, including dust, rust, and debris, ensuring cleaner water.</li>
          <li><strong>CleanTech™ Filtration:</strong> Our proprietary <strong>CleanTech™ technology</strong> helps reduce <strong>hard water deposits and mineral buildup</strong>, keeping your ionizer running efficiently even in the toughest water conditions.</li>
          <li><strong>Activated Carbon Layer:</strong> Effectively removes <strong>chlorine, bacteria, and other impurities</strong>, enhancing water quality and taste.</li>
        </ul>
        
        <p><strong>Smart Filter Monitoring with Easy-Notify Filter Change™</strong></p>
        <p>Never worry about tracking filter replacements! The <strong>Easy-Notify Filter Change™ technology</strong> automatically alerts you when the filter reaches capacity, so your water stays fresh without any guesswork.</p>
        
        <p><strong>Key Benefits:</strong></p>
        <ul>
          <li><strong>Removes fine sediments</strong> for clearer, cleaner water.</li>
          <li><strong>Reduces hard water deposits</strong> to prevent mineral buildup.</li>
          <li><strong>Eliminates chlorine and bacteria</strong> for better taste and safety.</li>
          <li><strong>Smart filter replacement notifications</strong> for hassle-free maintenance.</li>
          <li><strong>Compatible with multiple MXL models</strong> for seamless integration.</li>
        </ul>
        
        <p>Ensure your ionizer delivers <strong>the cleanest, freshest water</strong> every day with the <strong>Life MXL Internal Replacement Filter #1</strong>. Regular replacement is recommended for optimal performance.</p>
      `,
      isOpen: false
    },
  ],
  
  // Additional product details
  sku: '',
  available: true,
  sectionId: 'template--25503189631264__main',
  
  // SEO data
  seoData: {
    category: 'In-Line Water Filters',
    metaDescription: 'The Life MXL Internal Replacement Filter #1 provides superior water filtration for Life MXL ionizers. Multi-layer filtration removes sediments, prevents mineral buildup, and eliminates chlorine and bacteria.',
    canonicalUrl: 'https://lifeionizers.com/products/life-mxl-internal-replacement-filter'
  }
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
};

export default lifeMxlInternalReplacementFilter;