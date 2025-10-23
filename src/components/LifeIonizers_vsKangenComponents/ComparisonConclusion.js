'use client';

import React, { useEffect, useState } from 'react';

const ComparisonConclusion = () => {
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
            <div className="section__block md-down:px-gutter rte mr-auto">
              <p>
                <strong>As you can see from the chart above</strong>
                , LIFE Ionizers gives you more, for less money, than Kangen does. Why is there such a big difference? Technology, LIFE Ionizers constantly upgrades our ionizers with the latest technologies including computer controlled SMPS power supplies, our ultra-tough, guaranteed-for-life drop forged GRID plates, and our industry leading customized filtration systems.
              </p>
              <p>
                <strong>What about Enagic Kangen?</strong>
                They never upgrade their machine, it&apos;s still using mid 1990&apos;s technology. Think about it: Buying a Kangen machine is like buying a 1990&apos;s computer running Windows 95 – and paying twice as much for it as you would a brand new computer!
              </p>
              <p>
                <strong>So why is the Kangen machine so expensive</strong>
                if it&apos;s built with such old technology? Because the Kangen machine is sold through a multi-level marketing pyramid. What you&apos;re paying for when you buy a Kangen machine isn&apos;t quality or technology; you&apos;re paying multi-level marketer&apos;s commissions. Multi-level marketing makes everything more expensive.
              </p>
              <p>
                <strong>Get more with LIFE Ionizers.</strong>
                You&apos;ll get more of the acid-fighting alkalinity and age-fighting antioxidant potential you want, without the rip-off prices of multi-level marketing, we guarantee it
              </p>
            </div>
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

export default ComparisonConclusion;