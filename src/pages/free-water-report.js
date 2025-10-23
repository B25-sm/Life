import React, { useEffect } from 'react';
import styles from '@/styles/freeWaterReport.module.css';  // Import the CSS module

const MainSection = () => {
  useEffect(() => {
    // Load the HubSpot script dynamically
    const script = document.createElement('script');
    script.src = '//js.hsforms.net/forms/v2.js';
    script.charset = 'utf-8';
    script.type = 'text/javascript';
    script.onload = () => {
      if (window.hbspt) {
        window.hbspt.forms.create({
          formId: "9d425f5b-3dc4-4c0b-a3ac-a424515594de",
          portalId: 49117,
          isQa: false,
          hublet: "na1",
          target: '#hs-form-container'  // Target the placeholder div
        });
      }
    };
    document.body.appendChild(script);

    // Cleanup on unmount
    return () => {
      document.body.removeChild(script);
    };
  }, []);  // Empty dependency array for one-time execution

  return (
    <main id="main-content">
      <section id="shopify-section-template--25503189500192__custom_liquid_NDAHhK" className={styles.shopifySection}>
        <div className={styles.section} data-cc-animate>
          <div className={styles.container}>
            <section className={styles.hbForm05}>
              <div className={styles.hbFormContentbox}>
                <div className={styles.hbFormContentbox1}>
                  <h1>Get Your Free Water Report</h1>
                  <p>Want to know what’s in your water? Find out what hidden dangers are coming through your pipes at home. The water experts at Life Ionizers will analyze your specific water and break it down so the risks pouring into your glasses and on your skin are exposed. Your water solutions are here and so is the help you’ve been looking for. Let’s do this!</p>
                </div>
                <div className={styles.hbFormContentbox2}>
                  <h6><strong>CUSTOMER SERVICE</strong></h6>
                  <a href="mailto:contact@lifeionizers.com">contact@lifeionizers.com</a>
                  <p>
                    2330 La Mirada Dr.,<br/>Suite 100 Vista, CA 92081
                  </p>
                </div>
                <div className={styles.hbFormContentbox3}>
                  <p><strong>STAY CONNECTED</strong></p>
                  <a href="https://www.facebook.com/LifeIonizersWaterSystems" target="_blank">
                    <i className="fa-brands fa-facebook-f"></i>
                  </a>
                  <a href="https://twitter.com/lifeionizersusa" target="_blank">
                    <i className="fa-brands fa-twitter"></i>
                  </a>
                  <a href="https://www.pinterest.com/lifeionizers/" target="_blank">
                    <i className="fa-brands fa-pinterest"></i>
                  </a>
                  <a href="https://www.youtube.com/channel/UCxX8o4nyVvgof_XPtHCPb5Q" target="_blank">
                    <i className="fa-brands fa-youtube"></i>
                  </a>
                  <a href="https://www.instagram.com/lifeionizer/?igsh=NGpyaXNqNWNqdnVj#" target="_blank">
                    <i className="fa-brands fa-instagram"></i>
                  </a>
                </div>
              </div>
              <div className={styles.hbFormFormbox}>
                <div id="hs-form-container"></div>  {/* Placeholder for HubSpot form */}
              </div>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
};

export default MainSection;