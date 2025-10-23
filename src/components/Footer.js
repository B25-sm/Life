'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from '@/styles/Footer.module.css';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Handle newsletter signup
    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });
      
      if (response.ok) {
        alert('Thank you for subscribing!');
        setEmail('');
      }
    } catch (error) {
      console.error('Newsletter signup error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className={`footer bg-theme-bg text-theme-text ${styles.footer}`} style={{paddingTop:'40px'}}>
      <div className="container">
        <div className={`footer__main md:flex md:flex-wrap mb-10 md:mb-6 ${styles.footerMain}`} style={{gap:'30px'}}>
          {/* Logo and Description Section */}
          <div className={`footer-col footer-col--text footer-col--not-collapsed ${styles.footerCol}`} data-cc-animate data-cc-animate-delay="0.07s">
            <div className={`footer-block mb-8 text-start ${styles.footerBlock}`}>
              <div className="media relative" style={{ maxWidth: '300px',gap:'30px' }}>
                <Image 
                  src="https://lifeionizers.com/cdn/shop/files/Ionizer_Logo.png?v=1729125043&width=230" 
                  className={`footer-block__image ${styles.footerBlockImage}`} 
                  style={{ objectPosition: '50.0% 50.0%' }} 
                  loading="lazy" 
                  width="230" 
                  height="32" 
                  alt="Life Ionizer"
                />
                <div className={`footer-block__text rte ${styles.footerBlockText}`} style={{marginTop:'20px'}}>
                  <p>Elevate your health with Life Ionizer! Our premium alkaline water and innovative products boost hydration, energy, and support your wellness journey.</p>
                  <p>Ready? Contact us now: 866-536-3518</p>
                </div>
              </div>
              <div className={`footer-block__btns footer-block__social ${styles.footerBlockSocial}`} style={{marginTop:'20px'}}>
                <ul className={`social inline-flex flex-wrap justify-start ${styles.social}`}>
                  <li>
                    <a 
                      className={`social__link flex items-center justify-center ${styles.socialLink}`} 
                      href="https://www.facebook.com/LifeIonizers/" 
                      target="_blank" 
                      rel="noopener" 
                      title="Life Ionizers™ on Facebook"
                    >
                      <svg width="24" height="24" viewBox="0 0 14222 14222" fill="currentColor" aria-hidden="true" focusable="false" role="presentation" className="icon">
                        <path d="M14222 7112c0 3549.352-2600.418 6491.344-6000 7024.72V9168h1657l315-2056H8222V5778c0-562 275-1111 1159-1111h897V2917s-814-139-1592-139c-1624 0-2686 984-2686 2767v1567H4194v2056h1806v4968.72C2600.418 13603.344 0 10661.352 0 7112 0 3184.703 3183.703 1 7111 1s7111 3183.703 7111 7111Zm-8222 7025c362 57 733 86 1111 86-377.945 0-749.003-29.485-1111-86.28Zm2222 0v-.28a7107.458 7107.458 0 0 1-167.717 24.267A7407.158 7407.158 0 0 0 8222 14137Zm-167.717 23.987C7745.664 14201.89 7430.797 14223 7111 14223c319.843 0 634.675-21.479 943.283-62.013Z"/>
                      </svg>
                      <span className="visually-hidden">Facebook</span>
                    </a>
                  </li>
                  <li>
                    <a 
                      className={`social__link flex items-center justify-center ${styles.socialLink}`} 
                      href="https://www.youtube.com/channel/UCxX8o4nyVvgof_XPtHCPb5Q" 
                      target="_blank" 
                      rel="noopener" 
                      title="Life Ionizers™ on YouTube"
                    >
                      <svg width="24" height="17" viewBox="0 0 48 34" fill="currentColor" aria-hidden="true" focusable="false" role="presentation" className="icon">
                        <path d="m19.044 23.27-.001-13.582 12.968 6.814-12.967 6.768ZM47.52 7.334s-.47-3.33-1.908-4.798C43.787.61 41.74.601 40.803.49 34.086 0 24.01 0 24.01 0h-.02S13.914 0 7.197.49c-.939.11-2.984.12-4.81 2.045C.947 4.003.48 7.334.48 7.334S0 11.247 0 15.158v3.668c0 3.912.48 7.823.48 7.823s.468 3.331 1.906 4.798c1.827 1.926 4.226 1.866 5.294 2.067C11.52 33.885 24 34 24 34s10.086-.015 16.803-.505c.938-.113 2.984-.122 4.809-2.048 1.439-1.467 1.908-4.798 1.908-4.798s.48-3.91.48-7.823v-3.668c0-3.911-.48-7.824-.48-7.824Z"/>
                      </svg>
                      <span className="visually-hidden">YouTube</span>
                    </a>
                  </li>
                  <li>
                    <a 
                      className={`social__link flex items-center justify-center ${styles.socialLink}`} 
                      href="https://www.instagram.com/lifeionizer/?igsh=NGpyaXNqNWNqdnVj" 
                      target="_blank" 
                      rel="noopener" 
                      title="Life Ionizers™ on Instagram"
                    >
                      <svg width="24" height="24" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" focusable="false" role="presentation" className="icon">
                        <circle cx="15.238" cy="4.948" r="1.238"/>
                        <path d="M19.47 3.444A5.11 5.11 0 0 0 16.548.527a7.351 7.351 0 0 0-2.43-.466C13.05.014 12.713 0 9.999 0c-2.712 0-3.057 0-4.12.06A7.351 7.351 0 0 0 3.45.528 5.11 5.11 0 0 0 .528 3.444 7.317 7.317 0 0 0 .06 5.87C.014 6.936 0 7.274 0 9.982s0 3.053.06 4.113c.018.829.176 1.649.468 2.425a5.11 5.11 0 0 0 2.922 2.917 7.35 7.35 0 0 0 2.429.5c1.069.047 1.407.06 4.12.06s3.058 0 4.12-.06a7.351 7.351 0 0 0 2.429-.466 5.11 5.11 0 0 0 2.922-2.918 7.31 7.31 0 0 0 .467-2.424c.047-1.067.06-1.405.06-4.113s0-3.053-.06-4.113a7.317 7.317 0 0 0-.467-2.459zm-1.437 10.537a5.439 5.439 0 0 1-.34 1.843 3.262 3.262 0 0 1-1.87 1.87 5.451 5.451 0 0 1-1.825.34c-1.04.046-1.332.06-3.996.06-2.664 0-2.937 0-3.995-.06a5.451 5.451 0 0 1-1.825-.34 3.255 3.255 0 0 1-1.878-1.87 5.439 5.439 0 0 1-.34-1.823c-.046-1.038-.06-1.33-.06-3.992s0-2.934.06-3.992c.006-.63.121-1.253.34-1.844a3.255 3.255 0 0 1 1.878-1.87 5.451 5.451 0 0 1 1.825-.339c1.038-.046 1.331-.06 3.995-.06s2.937 0 3.996.06c.623.008 1.24.123 1.824.34.86.331 1.54 1.01 1.872 1.87.216.583.331 1.2.34 1.823.046 1.038.06 1.33.06 3.992 0 2.661 0 2.948-.047 3.992h-.014z"/>
                        <path d="M9.991 14.753a4.761 4.761 0 1 1 0-9.523 4.761 4.761 0 0 1 0 9.523zm0-1.905a2.857 2.857 0 1 0 0-5.713 2.857 2.857 0 0 0 0 5.713z"/>
                      </svg>
                      <span className="visually-hidden">Instagram</span>
                    </a>
                  </li>
                  <li>
                    <a 
                      className={`social__link flex items-center justify-center ${styles.socialLink}`} 
                      href="https://www.pinterest.com/lifeionizers/" 
                      target="_blank" 
                      rel="noopener" 
                      title="Life Ionizers™ on Pinterest"
                    >
                      <svg width="24" height="24" viewBox="0 0 48 48" fill="currentColor" aria-hidden="true" focusable="false" role="presentation" className="icon">
                        <path d="M24.001 0C10.748 0 0 10.745 0 24.001c0 9.825 5.91 18.27 14.369 21.981-.068-1.674-.012-3.689.415-5.512.462-1.948 3.087-13.076 3.087-13.076s-.765-1.533-.765-3.799c0-3.556 2.064-6.212 4.629-6.212 2.182 0 3.237 1.64 3.237 3.604 0 2.193-1.4 5.476-2.12 8.515-.6 2.549 1.276 4.623 3.788 4.623 4.547 0 7.61-5.84 7.61-12.76 0-5.258-3.543-9.195-9.986-9.195-7.279 0-11.815 5.427-11.815 11.49 0 2.094.616 3.567 1.581 4.708.446.527.505.736.344 1.34-.113.438-.378 1.505-.488 1.925-.16.607-.652.827-1.2.601-3.355-1.369-4.916-5.04-4.916-9.17 0-6.816 5.75-14.995 17.152-14.995 9.164 0 15.195 6.636 15.195 13.75 0 9.416-5.233 16.45-12.952 16.45-2.588 0-5.026-1.4-5.862-2.99 0 0-1.394 5.53-1.688 6.596-.508 1.85-1.504 3.7-2.415 5.14 2.159.638 4.44.985 6.801.985C37.255 48 48 37.255 48 24.001 48 10.745 37.255 0 24.001 0"/>
                      </svg>
                      <span className="visually-hidden">Pinterest</span>
                    </a>
                  </li>
                  <li>
                    <a 
                      className={`social__link flex items-center justify-center ${styles.socialLink}`} 
                      href="https://twitter.com/life_ionizers?lang=en" 
                      target="_blank" 
                      rel="noopener" 
                      title="Life Ionizers™ on Twitter"
                    >
                      <svg fill="currentColor" width="40" height="40" viewBox="1 1 22 22" aria-hidden="true" focusable="false" role="presentation" className="icon">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                      </svg>
                      <span className="visually-hidden">Twitter</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Quick Links Section */}
          <div className={`footer-col footer-col--links footer-col--collapsed ${styles.footerCol}`} data-cc-animate data-cc-animate-delay="0.14s">
            <footer-menu>
              <details className={`footer-menu disclosure footer-menu--first ${styles.footerMenu}`} open>
                <summary tabIndex="-1">
                  <div className="flex justify-between items-center">
                    <h2 className={`disclosure__title font-body font-bold text-h6 regular-text ${styles.disclosureTitle}`}>Quick Links</h2>
                    <span className={`disclosure__toggle ${styles.disclosureToggle}`}>
                      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false" role="presentation" className="icon">
                        <path d="M20 8.5 12.5 16 5 8.5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                      </svg>
                    </span>
                  </div>
                </summary>
                <div className={`disclosure__panel has-motion ${styles.disclosurePanel}`}>
                  <ul className={`footer-menu__links disclosure__content ${styles.footerMenuLinks}`} role="list">
                    <li>
                      <Link href="/">Home</Link>
                    </li>
                    <li>
                      <Link href="/collections">Shop</Link>
                    </li>
                    <li>
                      <Link href="/pages/faq">FAQs</Link>
                    </li>
                    <li>
                      <Link href="/pages/about">Our History</Link>
                    </li>
                  </ul>
                </div>
              </details>
            </footer-menu>
          </div>

          {/* Our Policies Section */}
          <div className={`footer-col footer-col--links footer-col--collapsed ${styles.footerCol}`} data-cc-animate data-cc-animate-delay="0.21s">
            <footer-menu>
              <details className={`footer-menu disclosure ${styles.footerMenu}`} open>
                <summary tabIndex="-1">
                  <div className="flex justify-between items-center">
                    <h2 className={`disclosure__title font-body font-bold text-h6 regular-text ${styles.disclosureTitle}`}>Our Policies</h2>
                    <span className={`disclosure__toggle ${styles.disclosureToggle}`}>
                      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false" role="presentation" className="icon">
                        <path d="M20 8.5 12.5 16 5 8.5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                      </svg>
                    </span>
                  </div>
                </summary>
                <div className={`disclosure__panel has-motion ${styles.disclosurePanel}`}>
                  <ul className={`footer-menu__links disclosure__content ${styles.footerMenuLinks}`} role="list">
                    <li>
                      <Link href="/policies/privacy-policy">Privacy Policy</Link>
                    </li>
                    <li>
                      <Link href="/pages/warranty-and-return-policy">Warranty & Return Policy</Link>
                    </li>
                    <li>
                      <Link href="/policies/terms-of-service">Terms Of Service</Link>
                    </li>
                    <li>
                      <Link href="/pages/warranty-registration">Warranty Registration</Link>
                    </li>
                  </ul>
                </div>
              </details>
            </footer-menu>
          </div>

          {/* Newsletter Section */}
          <div className={`footer-col footer-col--newsletter footer-col--collapsed ${styles.footerCol}`} data-cc-animate data-cc-animate-delay="0.28s">
            <footer-menu>
              <details className={`footer-menu disclosure ${styles.footerMenu}`} style={{width:'300px'}} open>
                <summary tabIndex="-1">
                  <div className="flex justify-between items-center">
                    <h2 className={`disclosure__title font-body font-bold text-h6 regular-text ${styles.disclosureTitle}`}>Newsletter</h2>
                    <span className={`disclosure__toggle ${styles.disclosureToggle}`}>
                      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false" role="presentation" className="icon">
                        <path d="M20 8.5 12.5 16 5 8.5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                      </svg>
                    </span>
                  </div>
                </summary>
                <div className={`disclosure__panel has-motion ${styles.disclosurePanel}`}>
                  <div className="disclosure__content">
                    <div className="rte">
                      <p>Sign up for exclusive offers, original stories, events and more.</p>
                    </div>
                    <form 
                      method="post" 
                      action="/contact#footer-signup_form" 
                      id="footer-signup_form" 
                      acceptCharset="UTF-8" 
                      className={`form ${styles.form}`}
                      onSubmit={handleNewsletterSubmit}
                    >
                      <input type="hidden" name="form_type" value="customer"/>
                      <input type="hidden" name="utf8" value="✓"/>
                      <input type="hidden" name="contact[tags]" value="prospect, newsletter"/>
                      <div className={`form__field ${styles.formField}`}>
                        <label className={`label visually-hidden ${styles.label}`} htmlFor="footer-signup">Email</label>
                        <div className={`input-with-button ${styles.inputWithButton}`}>
                          <input 
                            type="email" 
                            className={`input w-full focus-inset ${styles.input}`} 
                            id="footer-signup" 
                            name="contact[email]" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Your email" 
                            autoComplete="email" 
                            aria-required="true" 
                            required
                          />
                          <button 
                            className={`btn focus-inset has-ltr-icon ${styles.btn}`} 
                            type="submit"
                            disabled={isSubmitting}
                          >
                            <span className="visually-hidden">Subscribe</span>
                            <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" fill="none" aria-hidden="true" focusable="false" role="presentation" className="icon">
                              <path d="M4.696 12h14.686m-7.007-7.5 7.5 7.5-7.5 7.5"/>
                            </svg>
                          </button>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              </details>
            </footer-menu>
          </div>
        </div>

        {/* Payment Methods and Localization */}
        <div className={`footer__meta grid grid-cols-1 lg:grid-cols-2 gap-x-theme gap-y-10 ${styles.footerMeta}`} style={{display:'flex',alignItems:'center',justifyContent:'space-between',flexWrap:'wrap'}} data-cc-animate>

        <div className={`lg:col-start-1 lg:row-start-1 footer__localization ${styles.footerLocalization}`}>
            <form method="post" action="/localization" id="footer-localization" acceptCharset="UTF-8" className={`form localization no-js-hidden ${styles.localizationForm}`} encType="multipart/form-data">
              <input type="hidden" name="form_type" value="localization"/>
              <input type="hidden" name="utf8" value="✓"/>
              <input type="hidden" name="_method" value="put"/>
              <input type="hidden" name="return_to" value="/"/>
              <div className={`localization__grid ${styles.localizationGrid}`}>
                <div className={`localization__selector ${styles.localizationSelector}`}>
                  <input type="hidden" name="country_code" value="US"/>
                  <country-selector>
                    <label className={`label visually-hidden no-js-hidden ${styles.label}`} htmlFor="footer-localization-country-button">Country/Region</label>
                    <div className={`custom-select relative w-full no-js-hidden ${styles.customSelect}`}>
                      <button className={`custom-select__btn input items-center ${styles.customSelectBtn}`} type="button" aria-expanded="false" aria-haspopup="listbox" id="footer-localization-country-button">
                        <span className="text-start">United States (USD &nbsp;$)</span>
                        <svg width="20" height="20" viewBox="0 0 24 24" className="icon" role="presentation" focusable="false" aria-hidden="true">
                          <path d="M20 8.5 12.5 16 5 8.5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                        </svg>
                      </button>
                      <ul className={`custom-select__listbox absolute invisible ${styles.customSelectListbox}`} role="listbox" tabIndex="-1" aria-hidden="true" hidden aria-activedescendant="footer-localization-country-opt-0">
                        <li className={`custom-select__option flex items-center js-option ${styles.customSelectOption}`} id="footer-localization-country-opt-0" role="option" data-value="US" aria-selected="true">
                          <span className="pointer-events-none">United States (USD &nbsp;$)</span>
                        </li>
                      </ul>
                    </div>
                  </country-selector>
                </div>
              </div>
            </form>
          </div>

          <div className={`lg:col-start-2 lg:row-start-1 footer__payment footer__payment--right ${styles.footerPayment}`}>
            <span className="visually-hidden">Payment methods accepted</span>
            <ul className={`payment-icons flex flex-wrap ${styles.paymentIcons}`} role="list">
              <li>
                <svg className={`payment-icon ${styles.paymentIcon}`} xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 38 24" width="38" height="24" aria-labelledby="pi-amazon">
                  <title id="pi-amazon">Amazon</title>
                  <path d="M35 0H3C1.3 0 0 1.3 0 3v18c0 1.7 1.4 3 3 3h32c1.7 0 3-1.3 3-3V3c0-1.7-1.4-3-3-3z" fill="#000" fillRule="nonzero" opacity=".07"/>
                  <path d="M35 1c1.1 0 2 .9 2 2v18c0 1.1-.9 2-2 2H3c-1.1 0-2-.9-2-2V3c0-1.1.9-2 2-2h32" fill="#FFF" fillRule="nonzero"/>
                  <path d="M25.26 16.23c-1.697 1.48-4.157 2.27-6.275 2.27-2.97 0-5.644-1.3-7.666-3.463-.16-.17-.018-.402.173-.27 2.183 1.504 4.882 2.408 7.67 2.408 1.88 0 3.95-.46 5.85-1.416.288-.145.53.222.248.47v.001zm.706-.957c-.216-.328-1.434-.155-1.98-.078-.167.024-.193-.148-.043-.27.97-.81 2.562-.576 2.748-.305.187.272-.047 2.16-.96 3.063-.14.138-.272.064-.21-.12.205-.604.664-1.96.446-2.29h-.001z" fill="#F90" fillRule="nonzero"/>
                  <path d="M21.814 15.291c-.574-.498-.676-.73-.993-1.205-.947 1.012-1.618 1.315-2.85 1.315-1.453 0-2.587-.938-2.587-2.818 0-1.467.762-2.467 1.844-2.955.94-.433 2.25-.51 3.25-.628v-.235c0-.43.033-.94-.208-1.31-.212-.333-.616-.47-.97-.47-.66 0-1.25.353-1.392 1.085-.03.163-.144.323-.3.33l-1.677-.187c-.14-.033-.296-.153-.257-.38.386-2.125 2.223-2.766 3.867-2.766.84 0 1.94.234 2.604.9.842.82.762 1.918.762 3.11v2.818c0 .847.335 1.22.65 1.676.113.164.138.36-.003.482-.353.308-.98.88-1.326 1.2a.367.367 0 0 1-.414.038zm-1.659-2.533c.34-.626.323-1.214.323-1.918v-.392c-1.25 0-2.57.28-2.57 1.82 0 .782.386 1.31 1.05 1.31.487 0 .922-.312 1.197-.82z" fill="#221F1F"/>
                </svg>
              </li>
              <li>
                <svg className={`payment-icon ${styles.paymentIcon}`} xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="pi-american_express" viewBox="0 0 38 24" width="38" height="24">
                  <title id="pi-american_express">American Express</title>
                  <path fill="#000" d="M35 0H3C1.3 0 0 1.3 0 3v18c0 1.7 1.4 3 3 3h32c1.7 0 3-1.3 3-3V3c0-1.7-1.4-3-3-3Z" opacity=".07"/>
                  <path fill="#006FCF" d="M35 1c1.1 0 2 .9 2 2v18c0 1.1-.9 2-2 2H3c-1.1 0-2-.9-2-2V3c0-1.1.9-2 2-2h32Z"/>
                  <path fill="#FFF" d="M22.012 19.936v-8.421L37 11.528v2.326l-1.732 1.852L37 17.573v2.375h-2.766l-1.47-1.622-1.46 1.628-9.292-.02Z"/>
                  <path fill="#006FCF" d="M23.013 19.012v-6.57h5.572v1.513h-3.768v1.028h3.678v1.488h-3.678v1.01h3.768v1.531h-5.572Z"/>
                  <path fill="#006FCF" d="m28.557 19.012 3.083-3.289-3.083-3.282h2.386l1.884 2.083 1.89-2.082H37v.051l-3.017 3.23L37 18.92v.093h-2.307l-1.917-2.103-1.898 2.104h-2.321Z"/>
                  <path fill="#FFF" d="M22.71 4.04h3.614l1.269 2.881V4.04h4.46l.77 2.159.771-2.159H37v8.421H19l3.71-8.421Z"/>
                  <path fill="#006FCF" d="m23.395 4.955-2.916 6.566h2l.55-1.315h2.98l.55 1.315h2.05l-2.904-6.566h-2.31Zm.25 3.777.875-2.09.873 2.09h-1.748Z"/>
                  <path fill="#006FCF" d="M28.581 11.52V4.953l2.811.01L32.84 9l1.456-4.046H37v6.565l-1.74.016v-4.51l-1.644 4.494h-1.59L30.35 7.01v4.51h-1.768Z"/>
                </svg>
              </li>
              <li>
                <svg className={`payment-icon ${styles.paymentIcon}`} version="1.1" xmlns="http://www.w3.org/2000/svg" role="img" x="0" y="0" width="38" height="24" viewBox="0 0 165.521 105.965" xmlSpace="preserve" aria-labelledby="pi-apple_pay">
                  <title id="pi-apple_pay">Apple Pay</title>
                  <path fill="#000" d="M150.698 0H14.823c-.566 0-1.133 0-1.698.003-.477.004-.953.009-1.43.022-1.039.028-2.087.09-3.113.274a10.51 10.51 0 0 0-2.958.975 9.932 9.932 0 0 0-4.35 4.35 10.463 10.463 0 0 0-.975 2.96C.113 9.611.052 10.658.024 11.696a70.22 70.22 0 0 0-.022 1.43C0 13.69 0 14.256 0 14.823v76.318c0 .567 0 1.132.002 1.699.003.476.009.953.022 1.43.028 1.036.09 2.084.275 3.11a10.46 10.46 0 0 0 .974 2.96 9.897 9.897 0 0 0 1.83 2.52 9.874 9.874 0 0 0 2.52 1.83c.947.483 1.917.79 2.96.977 1.025.183 2.073.245 3.112.273.477.011.953.017 1.43.02.565.004 1.132.004 1.698.004h135.875c.565 0 1.132 0 1.697-.004.476-.002.952-.009 1.431-.02 1.037-.028 2.085-.09 3.113-.273a10.478 10.478 0 0 0 2.958-.977 9.955 9.955 0 0 0 4.35-4.35c.483-.947.789-1.917.974-2.96.186-1.026.246-2.074.274-3.11.013-.477.02-.954.022-1.43.004-.567.004-1.132.004-1.699V14.824c0-.567 0-1.133-.004-1.699a63.067 63.067 0 0 0-.022-1.429c-.028-1.038-.088-2.085-.274-3.112a10.4 10.4 0 0 0-.974-2.96 9.94 9.94 0 0 0-4.35-4.35A10.52 10.52 0 0 0 156.939.3c-1.028-.185-2.076-.246-3.113-.274a71.417 71.417 0 0 0-1.431-.022C151.83 0 151.263 0 150.698 0z"/>
                  <path fill="#FFF" d="M150.698 3.532l1.672.003c.452.003.905.008 1.36.02.793.022 1.719.065 2.583.22.75.135 1.38.34 1.984.648a6.392 6.392 0 0 1 2.804 2.807c.306.6.51 1.226.645 1.983.154.854.197 1.783.218 2.58.013.45.019.9.02 1.36.005.557.005 1.113.005 1.671v76.318c0 .558 0 1.114-.004 1.682-.002.45-.008.9-.02 1.35-.022.796-.065 1.725-.221 2.589a6.855 6.855 0 0 1-.645 1.975 6.397 6.397 0 0 1-2.808 2.807c-.6.306-1.228.511-1.971.645-.881.157-1.847.2-2.574.22-.457.01-.912.017-1.379.019-.555.004-1.113.004-1.669.004H14.801c-.55 0-1.1 0-1.66-.004a74.993 74.993 0 0 1-1.35-.018c-.744-.02-1.71-.064-2.584-.22a6.938 6.938 0 0 1-1.986-.65 6.337 6.337 0 0 1-1.622-1.18 6.355 6.355 0 0 1-1.178-1.623 6.935 6.935 0 0 1-.646-1.985c-.156-.863-.2-1.788-.22-2.578a66.088 66.088 0 0 1-.02-1.355l-.003-1.327V14.474l.002-1.325a66.7 66.7 0 0 1 .02-1.357c.022-.792.065-1.717.222-2.587a6.924 6.924 0 0 1 .646-1.981c.304-.598.7-1.144 1.18-1.623a6.386 6.386 0 0 1 1.624-1.18 6.96 6.96 0 0 1 1.98-.646c.865-.155 1.792-.198 2.586-.22.452-.012.905-.017 1.354-.02l1.677-.003h135.875"/>
                  <g>
                    <g>
                      <path fill="#000" d="M43.508 35.77c1.404-1.755 2.356-4.112 2.105-6.52-2.054.102-4.56 1.355-6.012 3.112-1.303 1.504-2.456 3.959-2.156 6.266 2.306.2 4.61-1.152 6.063-2.858"/>
                      <path fill="#000" d="M45.587 39.079c-3.35-.2-6.196 1.9-7.795 1.9-1.6 0-4.049-1.8-6.698-1.751-3.447.05-6.645 2-8.395 5.1-3.598 6.2-.95 15.4 2.55 20.45 1.699 2.5 3.747 5.25 6.445 5.151 2.55-.1 3.549-1.65 6.647-1.65 3.097 0 3.997 1.65 6.696 1.6 2.798-.05 4.548-2.5 6.247-5 1.95-2.85 2.747-5.6 2.797-5.75-.05-.05-5.396-2.101-5.446-8.251-.05-5.15 4.198-7.6 4.398-7.751-2.399-3.548-6.147-3.948-7.447-4.048"/>
                    </g>
                    <g>
                      <path fill="#000" d="M78.973 32.11c7.278 0 12.347 5.017 12.347 12.321 0 7.33-5.173 12.373-12.529 12.373h-8.058V69.62h-5.822V32.11h14.062zm-8.24 19.807h6.68c5.07 0 7.954-2.729 7.954-7.46 0-4.73-2.885-7.434-7.928-7.434h-6.706v14.894z"/>
                      <path fill="#000" d="M92.764 61.847c0-4.809 3.665-7.564 10.423-7.98l7.252-.442v-2.08c0-3.04-2.001-4.704-5.562-4.704-2.938 0-5.07 1.507-5.51 3.82h-5.252c.157-4.86 4.731-8.395 10.918-8.395 6.654 0 10.995 3.483 10.995 8.89v18.663h-5.38v-4.497h-.13c-1.534 2.937-4.914 4.782-8.579 4.782-5.406 0-9.175-3.222-9.175-8.057zm17.675-2.417v-2.106l-6.472.416c-3.64.234-5.536 1.585-5.536 3.95 0 2.288 1.975 3.77 5.068 3.77 3.95 0 6.94-2.522 6.94-6.03z"/>
                      <path fill="#000" d="M120.975 79.652v-4.496c.364.051 1.247.103 1.715.103 2.573 0 4.029-1.09 4.913-3.899l.52-1.663-9.852-27.293h6.082l6.863 22.146h.13l6.862-22.146h5.927l-10.216 28.67c-2.34 6.577-5.017 8.735-10.683 8.735-.442 0-1.872-.052-2.261-.157z"/>
                    </g>
                  </g>
                </svg>
              </li>
              <li>
                <svg className={`payment-icon ${styles.paymentIcon}`} xmlns="http://www.w3.org/2000/svg" aria-labelledby="pi-visa" role="img" viewBox="0 0 38 24" width="38" height="24">
                  <title id="pi-visa">Visa</title>
                  <path opacity=".07" d="M35 0H3C1.3 0 0 1.3 0 3v18c0 1.7 1.4 3 3 3h32c1.7 0 3-1.3 3-3V3c0-1.7-1.4-3-3-3z"/>
                  <path fill="#fff" d="M35 1c1.1 0 2 .9 2 2v18c0 1.1-.9 2-2 2H3c-1.1 0-2-.9-2-2V3c0-1.1.9-2 2-2h32"/>
                  <path d="M28.3 10.1H28c-.4 1-.7 1.5-1 3h1.9c-.3-1.5-.3-2.2-.6-3zm2.9 5.9h-1.7c-.1 0-.1 0-.2-.1l-.2-.9-.1-.2h-2.4c-.1 0-.2 0-.2.2l-.3.9c0 .1-.1.1-.1.1h-2.1l.2-.5L27 8.7c0-.5.3-.7.8-.7h1.5c.1 0 .2 0 .2.2l1.4 6.5c.1.4.2.7.2 1.1.1.1.1.1.1.2zm-13.4-.3l.4-1.8c.1 0 .2.1.2.1.7.3 1.4.5 2.1.4.2 0 .5-.1.7-.2.5-.2.5-.7.1-1.1-.2-.2-.5-.3-.8-.5-.4-.2-.8-.4-1.1-.7-1.2-1-.8-2.4-.1-3.1.6-.4.9-.8 1.7-.8 1.2 0 2.5 0 3.1.2h.1c-.1.6-.2 1.1-.4 1.7-.5-.2-1-.4-1.5-.4-.3 0-.6 0-.9.1-.2 0-.3.1-.4.2-.2.2-.2.5 0 .7l.5.4c.4.2.8.4 1.1.6.5.3 1 .8 1.1 1.4.2.9-.1 1.7-.9 2.3-.5.4-.7.6-1.4.6-1.4 0-2.5.1-3.4-.2-.1.2-.1.2-.2.1zm-3.5.3c.1-.7.1-.7.2-1 .5-2.2 1-4.5 1.4-6.7.1-.2.1-.3.3-.3H18c-.2 1.2-.4 2.1-.7 3.2-.3 1.5-.6 3-1 4.5 0 .2-.1.2-.3.2M5 8.2c0-.1.2-.2.3-.2h3.4c.5 0 .9.3 1 .8l.9 4.4c0 .1 0 .1.1.2 0-.1.1-.1.1-.1l2.1-5.1c-.1-.1 0-.2.1-.2h2.1c0 .1 0 .1-.1.2l-3.1 7.3c-.1.2-.1.3-.2.4-.1.1-.3 0-.5 0H9.7c-.1 0-.2 0-.2-.2L7.9 9.5c-.2-.2-.5-.5-.9-.6-.6-.3-1.7-.5-1.9-.5L5 8.2z" fill="#142688"/>
                </svg>
              </li>
            </ul>
          </div>

        </div>

        <hr className={`footer__hr ${styles.footerHr}`} data-cc-animate/>
        
        {/* Footer Base */}
        <div className={`footer__base grid grid-cols-1 lg:grid-cols-2 gap-x-theme gap-y-6 text-xs ${styles.footerBase}`} data-cc-animate>
          
          <div>
            <span>
              &copy;2025 <Link href="/">Life Ionizers™</Link>.
            </span>
            <span>
              <a target="_blank" rel="nofollow" href="https://www.shopify.com?utm_campaign=poweredby&utm_medium=shopify&utm_source=onlinestore">Powered by Shopify</a>
            </span>
          </div>

          <div>
            <ul className={`footer-sublinks flex flex-wrap gap-x-theme ${styles.footerSublinks}`} role="list">
              <li className={`footer-sublinks__item ${styles.footerSublinksItem}`}>
                <Link href="/policies/privacy-policy">Privacy Policy</Link>
              </li>
              <li className={`footer-sublinks__item ${styles.footerSublinksItem}`}>
                <Link href="/pages/warranty-and-return-policy">Warranty & Return Policy</Link>
              </li>
              <li className={`footer-sublinks__item ${styles.footerSublinksItem}`}>
                <Link href="/policies/terms-of-service">Terms Of Service</Link>
              </li>
              <li className={`footer-sublinks__item ${styles.footerSublinksItem}`}>
                <Link href="/pages/warranty-registration">Warranty Registration</Link>
              </li>
            </ul>
          </div>
        </div>
        
      </div>
    </footer>
  );
};

export default Footer;