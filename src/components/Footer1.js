"use client";
import Link from 'next/link';
import footerStyle from '@/styles/Footer.module.css';

const Footer = () => {
  return (
    <div id="shopify-section-sections--23644531392800__footer" className="shopify-section shopify-section-group-footer-group cc-footer">
      <footer className="footer bg-theme-bg text-theme-text">
        <div className="container">
          <div className="footer__main md:flex md:flex-wrap mb-10 md:mb-6">
            {/* Company Info Section - Start */}
            <div
              className="footer-col footer-col--text footer-col--not-collapsed cc-animate-init"
              data-cc-animate=""
              data-cc-animate-delay="0.07s"
              style={{ animationDelay: '0.07s' }}
            >
              <div className="footer-block mb-8 text-start">
                <div className="media relative" style={{ maxWidth: '230px' }}>
                  {/* Logo Placeholder - Replace with your logo JSX */}
                  <div className="logo-placeholder h-8 bg-gray-200 flex items-center justify-center">
                    Logo Here
                  </div>
                </div>
                <div className="footer-block__text rte">
                  <p>Elevate your health with Life Ionizer! Our premium alkaline water and innovative products boost hydration, energy, and support your wellness journey.</p>
                  <p>Ready? Contact us now: 866-536-3518</p>
                </div>
                <div className="footer-block__btns footer-block__social">
                  <ul className="social inline-flex flex-wrap justify-start">
                    {/* Social Icons - Facebook */}
                    <li>
                      <a
                        className="social__link flex items-center justify-center"
                        href="https://www.facebook.com/LifeIonizers/"
                        target="_blank"
                        rel="noopener"
                        title="Life Ionizers™ on Facebook"
                      >
                        <svg width="24" height="24" viewBox="0 0 14222 14222" fill="currentColor" aria-hidden="true" focusable="false" role="presentation" className="icon">
                          <path d="M14222 7112c0 3549.352-2600.418 6491.344-6000 7024.72V9168h1657l315-2056H8222V5778c0-562 275-1111 1159-1111h897V2917s-814-139-1592-139c-1624 0-2686 984-2686 2767v1567H4194v2056h1806v4968.72C2600.418 13603.344 0 10661.352 0 7112 0 3184.703 3183.703 1 7111 1s7111 3183.703 7111 7111Zm-8222 7025c362 57 733 86 1111 86-377.945 0-749.003-29.485-1111-86.28Zm2222 0v-.28a7107.458 7107.458 0 0 1-167.717 24.267A7407.158 7407.158 0 0 0 8222 14137Zm-167.717 23.987C7745.664 14201.89 7430.797 14223 7111 14223c319.843 0 634.675-21.479 943.283-62.013Z"></path>
                        </svg>
                        <span className="visually-hidden">Facebook</span>
                      </a>
                    </li>
                    {/* Social Icons - YouTube */}
                    <li>
                      <a
                        className="social__link flex items-center justify-center"
                        href="https://www.youtube.com/channel/UCxX8o4nyVvgof_XPtHCPb5Q"
                        target="_blank"
                        rel="noopener"
                        title="Life Ionizers™ on YouTube"
                      >
                        <svg width="24" height="17" viewBox="0 0 48 34" fill="currentColor" aria-hidden="true" focusable="false" role="presentation" className="icon">
                          <path d="m19.044 23.27-.001-13.582 12.968 6.814-12.967 6.768ZM47.52 7.334s-.47-3.33-1.908-4.798C43.787.61 41.74.601 40.803.49 34.086 0 24.01 0 24.01 0h-.02S13.914 0 7.197.49c-.939.11-2.984.12-4.81 2.045C.947 4.003.48 7.334.48 7.334S0 11.247 0 15.158v3.668c0 3.912.48 7.823.48 7.823s.468 3.331 1.906 4.798c1.827 1.926 4.226 1.866 5.294 2.067C11.52 33.885 24 34 24 34s10.086-.015 16.803-.505c.938-.113 2.984-.122 4.809-2.048 1.439-1.467 1.908-4.798 1.908-4.798s.48-3.91.48-7.823v-3.668c0-3.911-.48-7.824-.48-7.824Z"></path>
                        </svg>
                        <span className="visually-hidden">YouTube</span>
                      </a>
                    </li>
                    {/* Social Icons - Instagram */}
                    <li>
                      <a
                        className="social__link flex items-center justify-center"
                        href="https://www.instagram.com/lifeionizer/"
                        target="_blank"
                        rel="noopener"
                        title="Life Ionizers™ on Instagram"
                      >
                        <svg width="24" height="24" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" focusable="false" role="presentation" className="icon">
                          <circle cx="15.238" cy="4.948" r="1.238"></circle>
                          <path d="M19.47 3.444A5.11 5.11 0 0 0 16.548.527a7.351 7.351 0 0 0-2.43-.466C13.05.014 12.713 0 9.999 0c-2.712 0-3.057 0-4.12.06A7.351 7.351 0 0 0 3.45.528 5.11 5.11 0 0 0 .528 3.444 7.317 7.317 0 0 0 .06 5.87C.014 6.936 0 7.274 0 9.982s0 3.053.06 4.113c.018.829.176 1.649.468 2.425a5.11 5.11 0 0 0 2.922 2.917 7.35 7.35 0 0 0 2.429.5c1.069.047 1.407.06 4.12.06s3.058 0 4.12-.06a7.351 7.351 0 0 0 2.429-.466 5.11 5.11 0 0 0 2.922-2.918 7.31 7.31 0 0 0 .467-2.424c.047-1.067.06-1.405.06-4.113s0-3.053-.06-4.113a7.317 7.317 0 0 0-.467-2.459zm-1.437 10.537a5.439 5.439 0 0 1-.34 1.843 3.262 3.262 0 0 1-1.87 1.87 5.451 5.451 0 0 1-1.825.34c-1.04.046-1.332.06-3.996.06-2.664 0-2.937 0-3.995-.06a5.451 5.451 0 0 1-1.825-.34 3.255 3.255 0 0 1-1.878-1.87 5.439 5.439 0 0 1-.34-1.823c-.046-1.038-.06-1.33-.06-3.992s0-2.934.06-3.992c.006-.63.121-1.253.34-1.844a3.255 3.255 0 0 1 1.878-1.87 5.451 5.451 0 0 1 1.825-.339c1.038-.046 1.331-.06 3.995-.06s2.937 0 3.996.06c.623.008 1.24.123 1.824.34.86.331 1.54 1.01 1.872 1.87.216.583.331 1.2.34 1.823.046 1.038.06 1.33.06 3.992 0 2.661 0 2.948-.047 3.992h-.014z"></path>
                          <path d="M9.991 14.753a4.761 4.761 0 1 1 0-9.523 4.761 4.761 0 0 1 0 9.523zm0-1.905a2.857 2.857 0 1 0 0-5.713 2.857 2.857 0 0 0 0 5.713z"></path>
                        </svg>
                        <span className="visually-hidden">Instagram</span>
                      </a>
                    </li>
                    {/* Social Icons - Pinterest */}
                    <li>
                      <a
                        className="social__link flex items-center justify-center"
                        href="https://www.pinterest.com/lifeionizers/"
                        target="_blank"
                        rel="noopener"
                        title="Life Ionizers™ on Pinterest"
                      >
                        <svg width="24" height="24" viewBox="0 0 48 48" fill="currentColor" aria-hidden="true" focusable="false" role="presentation" className="icon">
                          <path d="M24.001 0C10.748 0 0 10.745 0 24.001c0 9.825 5.91 18.27 14.369 21.981-.068-1.674-.012-3.689.415-5.512.462-1.948 3.087-13.076 3.087-13.076s-.765-1.533-.765-3.799c0-3.556 2.064-6.212 4.629-6.212 2.182 0 3.237 1.64 3.237 3.604 0 2.193-1.4 5.476-2.12 8.515-.6 2.549 1.276 4.623 3.788 4.623 4.547 0 7.61-5.84 7.61-12.76 0-5.258-3.543-9.195-9.986-9.195-7.279 0-11.815 5.427-11.815 11.49 0 2.094.616 3.567 1.581 4.708.446.527.505.736.344 1.34-.113.438-.378 1.505-.488 1.925-.16.607-.652.827-1.2.601-3.355-1.369-4.916-5.04-4.916-9.17 0-6.816 5.75-14.995 17.152-14.995 9.164 0 15.195 6.636 15.195 13.75 0 9.416-5.233 16.45-12.952 16.45-2.588 0-5.026-1.4-5.862-2.99 0 0-1.394 5.53-1.688 6.596-.508 1.85-1.504 3.7-2.415 5.14 2.159.638 4.44.985 6.801.985C37.255 48 48 37.255 48 24.001 48 10.745 37.255 0 24.001 0"></path>
                        </svg>
                        <span className="visually-hidden">Pinterest</span>
                      </a>
                    </li>
                    {/* Social Icons - Twitter */}
                    <li>
                      <a
                        className="social__link flex items-center justify-center"
                        href="https://twitter.com/life_ionizers"
                        target="_blank"
                        rel="noopener"
                        title="Life Ionizers™ on Twitter"
                      >
                        <svg fill="currentColor" width="40" height="40" viewBox="1 1 22 22" aria-hidden="true" focusable="false" role="presentation" className="icon">
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path>
                        </svg>
                        <span className="visually-hidden">Twitter</span>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            {/* Company Info Section - End */}
            {/* Quick Links Section */}
            <div
              className="footer-col footer-col--links footer-col--collapsed cc-animate-init"
              data-cc-animate=""
              data-cc-animate-delay="0.14s"
              style={{ animationDelay: '0.14s' }}
            >
              <details className="footer-menu disclosure footer-menu--first" open>
                <summary tabIndex="-1">
                  <div className="flex justify-between items-center">
                    <h2 className="disclosure__title font-body font-bold text-h6 regular-text">Quick Links</h2>
                    <span className="disclosure__toggle">
                      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false" role="presentation" className="icon">
                        <path d="M20 8.5 12.5 16 5 8.5" stroke="currentColor" strokeWidth="1.5" fill="none"></path>
                      </svg>
                    </span>
                  </div>
                </summary>
                <div className="disclosure__panel has-motion">
                  <ul className="footer-menu__links disclosure__content" role="list">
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
            </div>
            {/* Quick Links Section - End */}
            {/* Our Policies Section */}
            <div
              className="footer-col footer-col--links footer-col--collapsed cc-animate-init"
              data-cc-animate=""
              data-cc-animate-delay="0.21s"
              style={{ animationDelay: '0.21s' }}
            >
              <details className="footer-menu disclosure" open>
                <summary tabIndex="-1">
                  <div className="flex justify-between items-center">
                    <h2 className="disclosure__title font-body font-bold text-h6 regular-text">Our Policies</h2>
                    <span className="disclosure__toggle">
                      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false" role="presentation" className="icon">
                        <path d="M20 8.5 12.5 16 5 8.5" stroke="currentColor" strokeWidth="1.5" fill="none"></path>
                      </svg>
                    </span>
                  </div>
                </summary>
                <div className="disclosure__panel has-motion">
                  <ul className="footer-menu__links disclosure__content" role="list">
                    <li>
                      <Link href="/policies/privacy-policy">Privacy Policy</Link>
                    </li>
                    <li>
                      <Link href="/pages/warranty-and-return-policy">Warranty &amp; Return Policy</Link>             
                    </li>
                    <li>
                      <Link href="/policies/terms-of-service">Terms of Service</Link>
                    </li>
                    <li>
                      <Link href="/policies/shipping-policy">Shipping Policy</Link>
                    </li>
                    <li>
                      <Link href="/pages/contact">Contact Us</Link>
                    </li>
                  </ul>
                </div>
              </details>
            </div>
            {/* Our Policies Section - End */}
            {/* Newsletter Signup Section */}
            <div
              className="footer-col footer-col--newsletter footer-col--collapsed cc-animate-init"
              data-cc-animate=""
              data-cc-animate-delay="0.28s"
              style={{ animationDelay: '0.28s' }}
            >
              <details className="footer-menu disclosure" open>
                <summary tabIndex="-1">
                  <div className="flex justify-between items-center">
                    <h2 className="disclosure__title font-body font-bold text-h6 regular-text">Newsletter Signup</h2>
                    <span className="disclosure__toggle">
                      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false" role="presentation" className="icon">
                        <path d="M20 8.5 12.5 16 5 8.5" stroke="currentColor" strokeWidth="1.5" fill="none"></path>
                      </svg>
                    </span>
                  </div>
                </summary>
                <div className="disclosure__panel has-motion">
                  <div className="footer-newsletter disclosure__content">
                    <p className="footer-newsletter__text">Sign up for exclusive offers, new product updates, and wellness tips!</p>
                    <form action="/contact" method="post" className="footer-newsletter__form">
                      <input
                        type="hidden"
                        name="form_type"
                        value="customer"
                      />
                      <input
                        type="hidden"
                        name="utf8"
                        value="✓"
                      />
                      <div className="footer-newsletter__input-wrapper">
                        <input
                          type="email"
                          name="contact[email]"
                          id="Newsletter-email"
                          className="footer-newsletter__input"
                          placeholder="Enter your email"
                          required
                          autoComplete="email"
                        />
                        <button type="submit" className="footer-newsletter__submit btn btn--secondary">
                          Subscribe
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </details>
            </div>
            {/* Newsletter Signup Section - End */}
          </div>
          {/* footer__main - End */}
          {/* Localization Section */}
          <div className="footer__localization lg:grid-cols-2">
            <div className="footer-localization__block">
              <div className="footer-localization__title">
                <span className="visually-hidden">Currency</span>
                <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false" role="presentation" className="icon">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path>
                </svg>
              </div>
              <div className="footer-localization__select">
                <select
                  id="FooterCountrySelector"
                  className="footer-localization__select-select"
                  aria-invalid="false"
                >
                  <option value="USD">United States (USD $)</option>
                  {/* Additional options will be populated by script */}
                </select>
                <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false" role="presentation" className="footer-localization__select-icon">
                  <path d="M7 10l5 5 5-5z"></path>
                </svg>
              </div>
            </div>
            <div className="footer-localization__block">
              <div className="footer-localization__title">
                <span className="visually-hidden">Language</span>
                <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false" role="presentation" className="icon">
                  <path d="M12.87 15.07l-2.54-2.51.7-.71 1.76 1.75 4.15-4.14-.71-.71-3.45 3.45-1.41-1.41-3.33 3.31 1.41 1.41 2.09-2.08zm4.45-8.7L5.78 5.24l.45-1.06 16.97 7.33-.42 1.05-15.24-6.67.45-1.05 15.25 6.66-.45 1.05-4.95-2.14-4.96 2.14-.47-1.1 10.68 4.61-1.32-.65z"></path>
                </svg>
              </div>
              <div className="footer-localization__select">
                <select
                  id="FooterLanguageSelector"
                  className="footer-localization__select-select"
                  aria-invalid="false"
                >
                  <option value="en">English</option>
                  {/* Additional languages can be added */}
                </select>
                <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false" role="presentation" className="footer-localization__select-icon">
                  <path d="M7 10l5 5 5-5z"></path>
                </svg>
              </div>
            </div>
          </div>
          {/* Embedded Script for Dynamic Localization (Original JS Logic) */}
          {/*<script
            dangerouslySetInnerHTML={{
              __html: `
                (function() {
                  var countries = [];
                  var defaultCountry = 'US';
                  var defaultLocale = 'en';
                  // Fetch countries dynamically (mimics Shopify API call)
                  fetch('/api/countries') // Replace with your API endpoint
                    .then(response => response.json())
                    .then(data => {
                      countries = data.countries;
                      updateCountrySelector();
                    })
                    .catch(() => {
                      // Fallback to static if API fails
                      countries = [{ isoCode: 'US', name: 'United States', currency: 'USD $' }];
                      updateCountrySelector();
                    });

                  function updateCountrySelector() {
                    var select = document.getElementById('FooterCountrySelector');
                    select.innerHTML = '';
                    countries.forEach(country => {
                      var option = document.createElement('option');
                      option.value = country.currency;
                      option.textContent = country.name + ' (' + country.currency + ')';
                      if (country.isoCode === defaultCountry) option.selected = true;
                      select.appendChild(option);
                    });
                    // Trigger change event for currency update
                    select.dispatchEvent(new Event('change'));
                  }

                  // Language selector logic (static for now)
                  var langSelect = document.getElementById('FooterLanguageSelector');
                  langSelect.addEventListener('change', function() {
                    // Handle language change (e.g., redirect or update localStorage)
                    document.documentElement.lang = this.value;
                  });

                  // Currency change handler
                  document.getElementById('FooterCountrySelector').addEventListener('change', function() {
                    // Update currency in localStorage or cookie
                    localStorage.setItem('currency', this.value);
                    // Optionally reload page or update prices dynamically
                    window.location.reload();
                  });
                })();
              `
            }}
          />*/}
          {/* Payment Methods Section */}
          <div className="footer__payments lg:grid-cols-2">
            <div className="footer-payments__block">
              <h3 className="footer-payments__title">Accepted Payment Methods</h3>
              <ul className="footer-payments__list inline-flex flex-wrap justify-center">
                {/* Amazon Pay */}
                <li className="footer-payments__item">
                  <svg width="38" height="24" viewBox="0 0 38 24" fill="currentColor" aria-hidden="true" focusable="false" role="presentation" className="icon">
                    <path d="M37.95 0H.05C.02 0 0 .02 0 .05v23.9c0 .03.02.05.05.05h37.9c.03 0 .05-.02.05-.05V.05C38 .02 37.98 0 37.95 0ZM9.5 6.5h-5v11h5v-11ZM14 6.5h-3.5v11H14v-3h-2v-2h2v-2h-2v-2h2v-2ZM28.5 17.5c-1.5 0-2.5-1-2.5-2.5s1-2.5 2.5-2.5 2.5 1 2.5 2.5-1 2.5-2.5 2.5ZM19 17.5c-1.5 0-2.5-1-2.5-2.5s1-2.5 2.5-2.5 2.5 1 2.5 2.5-1 2.5-2.5 2.5ZM33.5 17.5c-1.5 0-2.5-1-2.5-2.5s1-2.5 2.5-2.5 2.5 1 2.5 2.5-1 2.5-2.5 2.5Z"></path>
                  </svg>
                </li>
                {/* American Express */}
                <li className="footer-payments__item">
                  <svg width="38" height="24" viewBox="0 0 38 24" fill="currentColor" aria-hidden="true" focusable="false" role="presentation" className="icon">
                    <path d="M37.95 0H.05C.02 0 0 .02 0 .05v23.9c0 .03.02.05.05.05h37.9c.03 0 .05-.02.05-.05V.05C38 .02 37.98 0 37.95 0ZM9.5 6.5h-5v11h5v-11ZM14 6.5h-3.5v11H14v-3h-2v-2h2v-2h-2v-2h2v-2ZM28.5 17.5c-1.5 0-2.5-1-2.5-2.5s1-2.5 2.5-2.5 2.5 1 2.5 2.5-1 2.5-2.5 2.5ZM19 17.5c-1.5 0-2.5-1-2.5-2.5s1-2.5 2.5-2.5 2.5 1 2.5 2.5-1 2.5-2.5 2.5ZM33.5 17.5c-1.5 0-2.5-1-2.5-2.5s1-2.5 2.5-2.5 2.5 1 2.5 2.5-1 2.5-2.5 2.5Z"></path>
                  </svg>
                </li>
                {/* Apple Pay */}
                <li className="footer-payments__item">
                  <svg width="38" height="24" viewBox="0 0 38 24" fill="currentColor" aria-hidden="true" focusable="false" role="presentation" className="icon">
                    <path d="M37.95 0H.05C.02 0 0 .02 0 .05v23.9c0 .03.02.05.05.05h37.9c.03 0 .05-.02.05-.05V.05C38 .02 37.98 0 37.95 0ZM9.5 6.5h-5v11h5v-11ZM14 6.5h-3.5v11H14v-3h-2v-2h2v-2h-2v-2h2v-2ZM28.5 17.5c-1.5 0-2.5-1-2.5-2.5s1-2.5 2.5-2.5 2.5 1 2.5 2.5-1 2.5-2.5 2.5ZM19 17.5c-1.5 0-2.5-1-2.5-2.5s1-2.5 2.5-2.5 2.5 1 2.5 2.5-1 2.5-2.5 2.5ZM33.5 17.5c-1.5 0-2.5-1-2.5-2.5s1-2.5 2.5-2.5 2.5 1 2.5 2.5-1 2.5-2.5 2.5Z"></path>
                  </svg>
                </li>
                {/* Add more payment SVGs here if needed (Bancontact, Diners Club, Discover, Google Pay, iDEAL, Mastercard, Shop Pay, Visa) - Use similar structure with actual paths from your original HTML */}
                {/* Example for Visa */}
                <li className="footer-payments__item">
                  <svg width="38" height="24" viewBox="0 0 38 24" fill="currentColor" aria-hidden="true" focusable="false" role="presentation" className="icon">
                    <path d="M37.95 0H.05C.02 0 0 .02 0 .05v23.9c0 .03.02.05.05.05h37.9c.03 0 .05-.02.05-.05V.05C38 .02 37.98 0 37.95 0Z"></path>
                  </svg>
                </li>
              </ul>
            </div>
          </div>

          {/* Copyright Section */}
          <div className="footer__copyright">
            <p className="footer-copyright__text">
              &copy; 2025 Life Ionizer. All rights reserved. | Designed by <a href="https://example.com" target="_blank" rel="noopener">Your Designer</a>
            </p>
          </div>

        </div>
      </footer>
    </div>
  );
};

export default Footer;





/*
  <footer class="footer bg-theme-bg text-theme-text">
  <div class="container"><div class="footer__main md:flex md:flex-wrap mb-10 md:mb-6"><div class="footer-col footer-col--text footer-col--not-collapsed cc-animate-init" data-cc-animate="" data-cc-animate-delay="0.07s" style="animation-delay: 0.07s;">
                <div class="footer-block mb-8 text-start"><div class="media relative" style="max-width: 230px;">
                <img src="data:image/png;base64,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" class="footer-block__image" style="object-position: 50.0% 50.0%" loading="lazy" width="230" height="32" alt="Life Ionizer">
                </div><div class="footer-block__text rte">
                  <p>Elevate your health with Life Ionizer! Our premium alkaline water and innovative products boost hydration, energy, and support your wellness journey. </p><p>Ready? Contact us now: 866-536-3518</p>
                </div><div class="footer-block__btns footer-block__social">
                  <ul class="social inline-flex flex-wrap justify-start"><li>
  <a class="social__link flex items-center justify-center" href="https://www.facebook.com/LifeIonizers/" target="_blank" rel="noopener" title="Life Ionizers™  on Facebook"><svg width="24" height="24" viewBox="0 0 14222 14222" fill="currentColor" aria-hidden="true" focusable="false" role="presentation" class="icon"><path d="M14222 7112c0 3549.352-2600.418 6491.344-6000 7024.72V9168h1657l315-2056H8222V5778c0-562 275-1111 1159-1111h897V2917s-814-139-1592-139c-1624 0-2686 984-2686 2767v1567H4194v2056h1806v4968.72C2600.418 13603.344 0 10661.352 0 7112 0 3184.703 3183.703 1 7111 1s7111 3183.703 7111 7111Zm-8222 7025c362 57 733 86 1111 86-377.945 0-749.003-29.485-1111-86.28Zm2222 0v-.28a7107.458 7107.458 0 0 1-167.717 24.267A7407.158 7407.158 0 0 0 8222 14137Zm-167.717 23.987C7745.664 14201.89 7430.797 14223 7111 14223c319.843 0 634.675-21.479 943.283-62.013Z"></path></svg><span class="visually-hidden">Facebook</span>
  </a>
</li><li>
  <a class="social__link flex items-center justify-center" href="https://www.youtube.com/channel/UCxX8o4nyVvgof_XPtHCPb5Q" target="_blank" rel="noopener" title="Life Ionizers™  on YouTube"><svg width="24" height="17" viewBox="0 0 48 34" fill="currentColor" aria-hidden="true" focusable="false" role="presentation" class="icon"><path d="m19.044 23.27-.001-13.582 12.968 6.814-12.967 6.768ZM47.52 7.334s-.47-3.33-1.908-4.798C43.787.61 41.74.601 40.803.49 34.086 0 24.01 0 24.01 0h-.02S13.914 0 7.197.49c-.939.11-2.984.12-4.81 2.045C.947 4.003.48 7.334.48 7.334S0 11.247 0 15.158v3.668c0 3.912.48 7.823.48 7.823s.468 3.331 1.906 4.798c1.827 1.926 4.226 1.866 5.294 2.067C11.52 33.885 24 34 24 34s10.086-.015 16.803-.505c.938-.113 2.984-.122 4.809-2.048 1.439-1.467 1.908-4.798 1.908-4.798s.48-3.91.48-7.823v-3.668c0-3.911-.48-7.824-.48-7.824Z"></path></svg><span class="visually-hidden">YouTube</span>
  </a>
</li><li>
  <a class="social__link flex items-center justify-center" href="https://www.instagram.com/lifeionizer/" target="_blank" rel="noopener" title="Life Ionizers™  on Instagram"><svg width="24" height="24" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" focusable="false" role="presentation" class="icon"><circle cx="15.238" cy="4.948" r="1.238"></circle><path d="M19.47 3.444A5.11 5.11 0 0 0 16.548.527a7.351 7.351 0 0 0-2.43-.466C13.05.014 12.713 0 9.999 0c-2.712 0-3.057 0-4.12.06A7.351 7.351 0 0 0 3.45.528 5.11 5.11 0 0 0 .528 3.444 7.317 7.317 0 0 0 .06 5.87C.014 6.936 0 7.274 0 9.982s0 3.053.06 4.113c.018.829.176 1.649.468 2.425a5.11 5.11 0 0 0 2.922 2.917 7.35 7.35 0 0 0 2.429.5c1.069.047 1.407.06 4.12.06s3.058 0 4.12-.06a7.351 7.351 0 0 0 2.429-.466 5.11 5.11 0 0 0 2.922-2.918 7.31 7.31 0 0 0 .467-2.424c.047-1.067.06-1.405.06-4.113s0-3.053-.06-4.113a7.317 7.317 0 0 0-.467-2.459zm-1.437 10.537a5.439 5.439 0 0 1-.34 1.843 3.262 3.262 0 0 1-1.87 1.87 5.451 5.451 0 0 1-1.825.34c-1.04.046-1.332.06-3.996.06-2.664 0-2.937 0-3.995-.06a5.451 5.451 0 0 1-1.825-.34 3.255 3.255 0 0 1-1.878-1.87 5.439 5.439 0 0 1-.34-1.823c-.046-1.038-.06-1.33-.06-3.992s0-2.934.06-3.992c.006-.63.121-1.253.34-1.844a3.255 3.255 0 0 1 1.878-1.87 5.451 5.451 0 0 1 1.825-.339c1.038-.046 1.331-.06 3.995-.06s2.937 0 3.996.06c.623.008 1.24.123 1.824.34.86.331 1.54 1.01 1.872 1.87.216.583.331 1.2.34 1.823.046 1.038.06 1.33.06 3.992 0 2.661 0 2.948-.047 3.992h-.014z"></path><path d="M9.991 14.753a4.761 4.761 0 1 1 0-9.523 4.761 4.761 0 0 1 0 9.523zm0-1.905a2.857 2.857 0 1 0 0-5.713 2.857 2.857 0 0 0 0 5.713z"></path></svg><span class="visually-hidden">Instagram</span>
  </a>
</li><li>
  <a class="social__link flex items-center justify-center" href="https://www.pinterest.com/lifeionizers/" target="_blank" rel="noopener" title="Life Ionizers™  on Pinterest"><svg width="24" height="24" viewBox="0 0 48 48" fill="currentColor" aria-hidden="true" focusable="false" role="presentation" class="icon"><path d="M24.001 0C10.748 0 0 10.745 0 24.001c0 9.825 5.91 18.27 14.369 21.981-.068-1.674-.012-3.689.415-5.512.462-1.948 3.087-13.076 3.087-13.076s-.765-1.533-.765-3.799c0-3.556 2.064-6.212 4.629-6.212 2.182 0 3.237 1.64 3.237 3.604 0 2.193-1.4 5.476-2.12 8.515-.6 2.549 1.276 4.623 3.788 4.623 4.547 0 7.61-5.84 7.61-12.76 0-5.258-3.543-9.195-9.986-9.195-7.279 0-11.815 5.427-11.815 11.49 0 2.094.616 3.567 1.581 4.708.446.527.505.736.344 1.34-.113.438-.378 1.505-.488 1.925-.16.607-.652.827-1.2.601-3.355-1.369-4.916-5.04-4.916-9.17 0-6.816 5.75-14.995 17.152-14.995 9.164 0 15.195 6.636 15.195 13.75 0 9.416-5.233 16.45-12.952 16.45-2.588 0-5.026-1.4-5.862-2.99 0 0-1.394 5.53-1.688 6.596-.508 1.85-1.504 3.7-2.415 5.14 2.159.638 4.44.985 6.801.985C37.255 48 48 37.255 48 24.001 48 10.745 37.255 0 24.001 0"></path></svg><span class="visually-hidden">Pinterest</span>
  </a>
</li><li>
  <a class="social__link flex items-center justify-center" href="https://twitter.com/life_ionizers" target="_blank" rel="noopener" title="Life Ionizers™  on Twitter"><svg fill="currentColor" width="40" height="40" viewBox="1 1 22 22" aria-hidden="true" focusable="false" role="presentation" class="icon"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path></svg><span class="visually-hidden">Twitter</span>
  </a>
</li></ul>

                </div></div>
          </div><div class="footer-col footer-col--links footer-col--collapsed cc-animate-init" data-cc-animate="" data-cc-animate-delay="0.14s" style="animation-delay: 0.14s;">
              <footer-menu>
                <details class="footer-menu disclosure footer-menu--first" open="">
                  <summary tabindex="-1">
                    <div class="flex justify-between items-center">
                      <h2 class="disclosure__title font-body font-bold text-h6 regular-text">Quick Links</h2>
                      <span class="disclosure__toggle"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false" role="presentation" class="icon"><path d="M20 8.5 12.5 16 5 8.5" stroke="currentColor" stroke-width="1.5" fill="none"></path></svg>
</span>
                    </div>
                  </summary>
                  <div class="disclosure__panel has-motion">
                    <ul class="footer-menu__links disclosure__content" role="list"><li>
                          <a href=".">Home</a>
                        </li><li>
                          <a href="collections.html">Shop</a>
                        </li><li>
                          <a href="pages/faq.html">FAQs</a>
                        </li><li>
                          <a href="pages/about.html">Our History</a>
                        </li></ul>
                  </div>
                </details>
              </footer-menu>
            </div><div class="footer-col footer-col--links footer-col--collapsed cc-animate-init" data-cc-animate="" data-cc-animate-delay="0.21s" style="animation-delay: 0.21s;">
              <footer-menu>
                <details class="footer-menu disclosure" open="">
                  <summary tabindex="-1">
                    <div class="flex justify-between items-center">
                      <h2 class="disclosure__title font-body font-bold text-h6 regular-text">Our Policies</h2>
                      <span class="disclosure__toggle"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false" role="presentation" class="icon"><path d="M20 8.5 12.5 16 5 8.5" stroke="currentColor" stroke-width="1.5" fill="none"></path></svg>
</span>
                    </div>
                  </summary>
                  <div class="disclosure__panel has-motion">
                    <ul class="footer-menu__links disclosure__content" role="list"><li>
                          <a href="policies/privacy-policy.html">Privacy Policy</a>
                        </li><li>
                          <a href="pages/warranty-and-return-policy.html">Warranty &amp; Return Policy</a>
                        </li><li>
                          <a href="policies/terms-of-service.html">Terms Of Service</a>
                        </li><li>
                          <a href="pages/warranty-registration.html">Warranty Registration</a>
                        </li></ul>
                  </div>
                </details>
              </footer-menu>
            </div><div class="footer-col footer-col--newsletter footer-col--collapsed cc-animate-init" data-cc-animate="" data-cc-animate-delay="0.28s" style="animation-delay: 0.28s;"><footer-menu>
                <details class="footer-menu disclosure" open="">
                  <summary tabindex="-1">
                    <div class="flex justify-between items-center">
                      <h2 class="disclosure__title font-body font-bold text-h6 regular-text">
                        Newsletter
                      </h2>
                      <span class="disclosure__toggle"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false" role="presentation" class="icon"><path d="M20 8.5 12.5 16 5 8.5" stroke="currentColor" stroke-width="1.5" fill="none"></path></svg>
</span>
                    </div>
                  </summary>
                  <div class="disclosure__panel has-motion">
                    <div class="disclosure__content"><div class="rte">
                          <p>Sign up for exclusive offers, original stories, events and more.</p>
                        </div><form method="post" action="https://lifeionizers.com/contact" id="footer-signup_form" accept-charset="UTF-8" class="form" data-hs-cf-bound="true"><input type="hidden" name="form_type" value="customer"><input type="hidden" name="utf8" value="✓">
<input type="hidden" name="contact[tags]" value="prospect, newsletter">



<div class="form__field">
<label class="label visually-hidden" for="footer-signup">Email</label><div class="input-with-button"><input type="email" class="input w-full focus-inset" id="footer-signup" name="contact[email]" value="" placeholder="Your email" autocomplete="email" aria-required="true" required=""><button class="btn focus-inset has-ltr-icon">
        <span class="visually-hidden">Subscribe</span>
        <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5" fill="none" aria-hidden="true" focusable="false" role="presentation" class="icon"><path d="M4.696 12h14.686m-7.007-7.5 7.5 7.5-7.5 7.5"></path></svg>
      </button></div></div></form>

                    </div>
                  </div>
                </details>
              </footer-menu></div></div><div class="footer__meta grid grid-cols-1 lg:grid-cols-2 gap-x-theme gap-y-10 cc-animate-init" data-cc-animate=""><div class="footer__payment lg:col-start-2 lg:row-start-1 footer__payment--right">
        <span class="visually-hidden">Payment methods accepted</span>
        <ul class="payment-icons flex flex-wrap" role="list"><li><svg class="payment-icon" xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 38 24" width="38" height="24" aria-labelledby="pi-amazon"><title id="pi-amazon">Amazon</title><path d="M35 0H3C1.3 0 0 1.3 0 3v18c0 1.7 1.4 3 3 3h32c1.7 0 3-1.3 3-3V3c0-1.7-1.4-3-3-3z" fill="#000" fill-rule="nonzero" opacity=".07"></path><path d="M35 1c1.1 0 2 .9 2 2v18c0 1.1-.9 2-2 2H3c-1.1 0-2-.9-2-2V3c0-1.1.9-2 2-2h32" fill="#FFF" fill-rule="nonzero"></path><path d="M25.26 16.23c-1.697 1.48-4.157 2.27-6.275 2.27-2.97 0-5.644-1.3-7.666-3.463-.16-.17-.018-.402.173-.27 2.183 1.504 4.882 2.408 7.67 2.408 1.88 0 3.95-.46 5.85-1.416.288-.145.53.222.248.47v.001zm.706-.957c-.216-.328-1.434-.155-1.98-.078-.167.024-.193-.148-.043-.27.97-.81 2.562-.576 2.748-.305.187.272-.047 2.16-.96 3.063-.14.138-.272.064-.21-.12.205-.604.664-1.96.446-2.29h-.001z" fill="#F90" fill-rule="nonzero"></path><path d="M21.814 15.291c-.574-.498-.676-.73-.993-1.205-.947 1.012-1.618 1.315-2.85 1.315-1.453 0-2.587-.938-2.587-2.818 0-1.467.762-2.467 1.844-2.955.94-.433 2.25-.51 3.25-.628v-.235c0-.43.033-.94-.208-1.31-.212-.333-.616-.47-.97-.47-.66 0-1.25.353-1.392 1.085-.03.163-.144.323-.3.33l-1.677-.187c-.14-.033-.296-.153-.257-.38.386-2.125 2.223-2.766 3.867-2.766.84 0 1.94.234 2.604.9.842.82.762 1.918.762 3.11v2.818c0 .847.335 1.22.65 1.676.113.164.138.36-.003.482-.353.308-.98.88-1.326 1.2a.367.367 0 0 1-.414.038zm-1.659-2.533c.34-.626.323-1.214.323-1.918v-.392c-1.25 0-2.57.28-2.57 1.82 0 .782.386 1.31 1.05 1.31.487 0 .922-.312 1.197-.82z" fill="#221F1F"></path></svg>
</li><li><svg class="payment-icon" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="pi-american_express" viewBox="0 0 38 24" width="38" height="24"><title id="pi-american_express">American Express</title><path fill="#000" d="M35 0H3C1.3 0 0 1.3 0 3v18c0 1.7 1.4 3 3 3h32c1.7 0 3-1.3 3-3V3c0-1.7-1.4-3-3-3Z" opacity=".07"></path><path fill="#006FCF" d="M35 1c1.1 0 2 .9 2 2v18c0 1.1-.9 2-2 2H3c-1.1 0-2-.9-2-2V3c0-1.1.9-2 2-2h32Z"></path><path fill="#FFF" d="M22.012 19.936v-8.421L37 11.528v2.326l-1.732 1.852L37 17.573v2.375h-2.766l-1.47-1.622-1.46 1.628-9.292-.02Z"></path><path fill="#006FCF" d="M23.013 19.012v-6.57h5.572v1.513h-3.768v1.028h3.678v1.488h-3.678v1.01h3.768v1.531h-5.572Z"></path><path fill="#006FCF" d="m28.557 19.012 3.083-3.289-3.083-3.282h2.386l1.884 2.083 1.89-2.082H37v.051l-3.017 3.23L37 18.92v.093h-2.307l-1.917-2.103-1.898 2.104h-2.321Z"></path><path fill="#FFF" d="M22.71 4.04h3.614l1.269 2.881V4.04h4.46l.77 2.159.771-2.159H37v8.421H19l3.71-8.421Z"></path><path fill="#006FCF" d="m23.395 4.955-2.916 6.566h2l.55-1.315h2.98l.55 1.315h2.05l-2.904-6.566h-2.31Zm.25 3.777.875-2.09.873 2.09h-1.748Z"></path><path fill="#006FCF" d="M28.581 11.52V4.953l2.811.01L32.84 9l1.456-4.046H37v6.565l-1.74.016v-4.51l-1.644 4.494h-1.59L30.35 7.01v4.51h-1.768Z"></path></svg>
</li><li><svg class="payment-icon" version="1.1" xmlns="http://www.w3.org/2000/svg" role="img" x="0" y="0" width="38" height="24" viewBox="0 0 165.521 105.965" xml:space="preserve" aria-labelledby="pi-apple_pay"><title id="pi-apple_pay">Apple Pay</title><path fill="#000" d="M150.698 0H14.823c-.566 0-1.133 0-1.698.003-.477.004-.953.009-1.43.022-1.039.028-2.087.09-3.113.274a10.51 10.51 0 0 0-2.958.975 9.932 9.932 0 0 0-4.35 4.35 10.463 10.463 0 0 0-.975 2.96C.113 9.611.052 10.658.024 11.696a70.22 70.22 0 0 0-.022 1.43C0 13.69 0 14.256 0 14.823v76.318c0 .567 0 1.132.002 1.699.003.476.009.953.022 1.43.028 1.036.09 2.084.275 3.11a10.46 10.46 0 0 0 .974 2.96 9.897 9.897 0 0 0 1.83 2.52 9.874 9.874 0 0 0 2.52 1.83c.947.483 1.917.79 2.96.977 1.025.183 2.073.245 3.112.273.477.011.953.017 1.43.02.565.004 1.132.004 1.698.004h135.875c.565 0 1.132 0 1.697-.004.476-.002.952-.009 1.431-.02 1.037-.028 2.085-.09 3.113-.273a10.478 10.478 0 0 0 2.958-.977 9.955 9.955 0 0 0 4.35-4.35c.483-.947.789-1.917.974-2.96.186-1.026.246-2.074.274-3.11.013-.477.02-.954.022-1.43.004-.567.004-1.132.004-1.699V14.824c0-.567 0-1.133-.004-1.699a63.067 63.067 0 0 0-.022-1.429c-.028-1.038-.088-2.085-.274-3.112a10.4 10.4 0 0 0-.974-2.96 9.94 9.94 0 0 0-4.35-4.35A10.52 10.52 0 0 0 156.939.3c-1.028-.185-2.076-.246-3.113-.274a71.417 71.417 0 0 0-1.431-.022C151.83 0 151.263 0 150.698 0z"></path><path fill="#FFF" d="M150.698 3.532l1.672.003c.452.003.905.008 1.36.02.793.022 1.719.065 2.583.22.75.135 1.38.34 1.984.648a6.392 6.392 0 0 1 2.804 2.807c.306.6.51 1.226.645 1.983.154.854.197 1.783.218 2.58.013.45.019.9.02 1.36.005.557.005 1.113.005 1.671v76.318c0 .558 0 1.114-.004 1.682-.002.45-.008.9-.02 1.35-.022.796-.065 1.725-.221 2.589a6.855 6.855 0 0 1-.645 1.975 6.397 6.397 0 0 1-2.808 2.807c-.6.306-1.228.511-1.971.645-.881.157-1.847.2-2.574.22-.457.01-.912.017-1.379.019-.555.004-1.113.004-1.669.004H14.801c-.55 0-1.1 0-1.66-.004a74.993 74.993 0 0 1-1.35-.018c-.744-.02-1.71-.064-2.584-.22a6.938 6.938 0 0 1-1.986-.65 6.337 6.337 0 0 1-1.622-1.18 6.355 6.355 0 0 1-1.178-1.623 6.935 6.935 0 0 1-.646-1.985c-.156-.863-.2-1.788-.22-2.578a66.088 66.088 0 0 1-.02-1.355l-.003-1.327V14.474l.002-1.325a66.7 66.7 0 0 1 .02-1.357c.022-.792.065-1.717.222-2.587a6.924 6.924 0 0 1 .646-1.981c.304-.598.7-1.144 1.18-1.623a6.386 6.386 0 0 1 1.624-1.18 6.96 6.96 0 0 1 1.98-.646c.865-.155 1.792-.198 2.586-.22.452-.012.905-.017 1.354-.02l1.677-.003h135.875"></path><g><g><path fill="#000" d="M43.508 35.77c1.404-1.755 2.356-4.112 2.105-6.52-2.054.102-4.56 1.355-6.012 3.112-1.303 1.504-2.456 3.959-2.156 6.266 2.306.2 4.61-1.152 6.063-2.858"></path><path fill="#000" d="M45.587 39.079c-3.35-.2-6.196 1.9-7.795 1.9-1.6 0-4.049-1.8-6.698-1.751-3.447.05-6.645 2-8.395 5.1-3.598 6.2-.95 15.4 2.55 20.45 1.699 2.5 3.747 5.25 6.445 5.151 2.55-.1 3.549-1.65 6.647-1.65 3.097 0 3.997 1.65 6.696 1.6 2.798-.05 4.548-2.5 6.247-5 1.95-2.85 2.747-5.6 2.797-5.75-.05-.05-5.396-2.101-5.446-8.251-.05-5.15 4.198-7.6 4.398-7.751-2.399-3.548-6.147-3.948-7.447-4.048"></path></g><g><path fill="#000" d="M78.973 32.11c7.278 0 12.347 5.017 12.347 12.321 0 7.33-5.173 12.373-12.529 12.373h-8.058V69.62h-5.822V32.11h14.062zm-8.24 19.807h6.68c5.07 0 7.954-2.729 7.954-7.46 0-4.73-2.885-7.434-7.928-7.434h-6.706v14.894z"></path><path fill="#000" d="M92.764 61.847c0-4.809 3.665-7.564 10.423-7.98l7.252-.442v-2.08c0-3.04-2.001-4.704-5.562-4.704-2.938 0-5.07 1.507-5.51 3.82h-5.252c.157-4.86 4.731-8.395 10.918-8.395 6.654 0 10.995 3.483 10.995 8.89v18.663h-5.38v-4.497h-.13c-1.534 2.937-4.914 4.782-8.579 4.782-5.406 0-9.175-3.222-9.175-8.057zm17.675-2.417v-2.106l-6.472.416c-3.64.234-5.536 1.585-5.536 3.95 0 2.288 1.975 3.77 5.068 3.77 3.95 0 6.94-2.522 6.94-6.03z"></path><path fill="#000" d="M120.975 79.652v-4.496c.364.051 1.247.103 1.715.103 2.573 0 4.029-1.09 4.913-3.899l.52-1.663-9.852-27.293h6.082l6.863 22.146h.13l6.862-22.146h5.927l-10.216 28.67c-2.34 6.577-5.017 8.735-10.683 8.735-.442 0-1.872-.052-2.261-.157z"></path></g></g></svg>
</li><li><svg class="payment-icon" xmlns="http://www.w3.org/2000/svg" aria-labelledby="pi-bancontact" role="img" viewBox="0 0 38 24" width="38" height="24"><title id="pi-bancontact">Bancontact</title><path fill="#000" opacity=".07" d="M35 0H3C1.3 0 0 1.3 0 3v18c0 1.7 1.4 3 3 3h32c1.7 0 3-1.3 3-3V3c0-1.7-1.4-3-3-3z"></path><path fill="#fff" d="M35 1c1.1 0 2 .9 2 2v18c0 1.1-.9 2-2 2H3c-1.1 0-2-.9-2-2V3c0-1.1.9-2 2-2h32"></path><path d="M4.703 3.077h28.594c.139 0 .276.023.405.068.128.045.244.11.343.194a.9.9 0 0 1 .229.29c.053.107.08.223.08.34V20.03a.829.829 0 0 1-.31.631 1.164 1.164 0 0 1-.747.262H4.703a1.23 1.23 0 0 1-.405-.068 1.09 1.09 0 0 1-.343-.194.9.9 0 0 1-.229-.29.773.773 0 0 1-.08-.34V3.97c0-.118.027-.234.08-.342a.899.899 0 0 1 .23-.29c.098-.082.214-.148.342-.193a1.23 1.23 0 0 1 .405-.068Z" fill="#fff"></path><path d="M6.38 18.562v-3.077h1.125c.818 0 1.344.259 1.344.795 0 .304-.167.515-.401.638.338.132.536.387.536.734 0 .62-.536.91-1.37.91H6.38Zm.724-1.798h.537c.328 0 .468-.136.468-.387 0-.268-.255-.356-.599-.356h-.406v.743Zm0 1.262h.448c.438 0 .693-.093.693-.383 0-.286-.219-.404-.63-.404h-.51v.787Zm3.284.589c-.713 0-1.073-.295-1.073-.69 0-.436.422-.69 1.047-.695.156.002.31.014.464.035v-.105c0-.269-.183-.396-.531-.396a2.128 2.128 0 0 0-.688.105l-.13-.474a3.01 3.01 0 0 1 .9-.132c.767 0 1.147.343 1.147.936v1.222c-.214.093-.615.194-1.136.194Zm.438-.497v-.47a2.06 2.06 0 0 0-.37-.036c-.24 0-.427.08-.427.286 0 .185.156.281.432.281a.947.947 0 0 0 .365-.061Zm1.204.444v-2.106a3.699 3.699 0 0 1 1.177-.193c.76 0 1.198.316 1.198.9v1.399h-.719v-1.354c0-.303-.167-.444-.484-.444a1.267 1.267 0 0 0-.459.079v1.719h-.713Zm4.886-2.167-.135.479a1.834 1.834 0 0 0-.588-.11c-.422 0-.652.25-.652.664 0 .453.24.685.688.685.2-.004.397-.043.578-.114l.115.488a2.035 2.035 0 0 1-.75.128c-.865 0-1.365-.453-1.365-1.17 0-.712.495-1.182 1.323-1.182.27-.001.538.043.787.132Zm1.553 2.22c-.802 0-1.302-.47-1.302-1.178 0-.704.5-1.174 1.302-1.174.807 0 1.297.47 1.297 1.173 0 .708-.49 1.179-1.297 1.179Zm0-.502c.37 0 .563-.259.563-.677 0-.413-.193-.672-.563-.672-.364 0-.568.26-.568.672 0 .418.204.677.568.677Zm1.713.449v-2.106a3.699 3.699 0 0 1 1.177-.193c.76 0 1.198.316 1.198.9v1.399h-.719v-1.354c0-.303-.166-.444-.484-.444a1.268 1.268 0 0 0-.459.079v1.719h-.713Zm3.996.053c-.62 0-.938-.286-.938-.866v-.95h-.354v-.484h.355v-.488l.718-.03v.518h.578v.484h-.578v.94c0 .256.125.374.36.374.093 0 .185-.008.276-.026l.036.488c-.149.028-.3.041-.453.04Zm1.814 0c-.713 0-1.073-.295-1.073-.69 0-.436.422-.69 1.047-.695.155.002.31.014.464.035v-.105c0-.269-.183-.396-.532-.396a2.128 2.128 0 0 0-.687.105l-.13-.474a3.01 3.01 0 0 1 .9-.132c.766 0 1.146.343 1.146.936v1.222c-.213.093-.614.194-1.135.194Zm.438-.497v-.47a2.06 2.06 0 0 0-.37-.036c-.24 0-.427.08-.427.286 0 .185.156.281.432.281a.946.946 0 0 0 .365-.061Zm3.157-1.723-.136.479a1.834 1.834 0 0 0-.588-.11c-.422 0-.651.25-.651.664 0 .453.24.685.687.685.2-.004.397-.043.578-.114l.115.488a2.035 2.035 0 0 1-.75.128c-.865 0-1.365-.453-1.365-1.17 0-.712.495-1.182 1.323-1.182.27-.001.538.043.787.132Zm1.58 2.22c-.62 0-.938-.286-.938-.866v-.95h-.354v-.484h.354v-.488l.72-.03v.518h.577v.484h-.578v.94c0 .256.125.374.36.374.092 0 .185-.008.276-.026l.036.488c-.149.028-.3.041-.453.04Z" fill="#1E3764"></path><path d="M11.394 13.946c3.803 0 5.705-2.14 7.606-4.28H6.38v4.28h5.014Z" fill="url(#pi-bancontact-a)"></path><path d="M26.607 5.385c-3.804 0-5.705 2.14-7.607 4.28h12.62v-4.28h-5.013Z" fill="url(#pi-bancontact-b)"></path><defs><linearGradient id="pi-bancontact-a" x1="8.933" y1="12.003" x2="17.734" y2="8.13" gradientUnits="userSpaceOnUse"><stop stop-color="#005AB9"></stop><stop offset="1" stop-color="#1E3764"></stop></linearGradient><linearGradient id="pi-bancontact-b" x1="19.764" y1="10.037" x2="29.171" y2="6.235" gradientUnits="userSpaceOnUse"><stop stop-color="#FBA900"></stop><stop offset="1" stop-color="#FFD800"></stop></linearGradient></defs></svg></li><li><svg class="payment-icon" viewBox="0 0 38 24" xmlns="http://www.w3.org/2000/svg" role="img" width="38" height="24" aria-labelledby="pi-diners_club"><title id="pi-diners_club">Diners Club</title><path opacity=".07" d="M35 0H3C1.3 0 0 1.3 0 3v18c0 1.7 1.4 3 3 3h32c1.7 0 3-1.3 3-3V3c0-1.7-1.4-3-3-3z"></path><path fill="#fff" d="M35 1c1.1 0 2 .9 2 2v18c0 1.1-.9 2-2 2H3c-1.1 0-2-.9-2-2V3c0-1.1.9-2 2-2h32"></path><path d="M12 12v3.7c0 .3-.2.3-.5.2-1.9-.8-3-3.3-2.3-5.4.4-1.1 1.2-2 2.3-2.4.4-.2.5-.1.5.2V12zm2 0V8.3c0-.3 0-.3.3-.2 2.1.8 3.2 3.3 2.4 5.4-.4 1.1-1.2 2-2.3 2.4-.4.2-.4.1-.4-.2V12zm7.2-7H13c3.8 0 6.8 3.1 6.8 7s-3 7-6.8 7h8.2c3.8 0 6.8-3.1 6.8-7s-3-7-6.8-7z" fill="#3086C8"></path></svg></li><li><svg class="payment-icon" viewBox="0 0 38 24" width="38" height="24" role="img" aria-labelledby="pi-discover" fill="none" xmlns="http://www.w3.org/2000/svg"><title id="pi-discover">Discover</title><path fill="#000" opacity=".07" d="M35 0H3C1.3 0 0 1.3 0 3v18c0 1.7 1.4 3 3 3h32c1.7 0 3-1.3 3-3V3c0-1.7-1.4-3-3-3z"></path><path d="M35 1c1.1 0 2 .9 2 2v18c0 1.1-.9 2-2 2H3c-1.1 0-2-.9-2-2V3c0-1.1.9-2 2-2h32z" fill="#fff"></path><path d="M3.57 7.16H2v5.5h1.57c.83 0 1.43-.2 1.96-.63.63-.52 1-1.3 1-2.11-.01-1.63-1.22-2.76-2.96-2.76zm1.26 4.14c-.34.3-.77.44-1.47.44h-.29V8.1h.29c.69 0 1.11.12 1.47.44.37.33.59.84.59 1.37 0 .53-.22 1.06-.59 1.39zm2.19-4.14h1.07v5.5H7.02v-5.5zm3.69 2.11c-.64-.24-.83-.4-.83-.69 0-.35.34-.61.8-.61.32 0 .59.13.86.45l.56-.73c-.46-.4-1.01-.61-1.62-.61-.97 0-1.72.68-1.72 1.58 0 .76.35 1.15 1.35 1.51.42.15.63.25.74.31.21.14.32.34.32.57 0 .45-.35.78-.83.78-.51 0-.92-.26-1.17-.73l-.69.67c.49.73 1.09 1.05 1.9 1.05 1.11 0 1.9-.74 1.9-1.81.02-.89-.35-1.29-1.57-1.74zm1.92.65c0 1.62 1.27 2.87 2.9 2.87.46 0 .86-.09 1.34-.32v-1.26c-.43.43-.81.6-1.29.6-1.08 0-1.85-.78-1.85-1.9 0-1.06.79-1.89 1.8-1.89.51 0 .9.18 1.34.62V7.38c-.47-.24-.86-.34-1.32-.34-1.61 0-2.92 1.28-2.92 2.88zm12.76.94l-1.47-3.7h-1.17l2.33 5.64h.58l2.37-5.64h-1.16l-1.48 3.7zm3.13 1.8h3.04v-.93h-1.97v-1.48h1.9v-.93h-1.9V8.1h1.97v-.94h-3.04v5.5zm7.29-3.87c0-1.03-.71-1.62-1.95-1.62h-1.59v5.5h1.07v-2.21h.14l1.48 2.21h1.32l-1.73-2.32c.81-.17 1.26-.72 1.26-1.56zm-2.16.91h-.31V8.03h.33c.67 0 1.03.28 1.03.82 0 .55-.36.85-1.05.85z" fill="#231F20"></path><path d="M20.16 12.86a2.931 2.931 0 100-5.862 2.931 2.931 0 000 5.862z" fill="url(#pi-paint0_linear)"></path><path opacity=".65" d="M20.16 12.86a2.931 2.931 0 100-5.862 2.931 2.931 0 000 5.862z" fill="url(#pi-paint1_linear)"></path><path d="M36.57 7.506c0-.1-.07-.15-.18-.15h-.16v.48h.12v-.19l.14.19h.14l-.16-.2c.06-.01.1-.06.1-.13zm-.2.07h-.02v-.13h.02c.06 0 .09.02.09.06 0 .05-.03.07-.09.07z" fill="#231F20"></path><path d="M36.41 7.176c-.23 0-.42.19-.42.42 0 .23.19.42.42.42.23 0 .42-.19.42-.42 0-.23-.19-.42-.42-.42zm0 .77c-.18 0-.34-.15-.34-.35 0-.19.15-.35.34-.35.18 0 .33.16.33.35 0 .19-.15.35-.33.35z" fill="#231F20"></path><path d="M37 12.984S27.09 19.873 8.976 23h26.023a2 2 0 002-1.984l.024-3.02L37 12.985z" fill="#F48120"></path><defs><linearGradient id="pi-paint0_linear" x1="21.657" y1="12.275" x2="19.632" y2="9.104" gradientUnits="userSpaceOnUse"><stop stop-color="#F89F20"></stop><stop offset=".25" stop-color="#F79A20"></stop><stop offset=".533" stop-color="#F68D20"></stop><stop offset=".62" stop-color="#F58720"></stop><stop offset=".723" stop-color="#F48120"></stop><stop offset="1" stop-color="#F37521"></stop></linearGradient><linearGradient id="pi-paint1_linear" x1="21.338" y1="12.232" x2="18.378" y2="6.446" gradientUnits="userSpaceOnUse"><stop stop-color="#F58720"></stop><stop offset=".359" stop-color="#E16F27"></stop><stop offset=".703" stop-color="#D4602C"></stop><stop offset=".982" stop-color="#D05B2E"></stop></linearGradient></defs></svg></li><li><svg class="payment-icon" xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 38 24" width="38" height="24" aria-labelledby="pi-google_pay"><title id="pi-google_pay">Google Pay</title><path d="M35 0H3C1.3 0 0 1.3 0 3v18c0 1.7 1.4 3 3 3h32c1.7 0 3-1.3 3-3V3c0-1.7-1.4-3-3-3z" fill="#000" opacity=".07"></path><path d="M35 1c1.1 0 2 .9 2 2v18c0 1.1-.9 2-2 2H3c-1.1 0-2-.9-2-2V3c0-1.1.9-2 2-2h32" fill="#FFF"></path><path d="M18.093 11.976v3.2h-1.018v-7.9h2.691a2.447 2.447 0 0 1 1.747.692 2.28 2.28 0 0 1 .11 3.224l-.11.116c-.47.447-1.098.69-1.747.674l-1.673-.006zm0-3.732v2.788h1.698c.377.012.741-.135 1.005-.404a1.391 1.391 0 0 0-1.005-2.354l-1.698-.03zm6.484 1.348c.65-.03 1.286.188 1.778.613.445.43.682 1.03.65 1.649v3.334h-.969v-.766h-.049a1.93 1.93 0 0 1-1.673.931 2.17 2.17 0 0 1-1.496-.533 1.667 1.667 0 0 1-.613-1.324 1.606 1.606 0 0 1 .613-1.336 2.746 2.746 0 0 1 1.698-.515c.517-.02 1.03.093 1.49.331v-.208a1.134 1.134 0 0 0-.417-.901 1.416 1.416 0 0 0-.98-.368 1.545 1.545 0 0 0-1.319.717l-.895-.564a2.488 2.488 0 0 1 2.182-1.06zM23.29 13.52a.79.79 0 0 0 .337.662c.223.176.5.269.785.263.429-.001.84-.17 1.146-.472.305-.286.478-.685.478-1.103a2.047 2.047 0 0 0-1.324-.374 1.716 1.716 0 0 0-1.03.294.883.883 0 0 0-.392.73zm9.286-3.75l-3.39 7.79h-1.048l1.281-2.728-2.224-5.062h1.103l1.612 3.885 1.569-3.885h1.097z" fill="#5F6368"></path><path d="M13.986 11.284c0-.308-.024-.616-.073-.92h-4.29v1.747h2.451a2.096 2.096 0 0 1-.9 1.373v1.134h1.464a4.433 4.433 0 0 0 1.348-3.334z" fill="#4285F4"></path><path d="M9.629 15.721a4.352 4.352 0 0 0 3.01-1.097l-1.466-1.14a2.752 2.752 0 0 1-4.094-1.44H5.577v1.17a4.53 4.53 0 0 0 4.052 2.507z" fill="#34A853"></path><path d="M7.079 12.05a2.709 2.709 0 0 1 0-1.735v-1.17H5.577a4.505 4.505 0 0 0 0 4.075l1.502-1.17z" fill="#FBBC04"></path><path d="M9.629 8.44a2.452 2.452 0 0 1 1.74.68l1.3-1.293a4.37 4.37 0 0 0-3.065-1.183 4.53 4.53 0 0 0-4.027 2.5l1.502 1.171a2.715 2.715 0 0 1 2.55-1.875z" fill="#EA4335"></path></svg>
</li><li><svg class="payment-icon" xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 38 24" width="38" height="24" aria-labelledby="pi-ideal"><title id="pi-ideal">iDEAL</title><g clip-path="url(#pi-clip0_19918_2)"><path fill="#000" opacity=".07" d="M35 0H3C1.3 0 0 1.3 0 3V21C0 22.7 1.4 24 3 24H35C36.7 24 38 22.7 38 21V3C38 1.3 36.6 0 35 0Z"></path><path fill="#fff" d="M35 1C36.1 1 37 1.9 37 3V21C37 22.1 36.1 23 35 23H3C1.9 23 1 22.1 1 21V3C1 1.9 1.9 1 3 1H35Z"></path><g clip-path="url(#pi-clip1_19918_2)"><path d="M11.5286 5.35759V18.694H19.6782C25.0542 18.694 27.3855 15.8216 27.3855 12.0125C27.3855 8.21854 25.0542 5.35742 19.6782 5.35742L11.5286 5.35759Z" fill="white"></path><path d="M19.7305 5.06445C26.8437 5.06445 27.9055 9.4164 27.9055 12.0098C27.9055 16.5096 25.0025 18.9876 19.7305 18.9876H11.0118V5.06462L19.7305 5.06445ZM11.6983 5.71921V18.3329H19.7305C24.5809 18.3329 27.2195 16.1772 27.2195 12.0098C27.2195 7.72736 24.3592 5.71921 19.7305 5.71921H11.6983Z" fill="black"></path><path d="M12.7759 17.3045H15.3474V12.9372H12.7757M15.6593 10.7375C15.6593 11.5796 14.944 12.2625 14.0613 12.2625C13.179 12.2625 12.4633 11.5796 12.4633 10.7375C12.4633 10.3332 12.6316 9.94537 12.9313 9.65945C13.231 9.37352 13.6374 9.21289 14.0613 9.21289C14.4851 9.21289 14.8915 9.37352 15.1912 9.65945C15.4909 9.94537 15.6593 10.3332 15.6593 10.7375Z" fill="black"></path><path d="M20.7043 11.4505V12.1573H18.8719V9.32029H20.6452V10.0266H19.6127V10.3556H20.5892V11.0616H19.6127V11.4503L20.7043 11.4505ZM21.06 12.158L21.9569 9.31944H23.0109L23.9075 12.158H23.1362L22.9683 11.6089H21.9995L21.8308 12.158H21.06ZM22.216 10.9028H22.7518L22.5067 10.1007H22.4623L22.216 10.9028ZM24.2797 9.31944H25.0205V11.4505H26.1178C25.8168 7.58344 22.6283 6.74805 19.7312 6.74805H16.6418V9.32063H17.0989C17.9328 9.32063 18.4505 9.86014 18.4505 10.7275C18.4505 11.6228 17.9449 12.157 17.0989 12.157H16.6422V17.3052H19.7308C24.4416 17.3052 26.081 15.218 26.1389 12.1572H24.2797V9.31944ZM16.6415 10.0273V11.4505H17.0992C17.4165 11.4505 17.7094 11.3631 17.7094 10.7278C17.7094 10.1067 17.3834 10.0271 17.0992 10.0271L16.6415 10.0273Z" fill="#CC0066"></path></g></g><defs><clipPath id="pi-clip0_19918_2"><rect width="38" height="24" fill="white"></rect></clipPath><clipPath id="pi-clip1_19918_2"><rect width="17" height="14" fill="white" transform="translate(11 5)"></rect></clipPath></defs></svg>
</li><li><svg class="payment-icon" viewBox="0 0 38 24" xmlns="http://www.w3.org/2000/svg" role="img" width="38" height="24" aria-labelledby="pi-master"><title id="pi-master">Mastercard</title><path opacity=".07" d="M35 0H3C1.3 0 0 1.3 0 3v18c0 1.7 1.4 3 3 3h32c1.7 0 3-1.3 3-3V3c0-1.7-1.4-3-3-3z"></path><path fill="#fff" d="M35 1c1.1 0 2 .9 2 2v18c0 1.1-.9 2-2 2H3c-1.1 0-2-.9-2-2V3c0-1.1.9-2 2-2h32"></path><circle fill="#EB001B" cx="15" cy="12" r="7"></circle><circle fill="#F79E1B" cx="23" cy="12" r="7"></circle><path fill="#FF5F00" d="M22 12c0-2.4-1.2-4.5-3-5.7-1.8 1.3-3 3.4-3 5.7s1.2 4.5 3 5.7c1.8-1.2 3-3.3 3-5.7z"></path></svg></li><li><svg class="payment-icon" xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 38 24" width="38" height="24" aria-labelledby="pi-shopify_pay"><title id="pi-shopify_pay">Shop Pay</title><path opacity=".07" d="M35 0H3C1.3 0 0 1.3 0 3v18c0 1.7 1.4 3 3 3h32c1.7 0 3-1.3 3-3V3c0-1.7-1.4-3-3-3z" fill="#000"></path><path d="M35.889 0C37.05 0 38 .982 38 2.182v19.636c0 1.2-.95 2.182-2.111 2.182H2.11C.95 24 0 23.018 0 21.818V2.182C0 .982.95 0 2.111 0H35.89z" fill="#5A31F4"></path><path d="M9.35 11.368c-1.017-.223-1.47-.31-1.47-.705 0-.372.306-.558.92-.558.54 0 .934.238 1.225.704a.079.079 0 00.104.03l1.146-.584a.082.082 0 00.032-.114c-.475-.831-1.353-1.286-2.51-1.286-1.52 0-2.464.755-2.464 1.956 0 1.275 1.15 1.597 2.17 1.82 1.02.222 1.474.31 1.474.705 0 .396-.332.582-.993.582-.612 0-1.065-.282-1.34-.83a.08.08 0 00-.107-.035l-1.143.57a.083.083 0 00-.036.111c.454.92 1.384 1.437 2.627 1.437 1.583 0 2.539-.742 2.539-1.98s-1.155-1.598-2.173-1.82v-.003zM15.49 8.855c-.65 0-1.224.232-1.636.646a.04.04 0 01-.069-.03v-2.64a.08.08 0 00-.08-.081H12.27a.08.08 0 00-.08.082v8.194a.08.08 0 00.08.082h1.433a.08.08 0 00.081-.082v-3.594c0-.695.528-1.227 1.239-1.227.71 0 1.226.521 1.226 1.227v3.594a.08.08 0 00.081.082h1.433a.08.08 0 00.081-.082v-3.594c0-1.51-.981-2.577-2.355-2.577zM20.753 8.62c-.778 0-1.507.24-2.03.588a.082.082 0 00-.027.109l.632 1.088a.08.08 0 00.11.03 2.5 2.5 0 011.318-.366c1.25 0 2.17.891 2.17 2.068 0 1.003-.736 1.745-1.669 1.745-.76 0-1.288-.446-1.288-1.077 0-.361.152-.657.548-.866a.08.08 0 00.032-.113l-.596-1.018a.08.08 0 00-.098-.035c-.799.299-1.359 1.018-1.359 1.984 0 1.46 1.152 2.55 2.76 2.55 1.877 0 3.227-1.313 3.227-3.195 0-2.018-1.57-3.492-3.73-3.492zM28.675 8.843c-.724 0-1.373.27-1.845.746-.026.027-.069.007-.069-.029v-.572a.08.08 0 00-.08-.082h-1.397a.08.08 0 00-.08.082v8.182a.08.08 0 00.08.081h1.433a.08.08 0 00.081-.081v-2.683c0-.036.043-.054.069-.03a2.6 2.6 0 001.808.7c1.682 0 2.993-1.373 2.993-3.157s-1.313-3.157-2.993-3.157zm-.271 4.929c-.956 0-1.681-.768-1.681-1.783s.723-1.783 1.681-1.783c.958 0 1.68.755 1.68 1.783 0 1.027-.713 1.783-1.681 1.783h.001z" fill="#fff"></path></svg>
</li><li><svg class="payment-icon" viewBox="0 0 38 24" xmlns="http://www.w3.org/2000/svg" role="img" width="38" height="24" aria-labelledby="pi-visa"><title id="pi-visa">Visa</title><path opacity=".07" d="M35 0H3C1.3 0 0 1.3 0 3v18c0 1.7 1.4 3 3 3h32c1.7 0 3-1.3 3-3V3c0-1.7-1.4-3-3-3z"></path><path fill="#fff" d="M35 1c1.1 0 2 .9 2 2v18c0 1.1-.9 2-2 2H3c-1.1 0-2-.9-2-2V3c0-1.1.9-2 2-2h32"></path><path d="M28.3 10.1H28c-.4 1-.7 1.5-1 3h1.9c-.3-1.5-.3-2.2-.6-3zm2.9 5.9h-1.7c-.1 0-.1 0-.2-.1l-.2-.9-.1-.2h-2.4c-.1 0-.2 0-.2.2l-.3.9c0 .1-.1.1-.1.1h-2.1l.2-.5L27 8.7c0-.5.3-.7.8-.7h1.5c.1 0 .2 0 .2.2l1.4 6.5c.1.4.2.7.2 1.1.1.1.1.1.1.2zm-13.4-.3l.4-1.8c.1 0 .2.1.2.1.7.3 1.4.5 2.1.4.2 0 .5-.1.7-.2.5-.2.5-.7.1-1.1-.2-.2-.5-.3-.8-.5-.4-.2-.8-.4-1.1-.7-1.2-1-.8-2.4-.1-3.1.6-.4.9-.8 1.7-.8 1.2 0 2.5 0 3.1.2h.1c-.1.6-.2 1.1-.4 1.7-.5-.2-1-.4-1.5-.4-.3 0-.6 0-.9.1-.2 0-.3.1-.4.2-.2.2-.2.5 0 .7l.5.4c.4.2.8.4 1.1.6.5.3 1 .8 1.1 1.4.2.9-.1 1.7-.9 2.3-.5.4-.7.6-1.4.6-1.4 0-2.5.1-3.4-.2-.1.2-.1.2-.2.1zm-3.5.3c.1-.7.1-.7.2-1 .5-2.2 1-4.5 1.4-6.7.1-.2.1-.3.3-.3H18c-.2 1.2-.4 2.1-.7 3.2-.3 1.5-.6 3-1 4.5 0 .2-.1.2-.3.2M5 8.2c0-.1.2-.2.3-.2h3.4c.5 0 .9.3 1 .8l.9 4.4c0 .1 0 .1.1.2 0-.1.1-.1.1-.1l2.1-5.1c-.1-.1 0-.2.1-.2h2.1c0 .1 0 .1-.1.2l-3.1 7.3c-.1.2-.1.3-.2.4-.1.1-.3 0-.5 0H9.7c-.1 0-.2 0-.2-.2L7.9 9.5c-.2-.2-.5-.5-.9-.6-.6-.3-1.7-.5-1.9-.5L5 8.2z" fill="#142688"></path></svg></li></ul>
      </div><div class="lg:col-start-1 lg:row-start-1 footer__localization">
        <form method="post" action="https://lifeionizers.com/localization" id="footer-localization" accept-charset="UTF-8" class="form localization no-js-hidden" enctype="multipart/form-data" data-hs-cf-bound="true"><input type="hidden" name="form_type" value="localization"><input type="hidden" name="utf8" value="✓"><input type="hidden" name="_method" value="put"><input type="hidden" name="return_to" value="/"><div class="localization__grid"><div class="localization__selector">
    <input type="hidden" name="country_code" value="US">
<country-selector><label class="label visually-hidden no-js-hidden" for="footer-localization-country-button">Country/Region</label><div class="custom-select relative w-full no-js-hidden"><button class="custom-select__btn input items-center" type="button" aria-expanded="false" aria-haspopup="listbox" id="footer-localization-country-button">
  <span class="text-start">United States (USD&nbsp;$)</span>
  <svg width="20" height="20" viewBox="0 0 24 24" class="icon" role="presentation" focusable="false" aria-hidden="true">
    <path d="M20 8.5 12.5 16 5 8.5" stroke="currentColor" stroke-width="1.5" fill="none"></path>
  </svg>
</button>
<ul class="custom-select__listbox absolute invisible" role="listbox" tabindex="-1" aria-hidden="true" hidden="" aria-activedescendant="footer-localization-country-opt-0"><li class="custom-select__option flex items-center js-option" id="footer-localization-country-opt-0" role="option" data-value="US" aria-selected="true">
      <span class="pointer-events-none">United States (USD&nbsp;$)</span>
    </li></ul>
</div></country-selector></div></div><script>
  customElements.whenDefined('custom-select').then(() => {
    if (!customElements.get('country-selector')) {
      class CountrySelector extends customElements.get('custom-select') {
        constructor() {
          super();
          this.loaded = false;
        }

        async showListbox() {
          if (this.loaded) {
            super.showListbox();
            return;
          }

          this.button.classList.add('is-loading');
          this.button.setAttribute('aria-disabled', 'true');

          try {
            const response = await fetch('?section_id=country-selector');
            if (!response.ok) throw new Error(response.status);

            const tmpl = document.createElement('template');
            tmpl.innerHTML = await response.text();

            const el = tmpl.content.querySelector('.custom-select__listbox');
            this.listbox.innerHTML = el.innerHTML;

            this.options = this.querySelectorAll('.custom-select__option');

            this.popular = this.querySelectorAll('[data-popular]');
            if (this.popular.length) {
              this.popular[this.popular.length - 1].closest('.custom-select__option')
                .classList.add('custom-select__option--visual-group-end');
            }

            this.selectedOption = this.querySelector('[aria-selected="true"]');
            if (!this.selectedOption) {
              this.selectedOption = this.listbox.firstElementChild;
            }

            this.loaded = true;
          } catch {
            this.listbox.innerHTML = '<li>Error fetching countries, please try again.</li>';
          } finally {
            super.showListbox();
            this.button.classList.remove('is-loading');
            this.button.setAttribute('aria-disabled', 'false');
          }
        }

        setButtonWidth() {
          return;
        }
      }

      customElements.define('country-selector', CountrySelector);
    }
  });
</script><script>
document.getElementById('footer-localization').addEventListener('change', (evt) => {
  const input = evt.target.previousElementSibling;
  if (input && input.tagName === 'INPUT') {
    input.value = evt.detail.selectedValue;
    evt.currentTarget.submit();
  }
});
</script></form>
      </div></div><hr class="footer__hr cc-animate-init" data-cc-animate="">


<div class="footer__base grid grid-cols-1 lg:grid-cols-2 gap-x-theme gap-y-6 text-xs cc-animate-init" data-cc-animate="">
  <div><span>© 2025 <a href=".">Life Ionizers™ </a>.</span>
    
      <span><a target="_blank" rel="nofollow" href="https://www.shopify.com/">Powered by Shopify</a></span>
    
  </div><div>
      <ul class="footer-sublinks flex flex-wrap gap-x-theme" role="list">
        
          <li class="footer-sublinks__item">
            <a href="policies/privacy-policy.html">Privacy Policy</a>
          </li>
        
          <li class="footer-sublinks__item">
            <a href="pages/warranty-and-return-policy.html">Warranty &amp; Return Policy</a>
          </li>
        
          <li class="footer-sublinks__item">
            <a href="policies/terms-of-service.html">Terms Of Service</a>
          </li>
        
          <li class="footer-sublinks__item">
            <a href="pages/warranty-registration.html">Warranty Registration</a>
          </li>
        
      </ul>
    </div></div>
</div>
</footer>
*/