'use client';
import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from '@/styles/Header.module.css';

const Header = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [productType, setProductType] = useState('');
    const [isProductTypeOpen, setIsProductTypeOpen] = useState(false);
    
    const searchRef = useRef(null);
    const productTypeRef = useRef(null);

    // Close dropdowns when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (productTypeRef.current && !productTypeRef.current.contains(event.target)) {
                setIsProductTypeOpen(false);
            }
            if (searchRef.current && !searchRef.current.contains(event.target)) {
                setIsSearchOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const toggleDropdown = (dropdownName) => {
        setActiveDropdown(activeDropdown === dropdownName ? null : dropdownName);
    };

    const handleProductTypeSelect = (value) => {
        setProductType(value);
        setIsProductTypeOpen(false);
    };

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        // Handle search logic here
        console.log('Search:', searchQuery, 'Product Type:', productType);
    };

    return (
        <div id="shopify-section-sections--25503181963552__header" className={`shopify-section shopify-section-group-header-group cc-header ${styles.header}`}>
            <store-header className={`header bg-theme-bg text-theme-text ${styles.hasMotion} ${styles.header} ${styles.bg_theme_bg} ${styles.text_theme_text} ${styles.has_motion}`} data-is-sticky="true" style={{'--header-transition-speed': '300ms'}}>
                <header className={`header__grid header__grid--left-logo container flex flex-wrap items-center ${styles.header__grid}`}>
                    
                    <div className={`header__logo logo flex js-closes-menu ${styles.header__logo}`}>
                        <h1 className={`logo__h1 m-0 ${styles.logo__h1}`}>
                            <Link className={`logo__link inline-block ${styles.logo__link}`} href="/">
                                <span className="flex" style={{maxWidth: '300px'}}>
                                    <img src="//lifeionizers.com/cdn/shop/files/Ionizer_Logo.png?v=1729125043&width=300" style={{objectPosition: '50.0% 50.0%'}} loading="eager" width="300" height="42" alt="Life Ionizer"/>
                                </span>
                            </Link>
                        </h1>
                    </div>
                    
                    <div className={`header__search ${styles.relative} js-closes-menu ${styles.header__search}`} ref={searchRef}>
                        <predictive-search className="block" data-loading-text="Loading...">
                            <form className={`search ${styles.relative} search--speech search--product-types ${styles.search}`} role="search" action="/search" method="get" onSubmit={handleSearchSubmit}>
                                <label className="label visually-hidden" htmlFor="header-search">Search</label>
                                <search-form className={`search__form block ${styles.search__form}`}>
                                    <input type="hidden" name="options[prefix]" value="last"/>
                                    <input 
                                        type="search" 
                                        className={`search__input w-full input js-search-input ${styles.search__input}`} 
                                        id="header-search" 
                                        name="q" 
                                        placeholder="Search for products" 
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        onFocus={() => setIsSearchOpen(true)}
                                        role="combobox" 
                                        autoComplete="off" 
                                        ariaAutoComplete="list" 
                                        ariaControls="predictive-search-results" 
                                        ariaOwns="predictive-search-results" 
                                        ariaHaspopup="listbox"
                                        ariaExpanded={isSearchOpen}
                                        aria-controls="predictive-search-results"
                                        spellCheck="false"
                                    />
                                    <custom-select id="product_types" className={`search__product-types absolute left-0 top-0 bottom-0 js-search-product-types ${styles.search__productTypes}`} ref={productTypeRef}>
                                        <label className={`label visually-hidden ${styles.no_js_hidden}`} htmlFor="product_types-button">Product type</label>
                                        <div className={`${styles.relative} w-full ${styles.no_js_hidden} ${styles.customSelect}`}>
                                            <button 
                                                className={`input items-center ${styles.customSelect__btn}`} 
                                                type="button" 
                                                ariaExpanded={isProductTypeOpen}
                                                ariaHaspopup="listbox" 
                                                id="product_types-button"
                                                onClick={() => setIsProductTypeOpen(!isProductTypeOpen)}
                                            >
                                                <span className="text-start">{productType || 'All'}</span>
                                                <svg width="20" height="20" viewBox="0 0 24 24" className={`${styles.icon}`} role="presentation" focusable="false" aria-hidden="true">
                                                    <path d="M20 8.5 12.5 16 5 8.5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                                                </svg>
                                            </button>
                                            <ul className={`absolute ${isProductTypeOpen ? styles.visible : styles.invisible} ${styles.customSelect__listbox}`} role="listbox" tabIndex="-1" aria-hidden={!isProductTypeOpen}>
                                                <li className={`js-option ${styles.customSelect__option}`} id="product_types-opt-default" role="option" data-value="" onClick={() => handleProductTypeSelect('')} aria-selected={productType === ''}>
                                                    <span className="pointer-events-none">All</span>
                                                </li>
                                                <li className={`flex items-center js-option ${styles.customSelect__option}`} id="product_types-opt-0" role="option" data-value="water ionizer" onClick={() => handleProductTypeSelect('water ionizer')} aria-selected={productType === 'water ionizer'}>
                                                    <span className="pointer-events-none">water ionizer</span>
                                                </li>
                                            </ul>
                                        </div>
                                    </custom-select>
                                    <input type="hidden" id="product_type_input" name="filter.p.product_type" value={productType}/>
                                    <button type="button" className={`search__reset text-current vertical-center absolute focus-inset js-search-reset ${styles.search__reset}`} hidden>
                                        <span className="visually-hidden">Reset</span>
                                        <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" fill="none" fillRule="evenodd" strokeLinejoin="round" aria-hidden="true" focusable="false" role="presentation" className={`${styles.icon}`}>
                                            <path d="M5 19 19 5M5 5l14 14"/>
                                        </svg>
                                    </button>
                                </search-form>
                                <div className="js-search-results" tabIndex="-1" data-predictive-search></div>
                                <span className="js-search-status visually-hidden" role="status" aria-hidden="true"></span>
                            </form>
                            <div className={`overlay fixed top-0 right-0 bottom-0 left-0 js-search-overlay ${styles.overlay}`}></div>
                        </predictive-search>
                    </div>
                    
                    <div className={`header__icons flex justify-end mis-auto js-closes-menu ${styles.header__icons}`}>
                        <Link className={`text-current ${styles.header__icon}`} href="/account/login">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" role="presentation" className={`${styles.icon}`}>
                                <path d="M12 2a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.429a3.571 3.571 0 1 0 0 7.142 3.571 3.571 0 0 0 0-7.142zm0 10c2.558 0 5.114.471 7.664 1.411A3.571 3.571 0 0 1 22 18.19v3.096c0 .394-.32.714-.714.714H2.714A.714.714 0 0 1 2 21.286V18.19c0-1.495.933-2.833 2.336-3.35 2.55-.94 5.106-1.411 7.664-1.411zm0 1.428c-2.387 0-4.775.44-7.17 1.324a2.143 2.143 0 0 0-1.401 2.01v2.38H20.57v-2.38c0-.898-.56-1.7-1.401-2.01-2.395-.885-4.783-1.324-7.17-1.324z"/>
                            </svg>
                            <span className="visually-hidden">Log in</span>
                        </Link>
                        <a className={`${styles.relative} text-current ${styles.header__icon}`} id="cart-icon" href="/cart" data-no-instant>
                            <svg width="24" height="24" viewBox="0 0 24 24" className={`icon--cart ${styles.icon}`} aria-hidden="true" focusable="false" role="presentation">
                                <path fill="currentColor" d="M17 18a2 2 0 0 1 2 2 2 2 0 0 1-2 2 2 2 0 0 1-2-2c0-1.11.89-2 2-2M1 2h3.27l.94 2H20a1 1 0 0 1 1 1c0 .17-.05.34-.12.5l-3.58 6.47c-.34.61-1 1.03-1.75 1.03H8.1l-.9 1.63-.03.12a.25.25 0 0 0 .25.25H19v2H7a2 2 0 0 1-2-2c0-.35.09-.68.24-.96l1.36-2.45L3 4H1V2m6 16a2 2 0 0 1 2 2 2 2 0 0 1-2 2 2 2 0 0 1-2-2c0-1.11.89-2 2-2m9-7 2.78-5H6.14l2.36 5H16Z"/>
                            </svg>
                            <span className="visually-hidden">Cart</span>
                            <div id={`${styles.cart_icon_bubble}`}></div>
                        </a>
                    </div>
                    
                    <main-menu className={`main-menu ${styles.mainMenu}`} data-menu-sensitivity="200">
                        <details className={`main-menu__disclosure ${styles.hasMotion} ${styles.mainMenu__disclosure}`} open={!isMobileMenuOpen}>
                            <summary className={`md:hidden ${styles.mainMenu__toggle}`} onClick={(e) => { e.preventDefault(); toggleMobileMenu(); }}>
                                <span className={`${styles.mainMenu__toggle_icon} ${styles.mainMenu__toggleIcon}`} aria-hidden="true"></span>
                                <span className="visually-hidden">Menu</span>
                            </summary>
                            <div className={`${styles.hasMotion} ${styles.justify_between} ${styles.mainMenu__content} ${isMobileMenuOpen ? 'open' : 'closed'}`}>
                                <nav aria-label="Primary">
                                    <ul className={`${styles.mainNav}`}>
                                        <li>
                                            <Link className={`${styles.is_active} ${styles.mainNav__item} ${styles.mainNav__itemPrimary}`} href="/" ariaCurrent="page">Home</Link>
                                        </li>
                                        <li>
                                            <details className="js-mega-nav">
                                                <summary className={`${styles.mainNav__item__toggle} ${styles.relative} js-nav-hover js-toggle ${styles.mainNav__itemToggle} ${styles.jsNavHover}`} onClick={(e) => { e.preventDefault(); toggleDropdown('water-systems'); }}>
                                                    <Link className={`${styles.mainNav__item} ${styles.mainNav__itemPrimary} ${styles.mainNav__itemContent}`} href="/collections/life-ionizer">
                                                        Water Systems
                                                        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" focusable="false" role="presentation" className={`${styles.icon}`}>
                                                            <path d="M20 8.5 12.5 16 5 8.5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                                                        </svg>
                                                    </Link>
                                                </summary>
                                                <div className={`mega-nav mega-nav--sidebar ${styles.hasMotion} ${styles.mainNav__child} ${styles.megaNav} ${styles.megaNavSidebar} ${activeDropdown === 'water-systems' ? 'open' : 'closed'}`}>
                                                    <div className="container">
                                                        <ul className={`child-nav ${styles.childNav}`}>
                                                            <li className="md:hidden">
                                                                <button type="button" className={`${styles.mainNav__item__back} ${styles.relative} js-back ${styles.mainNav__item} ${styles.mainNav__itemBack}`} onClick={() => setActiveDropdown(null)}>
                                                                    <div className={` text-start ${styles.mainNav__itemContent}`}>
                                                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" role="presentation" className={`${styles.icon}`}>
                                                                            <path d="m6.797 11.625 8.03-8.03 1.06 1.06-6.97 6.97 6.97 6.97-1.06 1.06z"/>
                                                                        </svg>
                                                                        Back
                                                                    </div>
                                                                </button>
                                                            </li>
                                                            <li className="md:hidden">
                                                                <Link href="/collections/life-ionizer" className={`large-text main-nav__item-header ${styles.mainNav__item} ${styles.childNav__item}`}>Water Systems</Link>
                                                            </li>
                                                            <li>
                                                                <nav-menu className="js-mega-nav">
                                                                    <details open>
                                                                        <summary className={`child-nav__item--toggle ${styles.mainNav__item__toggle} ${styles.relative} js-no-toggle-md js-sidebar-hover is-visible ${styles.childNav__itemToggle} ${styles.mainNav__itemToggle}`}>
                                                                            <div className={` child-nav__collection-image w-full ${styles.mainNav__itemContent} ${styles.childNav__collectionImage}`}>
                                                                                <div className={`${styles.mainNav__collection_image} ${styles.mainNav__collectionImageCircle} ${styles.mainNav__collection_image__flex} ${styles.mainNav__collection_image__standard} media ${styles.relative} ${styles.mainNav__collectionImage}`}>
                                                                                    <img src="//lifeionizers.com/cdn/shop/collections/mxl-15-uc-front_e0570fc2-77ed-4119-89ae-b63f5aa37e4a.jpg?v=1742078424&width=60" className="img-fit" loading="lazy" width="60" height="" alt="Ionizer MXL Series"/>
                                                                                </div>
                                                                                <a className={` ${styles.childNav__item} ${styles.mainNav__item} ${styles.mainNav__itemContent}`} href="/collections/life-water-ionizer-mxl-series" data-no-instant>
                                                                                    Ionizer MXL Series
                                                                                    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false" role="presentation" className={`${styles.icon}`}>
                                                                                        <path d="M20 8.5 12.5 16 5 8.5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                                                                                    </svg>
                                                                                </a>
                                                                            </div>
                                                                        </summary>
                                                                        <div className="disclosure__panel ${styles.hasMotion}">
                                                                            <ul className={`${styles.mainNav__grandchild} ${styles.hasMotion} ${styles.mainNav__grandchild_grid} grid grid-cols-2 gap-theme md:grid md:nav-gap-x-8 md:nav-gap-y-4 md:nav-grid-cols-4 ${styles.mainNav__grandchild} ${styles.mainNav__grandchildGrid}`} role="list">
                                                                                <li>
                                                                                    <Link className={`grand ${styles.relative} ${styles.grandchildNav__item} ${styles.mainNav__item}`} href="/products/life-water-ionizer-mxl-5">
                                                                                        <div className={`media ${styles.relative} mb-2 w-full grandchild-nav__image ${styles.grandchildNav__image}`} style={{paddingTop: '100%'}}>
                                                                                            <Image src="https://lifeionizers.com/cdn/shop/files/MXL-5_02.png?crop=center&height=300&v=1741812519&width=300" className="img-fit" loading="lazy" alt="Life Water Ionizer MXL-5" height="300" width="300"/>
                                                                                        </div>
                                                                                        Life Water Ionizer MXL-5
                                                                                    </Link>
                                                                                </li>
                                                                                <li>
                                                                                    <Link className={`grand${styles.relative} ${styles.grandchildNav__item} ${styles.mainNav__item}`} href="/products/life-water-ionizer-mxl-7">
                                                                                        <div className={`media ${styles.relative} mb-2 w-full grandchild-nav__image ${styles.grandchildNav__image}`} style={{paddingTop: '100%'}}>
                                                                                            <Image src="https://lifeionizers.com/cdn/shop/files/MXL-7_02.png?crop=center&height=300&v=1741639916&width=300" className="img-fit" loading="lazy" alt="Life Water Ionizer MXL-7" height="300" width="300"/>
                                                                                        </div>
                                                                                        Life Water Ionizer MXL-7
                                                                                    </Link>
                                                                                </li>
                                                                                <li>
                                                                                    <Link className={`grand${styles.relative} ${styles.grandchildNav__item} ${styles.mainNav__item}`} href="/products/life-ionizer-mxl-9">
                                                                                        <div className={`media ${styles.relative} mb-2 w-full grandchild-nav__image ${styles.grandchildNav__image}`} style={{paddingTop: '100%'}}>
                                                                                            <Image src="https://lifeionizers.com/cdn/shop/files/MXL-9_02.png?crop=center&height=300&v=1741812898&width=300" className="img-fit" loading="lazy" alt="Life Water Ionizer MXL-9" height="300" width="300"/>
                                                                                        </div>
                                                                                        Life Water Ionizer MXL-9
                                                                                    </Link>
                                                                                </li>
                                                                                <li>
                                                                                    <Link className={`grand${styles.relative} ${styles.grandchildNav__item} ${styles.mainNav__item}`} href="/products/life-ionizer-mxl-11">
                                                                                        <div className={`media ${styles.relative} mb-2 w-full grandchild-nav__image ${styles.grandchildNav__image}`} style={{paddingTop: '100%'}}>
                                                                                            <Image src="https://lifeionizers.com/cdn/shop/files/MXL-11_02.png?crop=center&height=300&v=1741812957&width=300" className="img-fit" loading="lazy" alt="Life Water Ionizer MXL-11 " height="300" width="300"/>
                                                                                        </div>
                                                                                        Life Water Ionizer MXL-11 
                                                                                    </Link>
                                                                                </li>
                                                                                <li>
                                                                                    <Link className={`grand${styles.relative} ${styles.grandchildNav__item} ${styles.mainNav__item}`} href="/products/life-ionizer-mxl-13">
                                                                                        <div className={`media ${styles.relative} mb-2 w-full grandchild-nav__image ${styles.grandchildNav__image}`} style={{paddingTop: '100%'}}>
                                                                                            <Image src="https://lifeionizers.com/cdn/shop/files/MXL-13_02.png?crop=center&height=300&v=1741709229&width=300" className="img-fit" loading="lazy" alt="Life Water Ionizer MXL-13" height="300" width="300"/>
                                                                                        </div>
                                                                                        Life Water Ionizer MXL-13
                                                                                    </Link>
                                                                                </li>
                                                                                <li>
                                                                                    <Link className={`grand${styles.relative} ${styles.grandchildNav__item} ${styles.mainNav__item}`} href="/products/life-ionizer-mxl-15-undercounter">
                                                                                        <div className={`media ${styles.relative} mb-2 w-full grandchild-nav__image ${styles.grandchildNav__image}`} style={{paddingTop: '100%'}}>
                                                                                            <Image src="https://lifeionizers.com/cdn/shop/files/MXL-15_Undercounter.png?crop=center&height=300&v=1741812375&width=300" className="img-fit" loading="lazy" alt="Life Water Ionizer MXL-15" height="300" width="300"/>
                                                                                        </div>
                                                                                        Life Water Ionizer MXL-15
                                                                                    </Link>
                                                                                </li>
                                                                                <li className="col-start-1 col-end-3">
                                                                                    <a href="/collections/life-water-ionizer-mxl-series" className={`main-nav__item--go ${styles.mainNav__itemGo}`}>
                                                                                        Go to Ionizer MXL Series
                                                                                        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false" role="presentation" className={`${styles.icon}`}>
                                                                                            <path d="m9.693 4.5 7.5 7.5-7.5 7.5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                                                                                        </svg>
                                                                                    </a>
                                                                                </li>
                                                                            </ul>
                                                                        </div>
                                                                    </details>
                                                                </nav-menu>
                                                            </li>
                                                        </ul>
                                                    </div>
                                                </div>
                                            </details>
                                        </li>
                                        <li>
                                            <details className="js-mega-nav">
                                                <summary className={`${styles.mainNav__item__toggle} ${styles.relative} js-toggle ${styles.mainNav__itemToggle}  ${styles.jsNavHover}`} onClick={(e) => { e.preventDefault(); toggleDropdown('filters'); }}>
                                                    <a className={` ${styles.mainNav__item} ${styles.mainNav__itemPrimary} ${styles.mainNav__itemContent}`} href="#">
                                                        Ionizer Filters
                                                        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false" role="presentation" className={`${styles.icon}`}>
                                                            <path d="M20 8.5 12.5 16 5 8.5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                                                        </svg>
                                                    </a>
                                                </summary>
                                                <div className={`mega-nav mega-nav--columns ${styles.hasMotion} ${styles.mainNav__child} ${styles.megaNav} ${styles.megaNavColumns} ${activeDropdown === 'filters' ? 'open' : 'closed'}`}>
                                                    <div className="container">
                                                        <ul className={`child-nav md:grid md:nav-gap-x-16 md:nav-gap-y-4 md:grid-cols-3 lg:grid-cols-4 ${styles.childNav}`}>
                                                            <li className="md:hidden">
                                                                <button type="button" className={`${styles.mainNav__item__back} ${styles.relative} js-back ${styles.mainNav__item} ${styles.mainNav__itemBack}`} onClick={() => setActiveDropdown(null)}>
                                                                    <div className={` text-start ${styles.mainNav__itemContent}`}>
                                                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" role="presentation" className={`${styles.icon}`}>
                                                                            <path d="m6.797 11.625 8.03-8.03 1.06 1.06-6.97 6.97 6.97 6.97-1.06 1.06z"/>
                                                                        </svg>
                                                                        Back
                                                                    </div>
                                                                </button>
                                                            </li>
                                                            <li className="md:hidden">
                                                                <a href="#" className={`large-text main-nav__item-header ${styles.mainNav__item} ${styles.childNav__item}`}>Ionizer Filters</a>
                                                            </li>
                                                            <li>
                                                                <nav-menu className="js-mega-nav">
                                                                    <details open>
                                                                        <summary className={`child-nav__item--toggle ${styles.mainNav__item__toggle} ${styles.relative} js-no-toggle-md ${styles.childNav__itemToggle} ${styles.mainNav__itemToggle}`}>
                                                                            <div className={` child-nav__collection-image w-full ${styles.mainNav__itemContent} ${styles.childNav__collectionImage}`}>
                                                                                <div className={`${styles.mainNav__collection_image} ${styles.mainNav__collectionImageCircle} ${styles.mainNav__collection_image__flex} ${styles.mainNav__collection_image__standard} media ${styles.relative} ${styles.mainNav__collectionImage}`}>
                                                                                    <img src="//lifeionizers.com/cdn/shop/collections/MX_MXL_Filter1.jpg?v=1741206900&width=60" className="img-fit" loading="lazy" width="60" height="" alt="M/MX/MXL Filter"/>
                                                                                </div>
                                                                                <a className={` ${styles.childNav__item} ${styles.mainNav__item} ${styles.mainNav__itemContent}`} href="/collections/life-ionizer-m-mx-mxl-series" data-no-instant>
                                                                                    M/MX/MXL Filter
                                                                                    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false" role="presentation" className={`${styles.icon}`}>
                                                                                        <path d="M20 8.5 12.5 16 5 8.5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                                                                                    </svg>
                                                                                </a>
                                                                            </div>
                                                                        </summary>
                                                                        <div className="disclosure__panel ${styles.hasMotion}">
                                                                            <ul className={`${styles.hasMotion} ${styles.mainNav__grandchild}`} role="list">
                                                                                <li>
                                                                                    <Link className={`grand${styles.relative} ${styles.grandchildNav__item} ${styles.mainNav__item}`} href="/products/life-mxl-internal-replacement-filter">MXL Internal Replacement Filter 1</Link>
                                                                                </li>
                                                                                <li>
                                                                                    <Link className={`grand${styles.relative} ${styles.grandchildNav__item} ${styles.mainNav__item}`} href="/products/mxl-internal-replacement-filter">MXL Internal Replacement Filter 2</Link>
                                                                                </li>
                                                                                <li>
                                                                                    <Link className={`grand${styles.relative} ${styles.grandchildNav__item} ${styles.mainNav__item}`} href="/products/life-ionizers-mx-next-gen-x-filter-2017">Ionizers MX  Next Gen Filter 1</Link>
                                                                                </li>
                                                                                <li>
                                                                                    <a className={`grand${styles.relative} ${styles.grandchildNav__item} ${styles.mainNav__item}`} href="/search">Ionizers MX Next Gen Filter 2</a>
                                                                                </li>
                                                                                <li className="col-start-1 col-end-3">
                                                                                    <a href="/collections/life-ionizer-m-mx-mxl-series" className={`${styles.mainNav__itemGo}`}>
                                                                                        Go to M/MX/MXL Filter
                                                                                        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false" role="presentation" className={`${styles.icon}`}>
                                                                                            <path d="m9.693 4.5 7.5 7.5-7.5 7.5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                                                                                        </svg>
                                                                                    </a>
                                                                                </li>
                                                                            </ul>
                                                                        </div>
                                                                    </details>
                                                                </nav-menu>
                                                            </li>
                                                        </ul>
                                                    </div>
                                                </div>
                                            </details>
                                        </li>
                                        <li>
                                            <details>
                                                <summary className={`${styles.mainNav__item__toggle} ${styles.relative} js-toggle ${styles.mainNav__itemToggle} ${styles.jsNavHover}`} onClick={(e) => { e.preventDefault(); toggleDropdown('comparison'); }}>
                                                    <a className={` ${styles.mainNav__item} ${styles.mainNav__itemPrimary} ${styles.mainNav__itemContent}`} href="/pages/comparison">
                                                        Comparison
                                                        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false" role="presentation" className={`${styles.icon}`}>
                                                            <path d="M20 8.5 12.5 16 5 8.5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                                                        </svg>
                                                    </a>
                                                </summary>
                                                <div className={`${styles.hasMotion} ${styles.mainNav__child} ${activeDropdown === 'comparison' ? 'open' : 'closed'}`}>
                                                    <ul className={`child-nav child-nav--dropdown ${styles.childNav} ${styles.childNavDropdown}`}>
                                                        <li className="md:hidden">
                                                            <button type="button" className={`${styles.mainNav__item__back} ${styles.relative} js-back ${styles.mainNav__item} ${styles.mainNav__itemBack}`} onClick={() => setActiveDropdown(null)}>
                                                                <div className={` text-start ${styles.mainNav__itemContent}`}>
                                                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" role="presentation" className={`${styles.icon}`}>
                                                                        <path d="m6.797 11.625 8.03-8.03 1.06 1.06-6.97 6.97 6.97 6.97-1.06 1.06z"/>
                                                                    </svg>
                                                                    Back
                                                                </div>
                                                            </button>
                                                        </li>
                                                        <li className="md:hidden">
                                                            <a href="/pages/comparison" className={`large-text main-nav__item-header ${styles.mainNav__item} ${styles.childNav__item}`}>Comparison</a>
                                                        </li>
                                                        <li>
                                                            <a className={`${styles.mainNav__item} ${styles.childNav__item}`} href="/pages/compare-life-ionizers-enagic%C2%AE-ionways-jupiter">Compare Life Ionizers, Enagic® &amp;Ionways/Jupiter</a>
                                                        </li>
                                                        <li>
                                                            <a className={`${styles.mainNav__item} ${styles.childNav__item}`} href="/pages/life-ionizer-vs-other-top-brand-water-ionizers">Life Ionizers vs Top Brands</a>
                                                        </li>
                                                        <li>
                                                            <a className={`${styles.mainNav__item} ${styles.childNav__item}`} href="/pages/life-ionizers-vs-kangen">Life vs Kangen</a>
                                                        </li>
                                                        <li>
                                                            <a className={`${styles.mainNav__item} ${styles.childNav__item}`} href="/pages/ionizer-comparison-video">Comparision Videos</a>
                                                        </li>
                                                    </ul>
                                                </div>
                                            </details>
                                        </li>
                                        <li>
                                            <details>
                                                <summary className={`${styles.mainNav__item__toggle} ${styles.relative} js-toggle ${styles.mainNav__itemToggle} ${styles.jsNavHover}`} onClick={(e) => { e.preventDefault(); toggleDropdown('learn'); }}>
                                                    <a className={` ${styles.mainNav__item} ${styles.mainNav__itemPrimary} ${styles.mainNav__itemContent}`} href="#">
                                                        Learn
                                                        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false" role="presentation" className={`${styles.icon}`}>
                                                            <path d="M20 8.5 12.5 16 5 8.5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                                                        </svg>
                                                    </a>
                                                </summary>
                                                <div className={`${styles.hasMotion} ${styles.mainNav__child} ${activeDropdown === 'learn' ? 'open' : 'closed'}`}>
                                                    <ul className={`child-nav child-nav--dropdown ${styles.childNav} ${styles.childNavDropdown}`}>
                                                        <li className="md:hidden">
                                                            <button type="button" className={`${styles.mainNav__item__back} ${styles.relative} js-back ${styles.mainNav__item} ${styles.mainNav__itemBack}`} onClick={() => setActiveDropdown(null)}>
                                                                <div className={` text-start ${styles.mainNav__itemContent}`}>
                                                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" role="presentation" className={`${styles.icon}`}>
                                                                        <path d="m6.797 11.625 8.03-8.03 1.06 1.06-6.97 6.97 6.97 6.97-1.06 1.06z"/>
                                                                    </svg>
                                                                    Back
                                                                </div>
                                                            </button>
                                                        </li>
                                                        <li className="md:hidden">
                                                            <a href="#" className={`large-text main-nav__item-header ${styles.mainNav__item} ${styles.childNav__item}`}>Learn</a>
                                                        </li>
                                                        <li>
                                                            <a className={`${styles.mainNav__item} ${styles.childNav__item}`} href="/pages/videos">Videos</a>
                                                        </li>
                                                        <li>
                                                            <Link className={`${styles.mainNav__item} ${styles.childNav__item}`} href="/blogs/news">Blog</Link>
                                                        </li>
                                                        <li>
                                                            <Link className={`${styles.mainNav__item} ${styles.childNav__item}`} href="/" ariaCurrent="page">Studies</Link>
                                                        </li>
                                                        <li>
                                                            <a className={`${styles.mainNav__item} ${styles.childNav__item}`} href="/pages/support">Support</a>
                                                        </li>
                                                        <li>
                                                            <a className={`${styles.mainNav__item} ${styles.childNav__item}`} href="/pages/free-water-report">Free Water Report</a>
                                                        </li>
                                                    </ul>
                                                </div>
                                            </details>
                                        </li>
                                        <li>
                                            <details>
                                                <summary className={`${styles.mainNav__item__toggle} ${styles.relative} js-toggle ${styles.mainNav__itemToggle} ${styles.jsNavHover}`} onClick={(e) => { e.preventDefault(); toggleDropdown('testimonials'); }}>
                                                    <a className={` ${styles.mainNav__item} ${styles.mainNav__itemPrimary} ${styles.mainNav__itemContent}`} href="/pages/testimonials">
                                                        Testimonials
                                                        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false" role="presentation" className={`${styles.icon}`}>
                                                            <path d="M20 8.5 12.5 16 5 8.5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                                                        </svg>
                                                    </a>
                                                </summary>
                                                <div className={`${styles.hasMotion} ${styles.mainNav__child} ${activeDropdown === 'testimonials' ? 'open' : 'closed'}`}>
                                                    <ul className={`child-nav child-nav--dropdown ${styles.childNav} ${styles.childNavDropdown}`}>
                                                        <li className="md:hidden">
                                                            <button type="button" className={`${styles.mainNav__item__back} ${styles.relative} js-back ${styles.mainNav__item} ${styles.mainNav__itemBack}`} onClick={() => setActiveDropdown(null)}>
                                                                <div className={` text-start ${styles.mainNav__itemContent}`}>
                                                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" role="presentation" className={`${styles.icon}`}>
                                                                        <path d="m6.797 11.625 8.03-8.03 1.06 1.06-6.97 6.97 6.97 6.97-1.06 1.06z"/>
                                                                    </svg>
                                                                    Back
                                                                </div>
                                                            </button>
                                                        </li>
                                                        <li className="md:hidden">
                                                            <a href="/pages/testimonials" className={`large-text main-nav__item-header ${styles.mainNav__item} ${styles.childNav__item}`}>Testimonials</a>
                                                        </li>
                                                        <li>
                                                            <a className={`${styles.mainNav__item} ${styles.childNav__item}`} href="/pages/satisfied-customer-reviews">Satisfied Customers</a>
                                                        </li>
                                                        <li>
                                                            <a className={`${styles.mainNav__item} ${styles.childNav__item}`} href="/pages/health-care-reviews">Health Care Professionals</a>
                                                        </li>
                                                        <li>
                                                            <a className={`${styles.mainNav__item} ${styles.childNav__item}`} href="/pages/actors-musician-reviews">Actors &amp;Musician</a>
                                                        </li>
                                                        <li>
                                                            <a className={`${styles.mainNav__item} ${styles.childNav__item}`} href="/pages/athlete-reviews">Professional Athletes</a>
                                                        </li>
                                                    </ul>
                                                </div>
                                            </details>
                                        </li>
                                        <li>
                                            <a className={`${styles.mainNav__item} ${styles.mainNav__itemPrimary}`} href="/pages/finance">Finance</a>
                                        </li>
                                        <li>
                                            <details>
                                                <summary className={`${styles.mainNav__item__toggle} ${styles.relative} js-toggle ${styles.mainNav__itemToggle} ${styles.jsNavHover}`} onClick={(e) => { e.preventDefault(); toggleDropdown('about'); }}>
                                                    <a className={` ${styles.mainNav__item} ${styles.mainNav__itemPrimary} ${styles.mainNav__itemContent}`} href="/pages/about">
                                                        About Us
                                                        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false" role="presentation" className={`${styles.icon}`}>
                                                            <path d="M20 8.5 12.5 16 5 8.5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                                                        </svg>
                                                    </a>
                                                </summary>
                                                <div className={`${styles.hasMotion} ${styles.mainNav__child} ${activeDropdown === 'about' ? 'open' : 'closed'}`}>
                                                    <ul className={`child-nav child-nav--dropdown ${styles.childNav} ${styles.childNavDropdown}`}>
                                                        <li className="md:hidden">
                                                            <button type="button" className={`${styles.mainNav__item__back} ${styles.relative} js-back ${styles.mainNav__item} ${styles.mainNav__itemBack}`} onClick={() => setActiveDropdown(null)}>
                                                                <div className={` text-start ${styles.mainNav__itemContent}`}>
                                                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" role="presentation" className={`${styles.icon}`}>
                                                                        <path d="m6.797 11.625 8.03-8.03 1.06 1.06-6.97 6.97 6.97 6.97-1.06 1.06z"/>
                                                                    </svg>
                                                                    Back
                                                                </div>
                                                            </button>
                                                        </li>
                                                        <li className="md:hidden">
                                                            <a href="/pages/about" className={`large-text main-nav__item-header ${styles.mainNav__item} ${styles.childNav__item}`}>About Us</a>
                                                        </li>
                                                        <li>
                                                            <a className={`${styles.mainNav__item} ${styles.childNav__item}`} href="/pages/contact">Contact</a>
                                                        </li>
                                                    </ul>
                                                </div>
                                            </details>
                                        </li>
                                        <li>
                                            <details>
                                                <summary className={`${styles.mainNav__item__toggle} ${styles.relative} js-toggle ${styles.mainNav__itemToggle} ${styles.jsNavHover}`} onClick={(e) => { e.preventDefault(); toggleDropdown('support'); }}>
                                                    <a className={` ${styles.mainNav__item} ${styles.mainNav__itemPrimary} ${styles.mainNav__itemContent}`} href="/pages/support">
                                                        Support
                                                        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false" role="presentation" className={`${styles.icon}`}>
                                                            <path d="M20 8.5 12.5 16 5 8.5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                                                        </svg>
                                                    </a>
                                                </summary>
                                                <div className={`${styles.hasMotion} ${styles.mainNav__child} ${activeDropdown === 'support' ? 'open' : 'closed'}`}>
                                                    <ul className={`child-nav child-nav--dropdown ${styles.childNav} ${styles.childNavDropdown}`}>
                                                        <li className="md:hidden">
                                                            <button type="button" className={`${styles.mainNav__item__back} ${styles.relative} js-back ${styles.mainNav__item} ${styles.mainNav__itemBack}`} onClick={() => setActiveDropdown(null)}>
                                                                <div className={` text-start ${styles.mainNav__itemContent}`}>
                                                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" role="presentation" className={`${styles.icon}`}>
                                                                        <path d="m6.797 11.625 8.03-8.03 1.06 1.06-6.97 6.97 6.97 6.97-1.06 1.06z"/>
                                                                    </svg>
                                                                    Back
                                                                </div>
                                                            </button>
                                                        </li>
                                                        <li className="md:hidden">
                                                            <a href="/pages/support" className={`large-text main-nav__item-header ${styles.mainNav__item} ${styles.childNav__item}`}>Support</a>
                                                        </li>
                                                        <li>
                                                            <a className={`${styles.mainNav__item} ${styles.childNav__item}`} href="/pages/faq">Faq</a>
                                                        </li>
                                                        <li>
                                                            <a className={`${styles.mainNav__item} ${styles.childNav__item}`} href="/pages/glossary">Glossary</a>
                                                        </li>
                                                        <li>
                                                            <a className={`${styles.mainNav__item} ${styles.childNav__item}`} href="/pages/certification">Certification</a>
                                                        </li>
                                                        <li>
                                                            <a className={`${styles.mainNav__item} ${styles.childNav__item}`} href="/pages/our-company">Our Company</a>
                                                        </li>
                                                        <li>
                                                            <a className={`${styles.mainNav__item} ${styles.childNav__item}`} href="/pages/water-facts">Water FACTS</a>
                                                        </li>
                                                        <li>
                                                            <a className={`${styles.mainNav__item} ${styles.childNav__item}`} href="/pages/business-opportunities">Business Opportunities</a>
                                                        </li>
                                                    </ul>
                                                </div>
                                            </details>
                                        </li>
                                    </ul>
                                </nav>
                            </div>
                        </details>
                    </main-menu>
                </header>
            </store-header>
            
            <script type="application/ldjson">
                {JSON.stringify({
                    "@context": "http://schema.org",
                    "@type": "Organization",
                    "name": "Life Ionizers™ ",
                    "logo": "https://lifeionizers.com/cdn/shop/files/Ionizer_Logo.png?v=1729125043&width=300",
                    "sameAs": [
                        "https://www.facebook.com/LifeIonizers/",
                        "https://www.youtube.com/channel/UCxX8o4nyVvgof_XPtHCPb5Q",
                        "https://www.instagram.com/lifeionizer/?igsh=NGpyaXNqNWNqdnVj",
                        "https://www.pinterest.com/lifeionizers/",
                        "https://twitter.com/life_ionizers?lang=en"
                    ],
                    "url": "https://lifeionizers.com"
                })}
            </script>
            <script type="application/ldjson">
                {JSON.stringify({
                    "@context": "http://schema.org",
                    "@type": "WebSite",
                    "name": "Life Ionizers™ ",
                    "url": "https://lifeionizers.com",
                    "potentialAction": {
                        "@type": "SearchAction",
                        "target": "https://lifeionizers.com/search?q={search_term_string}",
                        "query-input": "required name=search_term_string"
                    }
                })}
            </script>
        </div>
    );
};

export default Header;