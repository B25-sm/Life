import React from 'react';
import styles from '@/styles/homeStylings/CustomWaterSystem.module.css';

const CustomWaterSystem = () => {
  const steps = [
    {
      id: 1,
      number: "01",
      icon: "//lifeionizers.com/cdn/shop/files/cstm1_medium.png?v=1758276003",
      alt: "Free water quality report",
      title: "Free water quality report",
      description: "Receive a comprehensive analysis of your local water supply to pinpoint harmful contaminants, followed by a personalized consultation with one of our experts."
    },
    {
      id: 2,
      number: "02",
      icon: "//lifeionizers.com/cdn/shop/files/cstm2_medium.png?v=1758276001",
      alt: "Choose Your Perfect System",
      title: "Choose Your Perfect System",
      description: "Based on your water report, we'll help you select the ideal system, complete with custom filters and attachments tailored to your specific needs."
    },
    {
      id: 3,
      number: "03",
      icon: "//lifeionizers.com/cdn/shop/files/cstm3_medium.png?v=1758276004",
      alt: "Fast, Hassle-Free Delivery",
      title: "Fast, Hassle-Free Delivery",
      description: "Get your system delivered in just 2 days. It's quick to set up, and we're always available to assist you with any questions along the way."
    }
  ];

  return (
    <section id="shopify-section-template--25503188058400__custom_water_system_BDbw4i" className={`shopify-section ${styles['custom-water-system']}`}>
      <div className="container">
        <div className={styles.cmn_title}>
          <h2 className={styles['cmn-title-h2']}>Finding Your Custom Water System Is As Easy As 1-2-3</h2>
        </div>
        <div className={`row ${styles['custom-water-system-row']}`}>
          {steps.map((step) => (
            <div key={step.id} className="col-md-4 col-sm-6">
              <div className={styles['cstm-bx']}>
                <div className={styles['cstm-bx-title']}>
                  <div className={styles['cstm-bx-icn']}>
                    <img src={step.icon} alt={step.alt} />
                  </div>
                  <em className={styles['cstm-bx-title-em']}>{step.number}</em>
                </div>
                <h3 className={styles['cstm-bx-h3']}>{step.title}</h3>
                <p className={styles['cstm-bx-p']}>{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CustomWaterSystem;