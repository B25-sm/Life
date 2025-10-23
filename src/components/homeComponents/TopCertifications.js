import React from 'react';
import styles from '@/styles/homeStylings/TopCertifications.module.css';

const TopCertifications = () => {
  return (
    <section id="shopify-section-template--25503188058400__certifications_fpqKL3" className={`shopify-section top-certifications ${styles.topCertifications}`}>
      <div className="container">
        <div className={`cmn_title text-center ${styles.cmnTitle}`}>
          <h2>
            Life Ionizers has all of the <br />Top Certifications
          </h2>
        </div>
        <div className={`certification_img d-flex justify-content-center flex-wrap gap-3 ${styles.certificationImg}`}>
          <img src="//lifeionizers.com/cdn/shop/files/crt1.png?v=1758522481" alt="Certification Logo" loading="lazy" />
          <img src="//lifeionizers.com/cdn/shop/files/crt2.png?v=1758522481" alt="Certification Logo" loading="lazy" />
        </div>
      </div>
    </section>
  );
};

export default TopCertifications;