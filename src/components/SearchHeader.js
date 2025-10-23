'use client';

import { useState, useEffect, useRef } from 'react';

const SearchHeader = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProductType, setSelectedProductType] = useState('');
  const [isProductTypeOpen, setIsProductTypeOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isVoiceSearchSupported, setIsVoiceSearchSupported] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const searchInputRef = useRef(null);
  const productTypeRef = useRef(null);
  const searchResultsRef = useRef(null);
  const recognitionRef = useRef(null);

  const productTypes = [
    { value: '', label: 'All' },
    { value: 'water ionizer', label: 'water ionizer' },
    { value: 'filters', label: 'filters' },
    { value: 'accessories', label: 'accessories' },
    { value: 'parts', label: 'parts' }
  ];

  const placeholderTexts = [
    'Search for products',
    'Search for articles', 
    'Search for collections'
  ];

  const [currentPlaceholder, setCurrentPlaceholder] = useState(placeholderTexts[0]);

  // Check for voice search support
  useEffect(() => {
    if (typeof window !== 'undefined' && 'webkitSpeechRecognition' in window) {
      setIsVoiceSearchSupported(true);
      recognitionRef.current = new window.webkitSpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setSearchQuery(transcript);
        setIsListening(false);
        handleSearch(transcript);
      };

      recognitionRef.current.onerror = () => {
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  }, []);

  // Animated placeholder text
  useEffect(() => {
    let currentIndex = 0;
    let isDeleting = false;
    let currentText = '';
    let typeSpeed = 100;
    let deleteSpeed = 60;
    let delayAfterDeleting = 500;
    let delayBeforeFirstDelete = 2000;
    let delayAfterWordTyped = 2400;

    const typeWriter = () => {
      const targetText = placeholderTexts[currentIndex];
      
      if (isDeleting) {
        currentText = targetText.substring(0, currentText.length - 1);
      } else {
        currentText = targetText.substring(0, currentText.length + 1);
      }

      setCurrentPlaceholder(currentText);

      let timeout = isDeleting ? deleteSpeed : typeSpeed;

      if (!isDeleting && currentText === targetText) {
        timeout = delayAfterWordTyped;
        isDeleting = true;
      } else if (isDeleting && currentText === '') {
        isDeleting = false;
        currentIndex = (currentIndex + 1) % placeholderTexts.length;
        timeout = delayAfterDeleting;
      }

      if (currentText === '' && !isDeleting) {
        timeout = delayBeforeFirstDelete;
      }

      setTimeout(typeWriter, timeout);
    };

    if (!isSearchFocused) {
      typeWriter();
    }
  }, [isSearchFocused, placeholderTexts]);

  // Handle search input change
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    
    if (value.length > 2) {
      handleSearch(value);
    } else {
      setSearchResults([]);
    }
  };

  // Handle search
  const handleSearch = async (query) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    setIsLoading(true);
    
    try {
      // Simulate API call - replace with actual search API
      const mockResults = [
        { id: 1, title: 'MXL-5 Water Ionizer', type: 'product', price: '$1,397.00', image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=100&h=100&fit=crop&crop=center' },
        { id: 2, title: 'Water Ionizer Filters', type: 'product', price: '$69.97', image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=100&h=100&fit=crop&crop=center' },
        { id: 3, title: 'How to Choose a Water Ionizer', type: 'article', image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=100&h=100&fit=crop&crop=center' },
        { id: 4, title: 'Water Ionizer Collection', type: 'collection', image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=100&h=100&fit=crop&crop=center' }
      ];

      // Filter results based on search query
      const filteredResults = mockResults.filter(item => 
        item.title.toLowerCase().includes(query.toLowerCase())
      );

      setSearchResults(filteredResults);
    } catch (error) {
      console.error('Search error:', error);
      setSearchResults([]);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle product type selection
  const handleProductTypeChange = (value) => {
    setSelectedProductType(value);
    setIsProductTypeOpen(false);
    
    if (searchQuery) {
      handleSearch(searchQuery);
    }
  };

  // Handle voice search
  const handleVoiceSearch = () => {
    if (!isVoiceSearchSupported || !recognitionRef.current) return;

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  // Handle search form submission
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Navigate to search results page
      const searchUrl = `/search?q=${encodeURIComponent(searchQuery)}${selectedProductType ? `&filter.p.product_type=${encodeURIComponent(selectedProductType)}` : ''}`;
      window.location.href = searchUrl;
    }
  };

  // Handle click outside to close dropdowns
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (productTypeRef.current && !productTypeRef.current.contains(event.target)) {
        setIsProductTypeOpen(false);
      }
      if (searchResultsRef.current && !searchResultsRef.current.contains(event.target) && !searchInputRef.current?.contains(event.target)) {
        setIsSearchFocused(false);
        setSearchResults([]);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="header__search relative js-closes-menu">
      <predictive-search className="block" data-loading-text="Loading...">
        <form 
          className="search relative search--speech search--product-types" 
          role="search" 
          action="/search" 
          method="get"
          onSubmit={handleSearchSubmit}
        >
          <label className="label visually-hidden" htmlFor="header-search">Search</label>
          
          <search-form className="search__form block">
            <input type="hidden" name="options[prefix]" value="last" />
            
            <input 
              type="search" 
              className="search__input w-full input js-search-input" 
              id="header-search" 
              name="q" 
              placeholder={isSearchFocused ? 'Search for products' : currentPlaceholder}
              value={searchQuery}
              onChange={handleSearchChange}
              onFocus={() => setIsSearchFocused(true)}
              ref={searchInputRef}
              role="combobox" 
              autoComplete="off" 
              aria-autocomplete="list" 
              aria-controls="predictive-search-results" 
              aria-owns="predictive-search-results"
              aria-expanded={searchResults.length > 0} 
              aria-haspopup="listbox"
              spellCheck="false"
            />

            {/* Product Type Dropdown */}
            <custom-select id="product_types" className="search__product-types absolute left-0 top-0 bottom-0 js-search-product-types">
              <label className="label visually-hidden no-js-hidden" htmlFor="product_types-button">Product type</label>
              <div className="custom-select relative w-full no-js-hidden" ref={productTypeRef}>
                <button 
                  className="custom-select__btn input items-center" 
                  type="button" 
                  aria-expanded={isProductTypeOpen}
                  aria-haspopup="listbox" 
                  id="product_types-button"
                  onClick={() => setIsProductTypeOpen(!isProductTypeOpen)}
                >
                  <span className="text-start">
                    {productTypes.find(type => type.value === selectedProductType)?.label || 'All'}
                  </span>
                  <svg width="20" height="20" viewBox="0 0 24 24" className="icon" role="presentation" focusable="false" aria-hidden="true">
                    <path d="M20 8.5 12.5 16 5 8.5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                  </svg>
                </button>
                <ul 
                  className={`custom-select__listbox absolute ${isProductTypeOpen ? 'visible' : 'invisible'}`}
                  role="listbox" 
                  tabIndex="-1" 
                  aria-hidden={!isProductTypeOpen}
                  hidden={!isProductTypeOpen}
                >
                  {productTypes.map((type, index) => (
                    <li 
                      key={type.value}
                      className={`custom-select__option flex items-center js-option ${selectedProductType === type.value ? 'selected' : ''}`}
                      id={`product_types-opt-${index}`}
                      role="option" 
                      data-value={type.value}
                      onClick={() => handleProductTypeChange(type.value)}
                      aria-selected={selectedProductType === type.value}
                    >
                      <span className="pointer-events-none">{type.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </custom-select>

            <input type="hidden" id="product_type_input" name="filter.p.product_type" value={selectedProductType} />
            
            {/* Reset Button */}
            {searchQuery && (
              <button 
                type="button" 
                className="search__reset text-current vertical-center absolute focus-inset js-search-reset"
                onClick={() => {
                  setSearchQuery('');
                  setSearchResults([]);
                  searchInputRef.current?.focus();
                }}
              >
                <span className="visually-hidden">Reset</span>
                <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" fill="none" fillRule="evenodd" strokeLinejoin="round" aria-hidden="true" focusable="false" role="presentation" className="icon">
                  <path d="M5 19 19 5M5 5l14 14"/>
                </svg>
              </button>
            )}

            {/* Voice Search Button */}
            {isVoiceSearchSupported && (
              <speech-search-button 
                className={`search__speech focus-inset right-0 ${searchQuery ? 'hidden' : ''}`}
                tabIndex="0" 
                title="Search by voice"
                onClick={handleVoiceSearch}
                style={{'--speech-icon-color': '#ff580d'}}
              >
                <svg 
                  width="24" 
                  height="24" 
                  viewBox="0 0 24 24" 
                  aria-hidden="true" 
                  focusable="false" 
                  role="presentation" 
                  className="icon"
                  style={{ 
                    fill: isListening ? '#ff580d' : 'currentColor',
                    animation: isListening ? 'pulse 1s infinite' : 'none'
                  }}
                >
                  <path d="M17.3 11c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.49 6-3.31 6-6.72m-8.2-6.1c0-.66.54-1.2 1.2-1.2.66 0 1.2.54 1.2 1.2l-.01 6.2c0 .66-.53 1.2-1.19 1.2-.66 0-1.2-.54-1.2-1.2M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-3-3 3 3 0 0 0-3 3v6a3 3 0 0 0 3 3Z"/>
                </svg>
              </speech-search-button>
            )}
          </search-form>

          {/* Search Results */}
          <div className="js-search-results" tabIndex="-1" data-predictive-search ref={searchResultsRef}>
            {isSearchFocused && searchResults.length > 0 && (
              <div className="search-results absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-96 overflow-y-auto">
                {searchResults.map((result) => (
                  <div 
                    key={result.id} 
                    className="search-result-item p-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                    onClick={() => {
                      // Navigate to result
                      const resultUrl = result.type === 'product' ? `/products/${result.id}` : 
                                      result.type === 'article' ? `/articles/${result.id}` : 
                                      `/collections/${result.id}`;
                      window.location.href = resultUrl;
                    }}
                  >
                    <div className="flex items-center gap-3">
                      {result.image && (
                        <img 
                          src={result.image} 
                          alt={result.title}
                          className="w-12 h-12 object-cover rounded"
                        />
                      )}
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{result.title}</h4>
                        <p className="text-sm text-gray-500 capitalize">{result.type}</p>
                        {result.price && (
                          <p className="text-sm font-semibold text-red-600">{result.price}</p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            
            {isLoading && (
              <div className="search-loading absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-lg shadow-lg z-50 p-4">
                <div className="flex items-center gap-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                  <span>Loading...</span>
                </div>
              </div>
            )}
          </div>
          
          <span className="js-search-status visually-hidden" role="status" aria-hidden="true"></span>
        </form>
        
        {/* Search Overlay */}
        {isSearchFocused && (
          <div 
            className="overlay fixed top-0 right-0 bottom-0 left-0 js-search-overlay bg-black bg-opacity-25 z-40"
            onClick={() => {
              setIsSearchFocused(false);
              setSearchResults([]);
            }}
          />
        )}
      </predictive-search>

      <style jsx>{`
        .header__search {
          position: relative;
          float:right;
          width: 100%;
        }

        .search {
          position: relative;
        }

        .search__form {
          position: relative;
          width:70%;
          float:right;
          bottom:10px;
          display: block;
        }
        
        .search__input {
          width: 100%;
          height: 45px;
          padding: 0 12px;
          padding-left: 100px;
          padding-right: 80px;
          border: none;
          border-radius: 999px;
          font-size: 18px;
          line-height: 1.4;
          background: #e6e6e6;
          color: #111827;
          transition: border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;
        }

        .search__input:focus {
          outline: none;
          border-color: #3b82f6;
          box-shadow: 0 0 0 1px #3b82f6;
        }

        .search__input::placeholder {
          color: #6b7280;
        }

        .search__product-types {
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 90px;
          z-index: 10;
        }

        .custom-select {
          position: relative;
          width: 100%;
          height: 100%;
        }

        .custom-select__btn {
          width: 100%;
          height: 100%;
          padding: 0 8px;
          border: none;
          border-right: 1px solid #d1d5db;
          background: #f9fafb;
          cursor: pointer;
          display: flex;
          align-items: center;
          background-color: #e6e6e6;
          justify-content: space-between;
          font-size: 13px;
          font-weight: 400;
          color: #374151;
          border-radius: 999px 0 0 999px;
          transition: background-color 0.15s ease;
        }

        .custom-select__btn:hover {
          background: #f3f4f6;
        }

        .custom-select__btn:focus {
          outline: none;
          background: #f3f4f6;
        }

        .custom-select__btn[aria-expanded="true"] {
          background: #f3f4f6;
        }

        .custom-select__btn .icon {
          width: 16px;
          height: 16px;
          color: #6b7280;
          transition: transform 0.15s ease;
        }

        .custom-select__btn[aria-expanded="true"] .icon {
          transform: rotate(180deg);
        }

        .custom-select__listbox {
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          background: #e6e6e6;
          border: none;
          border-radius: 20px;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
          z-index: 50;
          max-height: 200px;
          overflow-y: auto;
          margin-top: 2px;
        }

        .custom-select__listbox.visible {
          visibility: visible;
        }

        .custom-select__option {
          padding: 6px 8px;
          cursor: pointer;
          transition: background-color 0.15s ease;
          font-size: 13px;
          color: #374151;
          border-bottom: 1px solid #f3f4f6;
        }

        .custom-select__option:last-child {
          border-bottom: none;
        }

        .custom-select__option:hover {
          background: #f9fafb;
        }

        .custom-select__option.selected {
          background: #dbeafe;
          color: #1d4ed8;
          font-weight: 500;
        }

        .search__reset {
          position: absolute;
          right: 40px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          cursor: pointer;
          padding: 4px;
          border-radius: 2px;
          transition: background-color 0.15s ease;
          color: #6b7280;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .search__reset:hover {
          background: #f3f4f6;
          color: #374151;
        }

        .search__reset .icon {
          width: 16px;
          height: 16px;
        }

        .search__speech {
          position: absolute;
          right: 8px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          cursor: pointer;
          padding: 4px;
          border-radius: 2px;
          transition: all 0.15s ease;
          color: #6b7280;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .search__speech:hover {
          background: #f3f4f6;
          color: #374151;
        }

        .search__speech .icon {
          width: 20px;
          height: 20px;
        }

        .search-results {
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          background: white;
          border: 1px solid #d1d5db;
          border-radius: 4px;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
          z-index: 50;
          max-height: 400px;
          overflow-y: auto;
          margin-top: 2px;
        }

        .search-result-item {
          padding: 8px 12px;
          cursor: pointer;
          transition: background-color 0.15s ease;
          border-bottom: 1px solid #f3f4f6;
          font-size: 14px;
          color: #374151;
        }

        .search-result-item:last-child {
          border-bottom: none;
        }

        .search-result-item:hover {
          background: #f9fafb;
        }

        .search-loading {
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          background: white;
          border: 1px solid #d1d5db;
          border-radius: 4px;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
          z-index: 50;
          padding: 12px;
          margin-top: 2px;
          font-size: 14px;
          color: #6b7280;
        }

        .overlay {
          position: fixed;
          top: 0;
          right: 0;
          bottom: 0;
          left: 0;
          background: rgba(0, 0, 0, 0.25);
          z-index: 40;
        }

        .visually-hidden {
          position: absolute;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          border: 0;
        }

        .no-js-hidden {
          display: block;
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }

        /* Mobile responsive adjustments */
        @media (max-width: 768px) {
          .search__input {
            height: 36px;
            padding-left: 85px;
            padding-right: 70px;
            font-size: 16px; /* Prevent zoom on iOS */
          }

          .search__product-types {
            width: 80px;
          }

          .custom-select__btn {
            font-size: 12px;
            padding: 0 6px;
          }

          .search__reset {
            right: 35px;
            padding: 3px;
          }

          .search__speech {
            right: 6px;
            padding: 3px;
          }

          .search-results {
            max-height: 300px;
          }
        }

        /* Small mobile adjustments */
        @media (max-width: 480px) {
          .search__input {
            padding-left: 75px;
            padding-right: 60px;
          }

          .search__product-types {
            width: 70px;
          }

          .custom-select__btn {
            font-size: 11px;
            padding: 0 4px;
          }
        }
      `}</style>
    </div>
  );
};

export default SearchHeader;
