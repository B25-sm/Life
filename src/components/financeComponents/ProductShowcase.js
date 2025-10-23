'use client';

import React, { useState, useEffect } from 'react';
import styles from '@/styles/financeStyling/ProductShowcase.module.css';

const ProductShowcase = () => {
  const [currentImage, setCurrentImage] = useState('https://cdn.shopify.com/s/files/1/0792/4026/6016/files/Undercounter.png?v=1742678834');

  const productSections = [
    {
      id: 1,
      image: "https://cdn.shopify.com/s/files/1/0792/4026/6016/files/Countertop.png?v=1742678834",
      title: "Revolutionize Your Health",
      heading: "Experience Ultimate Hydration with Advanced Alkaline Water Technology",
      description: "Elevate your wellness journey with a cutting-edge countertop alkaline water system featuring advanced XL Matrix GRID™ plates and over 800 watts of power. This high-performance ionization technology delivers superior pH levels and antioxidant ORP, ensuring optimal hydration and health benefits. Its expansive ionization chamber maximizes water contact time, enhancing ionization for exceptional results. Designed for both countertop and under-counter installations, it offers versatility to seamlessly fit into your lifestyle. With features like Ultraviolet XL sterilization and Molecular Hydrogen XL technology, this system provides pure, hydrogen-rich alkaline water at the highest flow rates. Invest in advanced water ionization and transform your water into a fountain of health.",
      link: "https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/MXL-Series-Countertop-Installation-Step-By-Step.pdf",
      linkText: "Get the Guide"
    },
    {
      id: 2,
      image: "https://cdn.shopify.com/s/files/1/0792/4026/6016/files/Undercounter.png?v=1742678834",
      title: "Unleash the Power",
      heading: "Elevate Your Hydration with the Ultimate Under-Counter Alkaline Water Solution",
      description: "Transform your kitchen and health with our state-of-the-art under-counter alkaline water system. Featuring 15 advanced XL Matrix GRID™ plates and over 800 watts of power, this system delivers exceptional pH levels and antioxidant ORP, ensuring optimal hydration and wellness. Its expansive ionization chamber maximizes water contact time, enhancing ionization for superior results. Designed for seamless under-counter installation, it frees up countertop space while providing easy access to pure, hydrogen-rich alkaline water. With features like Ultraviolet XL sterilization and Molecular Hydrogen XL technology, you can trust in the purity and health benefits of every drop. Invest in this cutting-edge solution and experience the pinnacle of water ionization technology.",
      link: "https://s3-us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/MXL-UC-Quick-Start-Installation-10-26.pdf",
      linkText: "Get the Guide"
    },
    {
      id: 3,
      image: "https://cdn.shopify.com/s/files/1/0792/4026/6016/files/LC_Ionizer_90.png?v=1742678831",
      title: "Advanced Ionization Technology",
      heading: "Unleash Industrial-Grade Hydration with the Ultimate High-Capacity Water Ionizer",
      description: "Elevate your operations with our state-of-the-art water ionization system, engineered for high-demand environments. Featuring 90 platinum-coated titanium plates powered by 2,000 watts, this robust machine delivers a pH range from 2.0 to 12.2 and an antioxidant ORP of up to -1193. With adjustable settings to operate at 45 or 90 plates, it ensures a customizable flow rate between 45 to 90 liters per minute, all without chemical additives. The intuitive LCD display offers four levels of alkaline water, three levels of acidic water, and a purified setting, allowing precise control over your water's properties. Ideal for agricultural applications and adaptable for consumption, this ionizer is designed for easy setup and maintenance, featuring an advanced self-cleaning system to prevent buildup. Invest in this powerful solution to transform your water supply and enhance the health and efficiency of your business operations.",
      link: "https://s3.us-west-1.amazonaws.com/lifeionizers.com/media/pdfs/LC90quickstartguideinstallation.pdf",
      linkText: "Get the Guide"
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const textSections = document.querySelectorAll(`.${styles.textSection}`);
      const imageElement = document.getElementById('productImage');
      
      if (!imageElement) return;

      let scrollPosition = window.scrollY + window.innerHeight / 2;
      let activeSection = null;

      textSections.forEach((section) => {
        const sectionTop = section.getBoundingClientRect().top + window.scrollY;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
          activeSection = section;
        }
      });

      if (activeSection) {
        const newImageSrc = activeSection.getAttribute('data-image');
        if (imageElement.src !== newImageSrc) {
          imageElement.src = newImageSrc;
        }
      }
    };

    const setInitialImage = () => {
      const firstSection = document.querySelector(`.${styles.textSection}`);
      if (firstSection) {
        const initialImageSrc = firstSection.getAttribute('data-image');
        setCurrentImage(initialImageSrc);
      }
    };

    setInitialImage();
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section className={styles.productShowcaseSection}>
      <div className={styles.section}>
        <div className={styles.container}>
          <div className={styles.header}>
            <h2>✔️ It&apos;s ready and set. Just go.</h2>
          </div>
          <div className={styles.showcaseContainer}>
            <div className={styles.imageContainer}>
              <img 
                id="productImage"
                src={currentImage}
                alt="Product showcase"
                className={styles.productImage}
              />
            </div>
            <div className={styles.contentContainer}>
              {productSections.map((section) => (
                <div
                  key={section.id}
                  className={styles.textSection}
                  data-image={section.image}
                >
                  <div className={styles.textContent}>
                    <h5 className={styles.sectionTitle}>
                      <br />{section.title}
                    </h5>
                    <h2 className={styles.sectionHeading}>{section.heading}</h2>
                    <p className={styles.sectionDescription}>{section.description}</p>
                    <a href={section.link} className={styles.guideLink} target="_blank" rel="noopener noreferrer">
                      {section.linkText}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;