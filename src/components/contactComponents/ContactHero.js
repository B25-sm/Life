'use client';

import React from 'react';
import styles from '@/styles/ContactStyling/ContactHero.module.css';

const ContactHero = () => {
  return (
    <div className={styles.imageBannerSection}>
      <div className={styles.section}>
        <div className={styles.imageBanner}>
          <div className={styles.imageBannerImage}>
            <img
              srcSet="https://lifeionizers.com/cdn/shop/files/Contact_Us.png?v=1741219892&width=600 480w, https://lifeionizers.com/cdn/shop/files/Contact_Us.png?v=1741219892&width=1225 980w, https://lifeionizers.com/cdn/shop/files/Contact_Us.png?v=1741219892&width=1500 1200w, https://lifeionizers.com/cdn/shop/files/Contact_Us.png?v=1741219892&width=1750 1400w, https://lifeionizers.com/cdn/shop/files/Contact_Us.png?v=1741219892&width=2000 1600w, https://lifeionizers.com/cdn/shop/files/Contact_Us.png?v=1741219892&width=2400 1920w"
              src="https://lifeionizers.com/cdn/shop/files/Contact_Us.png?v=1741219892&width=1400"
              className={styles.image}
              style={{ objectPosition: '50.0% 50.0%' }}
              loading="eager"
              width="2400"
              height="961"
              alt="Contact Us"
            />
          </div>
          <div className={styles.container}>
            <div className={styles.textOverlay}>
              <h1 className={styles.heading}>Let&apos;s Connect</h1>
              <div className={styles.content}>
                <p>Do you have any inquiries, concerns, accolades, or innovative product suggestions? We are eager to hear from you! Your feedback holds significant value, whether you wish to simply reach out or present a groundbreaking idea. Please don&apos;t hesitate to get in touch with us today.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactHero;