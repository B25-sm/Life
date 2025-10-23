'use client';

import React, { useEffect } from 'react';
import styles from '@/styles/ContactStyling/ContactForm.module.css';

const ContactForm = () => {
  useEffect(() => {
    // Load HubSpot form script
    const script = document.createElement('script');
    script.charset = 'utf-8';
    script.type = 'text/javascript';
    script.src = '//js.hsforms.net/forms/v2.js';
    script.onload = () => {
      if (window.hbspt) {
        window.hbspt.forms.create({
          formId: "906b58b1-2fad-439c-a673-5b8041821a9a",
          portalId: 49117,
          isQa: false,
          hublet: "na1",
          target: '#hubspot-form-container'
        });
      }
    };
    document.head.appendChild(script);

    return () => {
      // Cleanup script on unmount
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  const socialLinks = [
    {
      id: 1,
      href: "https://www.facebook.com/LifeIonizersWaterSystems",
      icon: "fa-brands fa-facebook-f",
      label: "Facebook"
    },
    {
      id: 2,
      href: "https://twitter.com/lifeionizersusa",
      icon: "fa-brands fa-twitter",
      label: "Twitter"
    },
    {
      id: 3,
      href: "https://www.pinterest.com/lifeionizers/",
      icon: "fa-brands fa-pinterest",
      label: "Pinterest"
    },
    {
      id: 4,
      href: "https://www.youtube.com/channel/UCxX8o4nyVvgof_XPtHCPb5Q",
      icon: "fa-brands fa-youtube",
      label: "YouTube"
    },
    {
      id: 5,
      href: "https://www.instagram.com/lifeionizer/?igsh=NGpyaXNqNWNqdnVj#",
      icon: "fa-brands fa-instagram",
      label: "Instagram"
    }
  ];

  return (
    <section className={styles.contactFormSection}>
      <div className={styles.section}>
        <div className={styles.container}>
          <div className={styles.formContainer}>
            <div className={styles.contentBox}>
              <div className={styles.contentBox8}>
                <h2>Let&apos;s Connect</h2>
                <p>Do you have any inquiries, concerns, accolades, or innovative product suggestions? We are eager to hear from you! Your feedback holds significant value, whether you wish to simply reach out or present a groundbreaking idea. Please don&apos;t hesitate to get in touch with us today.</p>
              </div>
              <div className={styles.contentBox9}>
                <h6>
                  <strong>CUSTOMER SERVICE</strong>
                </h6>
                <a href="mailto:contact@lifeionizers.com">contact@lifeionizers.com</a>
                <p>
                  2330 La Mirada Dr.,<br />Suite 100 Vista, CA 92081
                </p>
              </div>
              <div className={styles.contentBox10}>
                <p>
                  <strong>STAY CONNECTED</strong>
                </p>
                <div className={styles.socialLinks}>
                  {socialLinks.map((social) => (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={social.label}
                    >
                      <i className={social.icon}></i>
                    </a>
                  ))}
                </div>
              </div>
            </div>
            <div className={styles.formBox}>
              <div id="hubspot-form-container"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;