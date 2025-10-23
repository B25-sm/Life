'use client';

import React, { useState } from 'react';
import styles from '@/styles/businessOpportunitiesStyling/businessOpportunitiesContentStyle.module.css';

const BusinessContent = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonials = [
    {
      id: 1,
      quote: "There is only one water filtration system that I trust and that's Life Ionizer, the life alkaline mineral water ionizer filters tap water through 3 filters then ionizes and alkalizes it. Ionized alkaline mineral water is the healthiest water available. We currently use one in our office as well as home and it should definitely be apart of your families investment in health, it will be one of the best investments in health you've ever made.",
      author: "Dr. Don Colbart",
      title: "N.Y. Times Best Selling Author",
      image: "https://lifeionizers.com/cdn/shop/files/DrDonColbert_1_cfe6720e-3ea7-4981-b049-f138c1b0739a.jpg?v=1741965719&width=96",
      imageAlt: "DrDonColbert"
    },
    {
      id: 2,
      quote: "It's a good feeling to know that I am drinking the very best water from my Life Ionizer 9200. I have the under counter model with the talking and lighted dispenser mounted on my counter top.\n\nI am so spoiled that I do not know what I will do the next time I go away for a few days and have to settle for less than the best water. Funny how this machine holds me close. I do not want to go to far for too long without it. Do you think this is true love?",
      author: "Sheryl Mason",
      title: "PA",
      image: "https://lifeionizers.com/cdn/shop/files/SherylMelson.jpg?v=1741965671&width=96",
      imageAlt: "SherylMelson"
    },
    {
      id: 3,
      quote: "There is only one water filtration system that I trust and that's Life Ionizer, the life alkaline mineral water ionizer filters tap water through 3 filters then ionizes and alkalizes it. Ionized alkaline mineral water is the healthiest water available. We currently use one in our office as well as home and it should definitely be apart of your families investment in health, it will be one of the best investments in health you've ever made.",
      author: "Dr. Jonnnie Ham",
      title: "M.D.",
      image: "https://lifeionizers.com/cdn/shop/files/DrJohnnieHam_1_daa79732-2e16-44ac-8f2d-e4cb05776968.jpg?v=1741965671&width=96",
      imageAlt: "DrJohnnieHam"
    }
  ];

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <div>
      {/* Main Content Section */}
      <div className={styles.richTextSection}>
        <div className={styles.section}>
          <div className={styles.container}>
            <div className={styles.maxWidthTextLarge}>
              <h2 className={styles.sectionHeading}>
                <span className={styles.containedHeading}>Join Our Team. Benefit From Life.</span>
              </h2>
              <div className={styles.sectionContent}>
                <p><strong>Who is Life Ionizers</strong></p>
                <p>Life Ionizers™, owned and operated by Nu Tech Water, LLC, has been in business for 26 years and has received more than 1,560,000 (1.56 million!) visits per year to our Life Ionizer websites! 568,348. Our water ionizers have some of the highest reviews on the market.</p>
                <p>At Life Ionizers™ we continuously upgrade and design the most advanced alkaline water ionizer systems.</p>
                <p>Life Ionizers™ feature cutting-edge technology as the result of our never-ending quest to offer the best product at the best price. Life Ionizers™ water ionizers have exclusive innovations such as custom filtration and UV lamp sterilization which prevents bacteria and viruses in the water. We never stop imagining newer innovations in order to remain ahead of the next curve..</p>
                <p>Water Ionizers turn ordinary tap water into ionized, alkaline water by delivering a strong electrical current to the water. This process, known as electrolysis, separates the water into two streams: alkaline mineral water for drinking and acidic mineral water for the skin, and for cleaning and sanitizing. This process also breaks large clusters of water molecules into &quot;micro-clusters&quot;(molecular hydrogen) that are readily absorbed by tissues and cells, leading to better hydration at the cellular level.</p>
                <p>If you believe in our products as much as we do, then we would like to invite you the LIFE Dealer™ team. Not only will you be positioned to enjoy some of this growth through profit sharing, but you are also helping people to live happier and healthier lives; reducing their carbon footprint, and enjoying the benefits of drinking ionized water daily.</p>
                <h5>Why Join The Dealer Team</h5>
                <p>Life Ionizers™  new program for physicians, health care practitioners, water industry experts, and others interested in capitalizing on the growing field of water treatment and alkaline, ionized water for residential and commercial use.</p>
                <p>The alkaline water ionizer business is growing at a faster rate than ever before. Marketwatch recently estimates over $1.5 billion in growth for the next 5 years. </p>
                <p>As a LIFE Dealer™, you&apos;ll now receive a dealer website with a product brochure. Making following up with leads easier. No need to login and manage a back office, instead, you&apos;ll get direct access to your leads and order request notifications.</p>
                <p>The LIFE Dealer™ reseller program offers the individual an opportunity to sell the industry-leading #1 alkaline water ionizer with a pre-filtration system customized for each home or commercial location based on the water report from the water district servicing that location. LIFE Dealers™ earn an industry best profit margin as well as having the opportunity to build a team of representatives in their local area, across the country, or throughout the world. </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <section className={styles.testimonialsSection}>
        <div className={styles.container}>
          <div className={styles.section}>
            <div className={styles.testimonialsContainer}>
                <div className={styles.testimonials}>
                <div className={styles.slideshow} role="region" aria-roledescription="Carousel" aria-label="Testimonials">
                  <div className={styles.slideshowContainer} style={{ transform: `translateX(-${currentSlide * 33.33}%)` }}>
                    {testimonials.map((testimonial, index) => (
                      <div
                        key={testimonial.id}
                        className={styles.slide}
                        role="group"
                        aria-roledescription="Slide"
                        aria-label={`${index + 1} of ${testimonials.length}`}
                        tabIndex={index === currentSlide ? 0 : -1}
                      >
                        <figure className={styles.testimonial}>
                          <blockquote className={styles.testimonialQuote}>
                            <p>{testimonial.quote}</p>
                          </blockquote>
                          <div className={styles.testimonialAuthor}>
                            <div className={styles.authorImage}>
                              <div className={styles.imageContainer}>
                                <img
                                  src={testimonial.image}
                                  className={styles.authorImg}
                                  style={{ objectPosition: '50.0% 50.0%' }}
                                  loading="eager"
                                  width="96"
                                  height="75"
                                  alt={testimonial.imageAlt}
                                />
                              </div>
                            </div>
                            <div className={styles.authorText}>
                              <p className={styles.authorName}>{testimonial.author}</p>
                              <p className={styles.authorTitle}>{testimonial.title}</p>
                            </div>
                          </div>
                        </figure>
                      </div>
                    ))}
                  </div>
                  <div className={styles.slideshowControls}>
                    <div className={styles.pagination}>
                      {testimonials.map((_, index) => (
                        <button
                          key={index}
                          className={`${styles.pageBtn} ${index === currentSlide ? styles.active : ''}`}
                          onClick={() => goToSlide(index)}
                          aria-current={index === currentSlide}
                        >
                          <span className={styles.visuallyHidden}>Load slide {index + 1} of {testimonials.length}</span>
                          <svg width="30" height="30" viewBox="0 0 30 30" fill="none" className={styles.pageBtnCircle}>
                            <circle className={styles.fgCircle} cx="15" cy="15" r="3.5"/>
                            <circle className={styles.bgCircle} cx="15" cy="15" r="6"/>
                          </svg>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BusinessContent;