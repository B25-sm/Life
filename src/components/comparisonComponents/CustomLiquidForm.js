import { useEffect } from 'react';
import styles from '@/styles/comparison/CustomLiquidForm.module.css';

const CustomLiquidForm = () => {
  useEffect(() => {
    // Load HubSpot form script
    const script = document.createElement('script');
    script.charset = 'utf-8';
    script.type = 'text/javascript';
    script.src = '//js.hsforms.net/forms/v2.js';
    script.async = true;
    
    script.onload = () => {
      if (window.hbspt) {
        window.hbspt.forms.create({
          formId: "95eb2d14-acb9-4647-b6c4-fd74bbf314fe",
          portalId: 49117,
          isQa: false,
          hublet: "na1",
          target: '#hubspot-form-container'
        });
      }
    };
    
    document.head.appendChild(script);

    return () => {
      // Cleanup
      const existingScript = document.querySelector('script[src*="hsforms"]');
      if (existingScript) {
        document.head.removeChild(existingScript);
      }
    };
  }, []);

  return (
    <section id="shopify-section-template--25503188451616__custom_liquid_wnPKDV" className="shopify-section cc-custom-liquid">
      <div className={`${styles.section} ${styles.relative} ${styles.sectionFullWidth}`} data-cc-animate>
        <div className={styles.container}>
          <section className={styles.hbForm01}>
            <div className={styles.hbFormContent01}>
              <div className={styles.hbForm01Box}>
                <img src="https://cdn.shopify.com/s/files/1/0792/4026/6016/files/SideArrow.webp?v=1742055549" alt="side arrow" />
                <h2>The only water ionizer consumer&apos;s guide you&apos;ll ever need.</h2>
              </div>
              <div className={styles.hbForm01Box1}>
                <img src="https://cdn.shopify.com/s/files/1/0792/4026/6016/files/Why-Choose-Life-with-actions.webp?v=1742055550" alt="why choose life with actions" />
              </div>
            </div>
            <div className={styles.hbFormContent02}>
              <h2>Get yours today!</h2>
              <div id="hubspot-form-container"></div>
            </div>
          </section>
        </div>
      </div>
    </section>
  );
};

export default CustomLiquidForm;