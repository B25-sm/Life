'use client';

import React, { useEffect, useState } from 'react';

const ComparisonHeader = () => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    
    // Load the text overlay CSS only on client
    const loadCSS = () => {
      const existingLink = document.querySelector('link[href*="text-overlay.css"]');
      if (!existingLink) {
        const link = document.createElement('link');
        link.href = '//lifeionizers.com/cdn/shop/t/6/assets/text-overlay.css?v=67113652353100091651758104083';
        link.rel = 'stylesheet';
        link.type = 'text/css';
        link.media = 'all';
        document.head.appendChild(link);
      }
    };

    loadCSS();

    // Cleanup function
    return () => {
      const existingLink = document.querySelector('link[href*="text-overlay.css"]');
      if (existingLink) {
        existingLink.remove();
      }
    };
  }, []);

  return (
    <div className="shopify-section cc-rich-text">
      <div className="section color-scheme--transparent" data-cc-animate>
        <div className="container flex justify-start text-start md-down:text-center">
          <div className="max-w-text-large">
            <h1 className="section__block section__block--heading md-down:px-gutter h5">
              <span className="contained-heading inline-block">
                Compare Life Ionizers, Enagic® & Ionways/Jupiter
              </span>
            </h1>
          </div>
        </div>
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        .max-w-text-large {
          max-width: 100%;
        }
      `}</style>
    </div>
  );
};

export default ComparisonHeader;