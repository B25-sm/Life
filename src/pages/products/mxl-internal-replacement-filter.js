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
  id: '9675872796960',
  variantId: '49408300712224',
  title: 'Life MXL Internal Replacement Filter #2',
  vendor: 'Life Ionizers',
  price: '69.97',
  compareAtPrice: null,
  description: 'The Life MXL Internal Replacement Filter #2 removes chlorine, VOCs, and heavy metals while improving water quality. Designed for Life MXL ionizers.',
  
  // Breadcrumb data
  breadcrumbs: [
    {
      name: 'Home',
      url: 'https://lifeionizers.com/'
    },
    {
      name: 'Life MXL Internal Replacement Filter #2',
      url: 'https://lifeionizers.com/products/mxl-internal-replacement-filter'
    }
  ],
  
  // Product images
  images: [
    {
      id: '40534578987296',
      src: 'https://lifeionizers.com/cdn/shop/files/MXL_Internal_Replacement_Filter_2.png?v=1741141572&width=1500',
      alt: 'MXL Internal Replacement Filter #2',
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
        <p>The <strong>Life MXL Internal Replacement Filter #2</strong> is the second of two internal filters, designed to provide <strong>advanced water purification</strong> for <strong>Life MXL-5, MXL-7, MXL-9, MXL-11, MXL-13, and MXL-15 ionizers</strong>. This powerful filter enhances water quality by eliminating contaminants, ensuring fresh, clean, and great-tasting drinking water.</p>
        
        <p>The second of two internal filters, the Life MXL filter #2 contains a thin sediment layer to block fine sediments contained in your water. Vitamin C Ceramic Block® helps to reduce chlorine and chloramines – combined with a layer of activated carbon to further reduce chlorine and bacteria. KDF (Kinetic Degradation Fluxion, a blend of high-purity copper & zinc), helps to reduce volatile organic chemicals and heavy metals to nearly untraceable amounts.</p>
        
        <p>Get notified automatically when your filter capacity is reach and it's time to be replaced with Easy-Notify Filter Change™ technology: ensure your water is always fresh without ever having to mark your calendars!</p>
        
        <p><strong>Multi-Stage Filtration for Superior Water Quality</strong></p>
        <ul>
          <li><strong>Sediment Filtration:</strong> A <strong>thin sediment layer</strong> blocks fine particles such as dust, rust, and debris, keeping your water clear and free of impurities.</li>
          <li><strong>Vitamin C Ceramic Block®:</strong> This innovative technology helps <strong>neutralize chlorine and chloramines</strong>, ensuring safer, healthier water.</li>
          <li><strong>Activated Carbon Layer:</strong> Further removes <strong>chlorine, bacteria, and other contaminants</strong>, improving both taste and purity.</li>
          <li><strong>KDF (Kinetic Degradation Fluxion) Technology:</strong> A blend of <strong>high-purity copper and zinc</strong>, KDF reduces <strong>volatile organic compounds (VOCs)</strong> and <strong>heavy metals</strong> like lead and mercury to nearly undetectable levels.</li>
        </ul>
        
        <p><strong>Smart Filter Monitoring with Easy-Notify Filter Change™</strong></p>
        <p>Never worry about missing a filter change! The <strong>Easy-Notify Filter Change™ technology</strong> automatically alerts you when the filter reaches capacity, ensuring your water stays fresh and safe without the need for manual tracking.</p>
        
        <p><strong>Key Benefits:</strong></p>
        <ul>
          <li><strong>Reduces chlorine, chloramines, VOCs, and heavy metals</strong> for improved water quality.</li>
          <li><strong>Enhances water taste and purity</strong> by eliminating harmful contaminants.</li>
          <li><strong>Smart replacement notifications</strong> make maintenance effortless.</li>
          <li><strong>Designed for Life MXL-5, MXL-7, MXL-9, MXL-11, MXL-13, and MXL-15</strong> ionizers for seamless compatibility.</li>
        </ul>
        
        <p>Enjoy <strong>healthier, fresher water</strong> every day with the <strong>Life MXL Internal Replacement Filter #2</strong>. Regular replacement ensures optimal performance and water quality.</p>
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
    category: 'Water Filters',
    metaDescription: 'The Life MXL Internal Replacement Filter #2 provides advanced water purification for Life MXL ionizers. Multi-stage filtration removes chlorine, VOCs, and heavy metals.',
    canonicalUrl: 'https://lifeionizers.com/products/mxl-internal-replacement-filter'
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