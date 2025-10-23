'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import styles from '@/styles/topStyling/Header.module.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProductType, setSelectedProductType] = useState('');

  const navigationItems = [
    {
      id: 1,
      title: 'Home',
      href: '/',
      hasDropdown: false
    },
    {
      id: 2,
      title: 'Water Systems',
      href: 'https://lifeionizers.com/collections/life-ionizer',
      hasDropdown: true,
      children: [
        {
          id: 21,
          title: 'Ionizer MXL Series',
          href: '/collections/life-water-ionizer-mxl-series',
          hasSubDropdown: true,
          subChildren: [
            { id: 211, title: 'Life Water Ionizer MXL-5', href: '/products/life-water-ionizer-mxl-5', image: '//lifeionizers.com/cdn/shop/files/MXL-5_02.png?crop=center&height=300&v=1741812519&width=300' },
            { id: 212, title: 'Life Water Ionizer MXL-7', href: '/products/life-water-ionizer-mxl-7', image: '//lifeionizers.com/cdn/shop/files/MXL-7_02.png?crop=center&height=300&v=1741639916&width=300' },
            { id: 213, title: 'Life Water Ionizer MXL-9', href: '/products/life-ionizer-mxl-9', image: '//lifeionizers.com/cdn/shop/files/MXL-9_02.png?crop=center&height=300&v=1741812898&width=300' },
            { id: 214, title: 'Life Water Ionizer MXL-11', href: '/products/life-ionizer-mxl-11', image: '//lifeionizers.com/cdn/shop/files/MXL-11_02.png?crop=center&height=300&v=1741812957&width=300' },
            { id: 215, title: 'Life Water Ionizer MXL-13', href: '/products/life-ionizer-mxl-13', image: '//lifeionizers.com/cdn/shop/files/MXL-13_02.png?crop=center&height=300&v=1741709229&width=300' },
            { id: 216, title: 'Life Water Ionizer MXL-15', href: '/products/life-ionizer-mxl-15-undercounter', image: '//lifeionizers.com/cdn/shop/files/MXL-15_Undercounter.png?crop=center&height=300&v=1741812375&width=300' }
          ]
        },
        {
          id: 22,
          title: 'Whole Home System',
          href: '/collections/ionizer-whole-home-systems',
          hasSubDropdown: true,
          subChildren: [
            { id: 221, title: '3-Stage Whole House System', href: '/products/champion-3-stage-whole-house-system', image: '//lifeionizers.com/cdn/shop/files/Champion_3-Stage_Whole_House_System.png?crop=center&height=300&v=1742934244&width=300' },
            { id: 222, title: 'Dolphin Well Water Solution', href: '/products/the-dolphin-well-water-solution', image: '//lifeionizers.com/cdn/shop/files/The_Dolphin_Fluoride_Filter.png?crop=center&height=300&v=1749687636&width=300' },
            { id: 223, title: 'Salt-Free Dolphin Whole Home', href: '/products/salt-free-dolphin-whole-home-filtration-set', image: '//lifeionizers.com/cdn/shop/files/Salt-Free_Dolphin_Whole_Home_Filtration_Set.png?crop=center&height=300&v=1742078656&width=300' },
            { id: 224, title: 'Dolphin VOC Filter', href: '/products/the-dolphin-voc-filter', image: '//lifeionizers.com/cdn/shop/files/The_Dolphin_Fluoride_Filter.png?crop=center&height=300&v=1749687636&width=300' },
            { id: 225, title: 'Anti-Scale Whole Home System', href: '/products/life%E2%84%A2-whole-home-anti-scale-system', image: '//lifeionizers.com/cdn/shop/files/Whole-Home-Triple-Filtration-System.jpg?crop=center&height=300&v=1729123108&width=300' },
            { id: 226, title: 'Chlorine Reduction Whole Home System', href: '/search' }
          ]
        },
        {
          id: 23,
          title: 'Life Ionizers',
          href: '/collections/life-ionizer',
          hasSubDropdown: true,
          subChildren: [
            { id: 231, title: 'MXL-5 with Whole House Filter', href: '/products/mxl-5-under-counter-3-stage-house-filter', image: '//lifeionizers.com/cdn/shop/files/MXL-5_Under_Counter_Champion_3-Stage_Whole_House_Filter_01.png?crop=center&height=300&v=1741811566&width=300' },
            { id: 232, title: 'MXL-11 with Double Dolphin House Filter', href: '/' },
            { id: 233, title: 'MXL-11 & Single Dolphin House Filter', href: '/products/mxl-11-under-counter-ionizer-single-dolphin-house-filter', image: '//lifeionizers.com/cdn/shop/files/MXL-11_Under-Counter_Single_Dolphin_Whole_House_Water_Filter_01.png?crop=center&height=300&v=1741811468&width=300' },
            { id: 234, title: 'MXL-9 & Single Dolphin House Filter', href: '/products/mxl-9-under-counter-water-ionizer-dolphin-whole-house-filter', image: '//lifeionizers.com/cdn/shop/files/MXL-9_Under-Counter_Single_Dolphin_Whole_House_Water_Filter_01.png?crop=center&height=300&v=1741811514&width=300' }
          ]
        },
        {
          id: 24,
          title: 'Commerical Water Ionizers',
          href: '/collections/commerical-water-ionizers',
          hasSubDropdown: true,
          subChildren: [
            { id: 241, title: 'Life Ionizer LC-11', href: '/products/life-ionizer-lc-11', image: '//lifeionizers.com/cdn/shop/files/Life_Ionizer_LC-11_Alkaline_Water_Ionizer_02.png?crop=center&height=300&v=1737166172&width=300' },
            { id: 242, title: 'Life Ionizers LC-13', href: '/products/life-ionizers-lc-13', image: '//lifeionizers.com/cdn/shop/files/Life_Ionizer_LC-13_Alkaline_Water_Ionizer_02.png?crop=center&height=300&v=1737166150&width=300' },
            { id: 243, title: 'Life Ionizer LC-30', href: '/products/life-ionizer-lc-30', image: '//lifeionizers.com/cdn/shop/files/Life_Ionizer_LC-30_Alkaline_Water_Ionizer_01.png?crop=center&height=300&v=1737166077&width=300' },
            { id: 244, title: 'Life Ionizer LC-60', href: '/products/life-ionizer-lc-60-water-ionizer', image: '//lifeionizers.com/cdn/shop/files/LC_60_Water_Ionizer_01.png?crop=center&height=300&v=1737165985&width=300' },
            { id: 245, title: 'Life Ionizer LC-90', href: '/products/life-ionizer-lc-90-water-ionizer', image: '//lifeionizers.com/cdn/shop/files/LC_90_Water_Ionizer_01.png?crop=center&height=300&v=1737165636&width=300' }
          ]
        }
      ]
    },
    {
      id: 3,
      title: 'Ionizer Filters',
      href: '#',
      hasDropdown: true,
      children: [
        {
          id: 31,
          title: 'M/MX/MXL Filter',
          href: '/collections/life-ionizer-m-mx-mxl-series',
          hasSubDropdown: true,
          subChildren: [
            { id: 311, title: 'MXL Internal Replacement Filter 1', href: '/products/life-mxl-internal-replacement-filter' },
            { id: 312, title: 'MXL Internal Replacement Filter 2', href: '/products/mxl-internal-replacement-filter' },
            { id: 313, title: 'Ionizers MX Next Gen Filter 1', href: '/products/life-ionizers-mx-next-gen-x-filter-2017' },
            { id: 314, title: 'Ionizers MX Next Gen Filter 2', href: '/search' }
          ]
        },
        {
          id: 32,
          title: '7500/7600/8000 Filters',
          href: '/collections/ionizer-7500-7600-8000-filter-series',
          hasSubDropdown: true,
          subChildren: [
            { id: 321, title: 'Life 7500-8100 Filter 1', href: '/products/life-7500-8100-filter' },
            { id: 322, title: 'Life 7500-8100 Filter 2', href: '/products/life-7500-7600-8000-8100-filter' },
            { id: 323, title: 'Citric Acidic Cleaner 7500-8100', href: '/products/life-7500-8100-citric-acidic-cleaner-system' }
          ]
        },
        {
          id: 33,
          title: 'Ionizer 7700/9000 Filters',
          href: '/collections/ionizer-7700-9000-next-gen-filter-series',
          hasSubDropdown: true,
          subChildren: [
            { id: 331, title: 'Life 7700-9200 Filter 1', href: '/products/life-7700-9000-9100-9200-filter' },
            { id: 332, title: 'Life 7700-9200 Filter 2', href: '/products/life-7700-9200-filter' },
            { id: 333, title: 'Citric Acidic Cleaner 7700-9200', href: '/products/citric-acidic-cleaner-system-7700-9200' }
          ]
        },
        { id: 34, title: 'Accessories', href: '/collections/other-accessories' },
        { id: 35, title: 'Reverse Osmosis System', href: '/collections/reverse-osmosis-system' }
      ]
    },
    {
      id: 4,
      title: 'Comparison',
      href: '/pages/comparison',
      hasDropdown: true,
      children: [
        { id: 41, title: 'Compare Life Ionizers, Enagic® & Ionways/Jupiter', href: '/pages/compare-life-ionizers-enagic%C2%AE-ionways-jupiter' },
        { id: 42, title: 'Life Ionizers vs Top Brands', href: '/pages/life-ionizer-vs-other-top-brand-water-ionizers' },
        { id: 43, title: 'Life vs Kangen', href: '/pages/life-ionizers-vs-kangen' },
        { id: 44, title: 'Comparision Videos', href: '/pages/ionizer-comparison-video' }
      ]
    },
    {
      id: 5,
      title: 'Learn',
      href: '#',
      hasDropdown: true,
      children: [
        { id: 51, title: 'Videos', href: '/pages/videos' },
        { id: 52, title: 'Blog', href: '/blogs/news' },
        { id: 53, title: 'Studies', href: '/' },
        { id: 54, title: 'Support', href: '/pages/support' },
        { id: 55, title: 'Free Water Report', href: '/pages/free-water-report' }
      ]
    },
    {
      id: 6,
      title: 'Testimonials',
      href: '/pages/testimonials',
      hasDropdown: true,
      children: [
        { id: 61, title: 'Satisfied Customers', href: '/pages/satisfied-customer-reviews' },
        { id: 62, title: 'Health Care Professionals', href: '/pages/health-care-reviews' },
        { id: 63, title: 'Actors & Musician', href: '/pages/actors-musician-reviews' },
        { id: 64, title: 'Professional Athletes', href: '/pages/athlete-reviews' }
      ]
    },
    {
      id: 7,
      title: 'Finance',
      href: '/pages/finance',
      hasDropdown: false
    },
    {
      id: 8,
      title: 'About Us',
      href: '/pages/about',
      hasDropdown: true,
      children: [
        { id: 81, title: 'Contact', href: '/pages/contact' }
      ]
    },
    {
      id: 9,
      title: 'Support',
      href: '/pages/support',
      hasDropdown: true,
      children: [
        { id: 91, title: 'Faq', href: '/pages/faq' },
        { id: 92, title: 'Glossary', href: '/pages/glossary' },
        { id: 93, title: 'Certification', href: '/pages/certification' },
        { id: 94, title: 'Our Company', href: '/pages/our-company' },
        { id: 95, title: 'Water FACTS', href: '/pages/water-facts' },
        { id: 96, title: 'Business Opportunities', href: '/pages/business-opportunities' }
      ]
    }
  ];

  const productTypes = [
    { value: '', label: 'All' },
    { value: 'water ionizer', label: 'water ionizer' }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    // Handle search logic here
    console.log('Search query:', searchQuery, 'Product type:', selectedProductType);
  };

  return (
    <div className={styles.header}>
      <header className={styles.headerGrid}>
        {/* Logo */}
        <div className={styles.logo}>
          <Link href="/" className={styles.logoLink}>
            <span className={styles.logoContainer}>
              <img 
                src="https://lifeionizers.com/cdn/shop/files/Ionizer_Logo.png?v=1729125043&width=300" 
                style={{ objectPosition: '50.0% 50.0%' }} 
                loading="eager" 
                width="300" 
                height="42" 
                alt="Life Ionizer"
              />
            </span>
          </Link>
        </div>

        {/* Search */}
        <div className={styles.search}>
          <form className={styles.searchForm} role="search" action="/search" method="get" onSubmit={handleSearch}>
            <label className={styles.searchLabel} htmlFor="header-search">Search</label>
            <div className={styles.searchInputContainer}>
              <input
                type="search"
                className={styles.searchInput}
                id="header-search"
                name="q"
                placeholder="Search for products"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoComplete="off"
                aria-autocomplete="list"
                aria-controls="predictive-search-results"
                aria-owns="predictive-search-results"
                aria-haspopup="listbox"
                aria-expanded={searchResults.length > 0}
                spellCheck="false"
              />
              
              {/* Product Type Select */}
              <div className={styles.productTypeSelect}>
                <label className={styles.productTypeLabel} htmlFor="product_types-button">Product type</label>
                <div className={styles.customSelect}>
                  <button 
                    className={styles.customSelectBtn} 
                    type="button" 
                    aria-expanded="false" 
                    aria-haspopup="listbox" 
                    id="product_types-button"
                  >
                    <span className={styles.selectText}>
                      {productTypes.find(type => type.value === selectedProductType)?.label || 'All'}
                    </span>
                    <svg width="20" height="20" viewBox="0 0 24 24" className={styles.selectIcon} role="presentation" focusable="false" aria-hidden="true">
                      <path d="M20 8.5 12.5 16 5 8.5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                    </svg>
                  </button>
                  <ul className={styles.customSelectListbox} role="listbox" tabIndex="-1" aria-hidden="true" hidden>
                    {productTypes.map((type) => (
                      <li 
                        key={type.value}
                        className={styles.customSelectOption} 
                        id={`product_types-opt-${type.value || 'default'}`} 
                        role="option" 
                        data-value={type.value}
                        onClick={() => setSelectedProductType(type.value)}
                        aria-selected={selectedProductType === type.value}
                      >
                        <span className={styles.optionText}>{type.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              
              <input type="hidden" id="product_type_input" name="filter.p.product_type" value={selectedProductType}/>
              
              <button type="button" className={styles.searchReset} hidden>
                <span className={styles.visuallyHidden}>Reset</span>
                <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" fill="none" fillRule="evenodd" strokeLinejoin="round" aria-hidden="true" focusable="false" role="presentation" className={styles.resetIcon}>
                  <path d="M5 19 19 5M5 5l14 14"/>
                </svg>
              </button>
            </div>
          </form>
        </div>

        {/* Icons */}
        <div className={styles.icons}>
          <Link href="/account/login" className={styles.iconLink}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" role="presentation" className={styles.icon}>
              <path d="M12 2a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.429a3.571 3.571 0 1 0 0 7.142 3.571 3.571 0 0 0 0-7.142zm0 10c2.558 0 5.114.471 7.664 1.411A3.571 3.571 0 0 1 22 18.19v3.096c0 .394-.32.714-.714.714H2.714A.714.714 0 0 1 2 21.286V18.19c0-1.495.933-2.833 2.336-3.35 2.55-.94 5.106-1.411 7.664-1.411zm0 1.428c-2.387 0-4.775.44-7.17 1.324a2.143 2.143 0 0 0-1.401 2.01v2.38H20.57v-2.38c0-.898-.56-1.7-1.401-2.01-2.395-.885-4.783-1.324-7.17-1.324z"/>
            </svg>
            <span className={styles.visuallyHidden}>Log in</span>
          </Link>
          <Link href="/cart" className={styles.iconLink} id="cart-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" className={styles.cartIcon} aria-hidden="true" focusable="false" role="presentation">
              <path fill="currentColor" d="M17 18a2 2 0 0 1 2 2 2 2 0 0 1-2 2 2 2 0 0 1-2-2c0-1.11.89-2 2-2M1 2h3.27l.94 2H20a1 1 0 0 1 1 1c0 .17-.05.34-.12.5l-3.58 6.47c-.34.61-1 1.03-1.75 1.03H8.1l-.9 1.63-.03.12a.25.25 0 0 0 .25.25H19v2H7a2 2 0 0 1-2-2c0-.35.09-.68.24-.96l1.36-2.45L3 4H1V2m6 16a2 2 0 0 1 2 2 2 2 0 0 1-2 2 2 2 0 0 1-2-2c0-1.11.89-2 2-2m9-7 2.78-5H6.14l2.36 5H16Z"/>
            </svg>
            <span className={styles.visuallyHidden}>Cart</span>
            <div id="cart-icon-bubble"></div>
          </Link>
        </div>

        {/* Mobile Menu */}
        <div className={styles.mainMenu}>
          <details className={styles.menuDisclosure} open={isMenuOpen}>
            <summary 
              className={styles.menuToggle} 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <span className={styles.menuToggleIcon} aria-hidden="true"></span>
              <span className={styles.visuallyHidden}>Menu</span>
            </summary>
            <div className={styles.menuContent}>
              <nav aria-label="Primary">
                <ul className={styles.mainNav}>
                  {navigationItems.map((item) => (
                    <li key={item.id}>
                      {item.hasDropdown ? (
                        <details className={styles.megaNav}>
                          <summary className={styles.navItemToggle}>
                            <Link 
                              className={styles.navItemPrimary} 
                              href={item.href}
                            >
                              {item.title}
                              <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false" role="presentation" className={styles.dropdownIcon}>
                                <path d="M20 8.5 12.5 16 5 8.5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                              </svg>
                            </Link>
                          </summary>
                          <div className={styles.navChild}>
                            <div className={styles.navChildContainer}>
                              <ul className={styles.childNav}>
                                <li className={styles.mobileBack}>
                                  <button type="button" className={styles.backButton}>
                                    <div className={styles.backButtonContent}>
                                      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" role="presentation" className={styles.backIcon}>
                                        <path d="m6.797 11.625 8.03-8.03 1.06 1.06-6.97 6.97 6.97 6.97-1.06 1.06z"/>
                                      </svg>
                                      Back
                                    </div>
                                  </button>
                                </li>
                                <li className={styles.mobileHeader}>
                                  <Link href={item.href} className={styles.mobileHeaderLink}>
                                    {item.title}
                                  </Link>
                                </li>
                                {item.children?.map((child) => (
                                  <li key={child.id}>
                                    {child.hasSubDropdown ? (
                                      <details className={styles.subNav}>
                                        <summary className={styles.subNavToggle}>
                                          <div className={styles.subNavContent}>
                                            <div className={styles.subNavImage}>
                                              <img 
                                                src={child.image || '//lifeionizers.com/cdn/shop/collections/mxl-15-uc-front_e0570fc2-77ed-4119-89ae-b63f5aa37e4a.jpg?v=1742078424&width=60'} 
                                                className={styles.collectionImage} 
                                                loading="lazy" 
                                                width="60" 
                                                height="" 
                                                alt={child.title}
                                              />
                                            </div>
                                            <Link 
                                              className={styles.subNavLink} 
                                              href={child.href}
                                            >
                                              {child.title}
                                              <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false" role="presentation" className={styles.subDropdownIcon}>
                                                <path d="M20 8.5 12.5 16 5 8.5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                                              </svg>
                                            </Link>
                                          </div>
                                        </summary>
                                        <div className={styles.subNavPanel}>
                                          <ul className={styles.subNavGrid} role="list">
                                            {child.subChildren?.map((subChild) => (
                                              <li key={subChild.id}>
                                                <Link className={styles.grandchildNavItem} href={subChild.href}>
                                                  {subChild.image && (
                                                    <div className={styles.grandchildImage} style={{ paddingTop: '100%' }}>
                                                      <img 
                                                        src={subChild.image} 
                                                        className={styles.grandchildImg} 
                                                        loading="lazy" 
                                                        alt={subChild.title} 
                                                        height="300" 
                                                        width="300"
                                                      />
                                                    </div>
                                                  )}
                                                  {subChild.title}
                                                </Link>
                                              </li>
                                            ))}
                                            <li className={styles.goToLink}>
                                              <Link href={child.href} className={styles.goToButton}>
                                                Go to {child.title}
                                                <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false" role="presentation" className={styles.goToIcon}>
                                                  <path d="m9.693 4.5 7.5 7.5-7.5 7.5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                                                </svg>
                                              </Link>
                                            </li>
                                          </ul>
                                        </div>
                                      </details>
                                    ) : (
                                      <Link className={styles.childNavItem} href={child.href}>
                                        {child.title}
                                      </Link>
                                    )}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </details>
                      ) : (
                        <Link className={styles.navItemPrimary} href={item.href}>
                          {item.title}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </details>
        </div>
      </header>
    </div>
  );
};

export default Header;