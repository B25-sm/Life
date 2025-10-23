import React, { useEffect, useRef, useState } from 'react';
import styles from '@/styles/homeStylings/CalendlyWidget.module.css';

const CalendlyWidget = () => {
  const widgetRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    // Check if Calendly script is already loaded
    if (window.Calendly) {
      initializeWidget();
      return;
    }

    // Load Calendly script
    const script = document.createElement('script');
    script.src = 'https://assets.calendly.com/assets/external/widget.js';
    script.async = true;
    script.onload = () => {
      initializeWidget();
    };
    script.onerror = () => {
      setHasError(true);
      setIsLoading(false);
    };
    document.head.appendChild(script);

    return () => {
      // Cleanup script on component unmount
      const existingScript = document.querySelector('script[src="https://assets.calendly.com/assets/external/widget.js"]');
      if (existingScript) {
        document.head.removeChild(existingScript);
      }
    };
  }, []);

  const initializeWidget = () => {
    if (window.Calendly && widgetRef.current) {
      try {
        window.Calendly.initInlineWidget({
          url: 'https://calendly.com/thairace/30min',
          parentElement: widgetRef.current,
          prefill: {},
          utm: {}
        });
        setIsLoading(false);
      } catch (error) {
        console.error('Error initializing Calendly widget:', error);
        setHasError(true);
        setIsLoading(false);
      }
    }
  };

  return (
    <section id="shopify-section-template--25503188058400__custom_liquid_YzqXEH" className="shopify-section cc-custom-liquid">
      <div className={`${styles['section']} relative ${styles['section--full-width']}`} data-cc-animate>
        <div className={styles['container']}>
          <h2 style={{textAlign: 'center', marginBottom: '20px', color: '#333'}}>Schedule a Consultation</h2>
          {/* Calendly inline widget begin */}
          <div 
            ref={widgetRef}
            className={styles['calendly-inline-widget']} 
            style={{minWidth: '320px', height: '700px'}}
          >
            {isLoading && !hasError && (
              <div style={{textAlign: 'center', padding: '20px'}}>
                <p>Loading Calendly widget...</p>
              </div>
            )}
            {hasError && (
              <div style={{textAlign: 'center', padding: '20px'}}>
                <p>Unable to load booking widget. Please visit our <a href="https://calendly.com/thairace/30min" target="_blank" rel="noopener noreferrer">Calendly page</a> to schedule a consultation.</p>
              </div>
            )}
          </div>
          {/* Calendly inline widget end */}
        </div>
      </div>
    </section>
  );
};

export default CalendlyWidget;