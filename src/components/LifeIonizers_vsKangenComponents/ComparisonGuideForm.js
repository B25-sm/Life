'use client';

import React, { useEffect, useState } from 'react';

const ComparisonGuideForm = () => {
  const [isClient, setIsClient] = useState(false);
  const [formLoaded, setFormLoaded] = useState(false);

  useEffect(() => {
    setIsClient(true);
    
    // Load HubSpot form script only on client
    const loadHubSpotScript = () => {
      const existingScript = document.querySelector('script[src*="hsforms.net"]');
      if (!existingScript) {
        const script = document.createElement('script');
        script.charset = 'utf-8';
        script.type = 'text/javascript';
        script.src = '//js.hsforms.net/forms/v2.js';
        script.onload = () => {
          // Initialize the form after script loads
          if (window.hbspt) {
            window.hbspt.forms.create({
              formId: "4a163283-eabf-4724-beb8-bebd12b8fee9",
              portalId: 49117,
              isQa: false,
              hublet: "na1",
              target: '#hubspot-form-container'
            });
            setFormLoaded(true);
          }
        };
        document.head.appendChild(script);
      }
    };

    loadHubSpotScript();

    // Cleanup function
    return () => {
      const script = document.querySelector('script[src*="hsforms.net"]');
      if (script) {
        script.remove();
      }
    };
  }, []);

  return (
    <section className="shopify-section cc-custom-liquid">
      <div className="section relative section--full-width" data-cc-animate>
        <div className="container">
          <section className="hb-form-03">
            <div className="hb-form-content-05">
              <div className="hb-form-03-box">
                <h2>Just the facts: Life & Kangen™ compared with our comprehensive guide.</h2>
              </div>
              <div className="hb-form-03-box3">
                <img 
                  src="https://cdn.shopify.com/s/files/1/0792/4026/6016/files/LIFE-Ionizers-vs-kangen-comparison-guide.webp?v=1742063023" 
                  alt="LIFE Ionizers vs kangen comparison guide" 
                />
              </div>
            </div>
            <div className="hb-form-content-06">
              <h2>Get yours today!</h2>
              {isClient ? (
                <div id="hubspot-form-container">
                  {!formLoaded && <div>Loading form...</div>}
                </div>
              ) : (
                <div>Loading form...</div>
              )}
            </div>
          </section>
        </div>
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        /* Base Section Styles */
        .hb-form-03 {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          align-items: stretch;
          gap: 20px;
          padding: 20px;
          max-width: 1260px;
          margin: auto;
        }

        /* Left Column (Text & Image) */
        .hb-form-content-05 {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: start;
          align-items: start;
          padding: 30px;
          border-radius: 10px;
          min-width: 300px;
          max-width: 100%;
        }

        /* Box Styling */
        .hb-form-03-box {
          text-align: left;
        }

        .hb-form-03-box img {
          width: 100%;
          max-width: 200px;
          height: auto;
          border-radius: 5px;
        }

        .hb-form-03-box h2 {
          font-size: 24px;
        }

        /* Image inside .hb-form-03-box3 */
        .hb-form-03-box3 img {
          width: 100%;
          max-width: 100%;
          height: auto;
          border-radius: 5px;
        }

        /* Right Column (Form Section) */
        .hb-form-content-06 {
          flex: 1;
          color: #fff;
          padding: 30px;
          text-align: center;
          border-radius: 10px;
          max-width: 100%;
        }

        .hb-form-content-06 h2 {
          font-size: 24px;
          margin-bottom: 15px;
          color: #000;
        }

        /* Two-Column Layout for Larger Screens */
        @media (min-width: 768px) {
          .hb-form-03 {
            flex-direction: row;
          }

          .hb-form-content-05, .hb-form-content-06 {
            width: 48%;
          }
        }

        /* Mobile View: Stacked Layout */
        @media (max-width: 767px) {
          .hb-form-03 {
            flex-direction: column;
            gap: 10px;
          }

          .hb-form-content-05, .hb-form-content-06 {
            width: 100%;
            padding: 0px;
            flex-direction: column;
          }

          .hb-form-03-box3 img {
            width: 100%;
            max-width: 100%;
            padding: 0px;
          }

          .hb-form-03-box h2 {
            font-size: 20px;
          }
        }
      `}</style>
    </section>
  );
};

export default ComparisonGuideForm;