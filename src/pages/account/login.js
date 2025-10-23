'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';

const LoginSection = () => {
  useEffect(() => {
    // Load Shopify login scripts
    const loadScript = (src) => {
      return new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = src;
        script.defer = true;
        script.async = true;
        script.type = 'module';
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
      });
    };

    const loadScripts = async () => {
      try {
        await Promise.all([
          loadScript('//lifeionizers.com/cdn/shopifycloud/shop-js/modules/v2/client.shop-login-button_BXcsSPGw.en.esm.js'),
          loadScript('//lifeionizers.com/cdn/shopifycloud/shop-js/modules/v2/chunk.common_Bx2jvpgW.esm.js'),
          loadScript('//lifeionizers.com/cdn/shopifycloud/shop-js/modules/v2/chunk.modal_BWDp2wzy.esm.js')
        ]);
      } catch (error) {
        console.error('Error loading Shopify login scripts:', error);
      }
    };

    loadScripts();

    // Initialize login functionality
    const initializeLogin = () => {
      const loginForm = document.getElementById('login');
      const recoverForm = document.getElementById('recover');

      function toggleContent(recover) {
        if (loginForm && recoverForm) {
          loginForm.classList.toggle('js-hidden', recover);
          recoverForm.classList.toggle('js-hidden', !recover);
        }
      }

      const recoverLink = document.querySelector('.js-recover');
      const loginLink = document.querySelector('.js-login');

      if (recoverLink) {
        recoverLink.addEventListener('click', (evt) => {
          evt.preventDefault();
          toggleContent(true);
          history.pushState('', document.title, `${window.location.pathname}#recover`);
        });
      }

      if (loginLink) {
        loginLink.addEventListener('click', (evt) => {
          evt.preventDefault();
          toggleContent(false);
          history.pushState('', document.title, window.location.pathname);
        });
      }

      if (window.location.hash === '#recover') {
        toggleContent(true);
      }
    };

    // Initialize after DOM is ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initializeLogin);
    } else {
      initializeLogin();
    }

    // Cleanup
    return () => {
      const recoverLink = document.querySelector('.js-recover');
      const loginLink = document.querySelector('.js-login');
      
      if (recoverLink) {
        recoverLink.removeEventListener('click', () => {});
      }
      if (loginLink) {
        loginLink.removeEventListener('click', () => {});
      }
    };
  }, []);

  return (
    <div className="shopify-section cc-main-login section section--template">
      <div className="container">
        <div id="login">
          <div className="section__header text-center">
            <h1 className="h2">Login</h1>
          </div>
          <div className="text-center">
            <shop-login-button 
              ux-mode="windoid" 
              return-uri="https://lifeionizers.com/account/redirect" 
              proxy="true" 
              redirect-type="iframe" 
              response-type="code"
            ></shop-login-button>
            <p className="mt-4 mb-4">or</p>
          </div>
          <form 
            method="post" 
            action="/account/login" 
            id="customer_login" 
            acceptCharset="UTF-8" 
            data-login-with-shop-sign-in="true" 
            className="form form-width mx-auto" 
            noValidate
          >
            <input type="hidden" name="form_type" value="customer_login"/>
            <input type="hidden" name="utf8" value="✓"/>
            <div className="form__field required">
              <label className="label" htmlFor="customer-email">Email</label>
              <input 
                type="email" 
                className="input w-full" 
                id="customer-email" 
                name="customer[email]" 
                autoComplete="email" 
                aria-required="true" 
                required
              />
            </div>
            <div className="form__field required">
              <label className="label" htmlFor="customer-password">Password</label>
              <div className="login-password relative">
                <input 
                  type="password" 
                  className="login-password__input input w-full" 
                  id="customer-password" 
                  name="customer[password]" 
                  aria-required="true" 
                  required
                />
                <a 
                  className="login-password__recover-link link flex items-center absolute text-sm js-recover" 
                  href="#recover"
                >
                  Forgot password
                </a>
              </div>
            </div>
            <div className="mt-6">
              <button className="btn btn--primary w-full">Sign in</button>
            </div>
            <p className="mt-8 mb-0 text-center">
              New customer?{' '}
              <Link className="link" href="/account/register">Create an account</Link>
            </p>
          </form>
        </div>
        
        <div className="js-hidden" id="recover">
          <div className="section__header reading-width text-center">
            <h1>Reset your password</h1>
            <p>We will send you an email to reset your password.</p>
          </div>
          <form 
            method="post" 
            action="/account/recover" 
            acceptCharset="UTF-8" 
            className="form form-width mx-auto"
          >
            <input type="hidden" name="form_type" value="recover_customer_password"/>
            <input type="hidden" name="utf8" value="✓"/>
            <input type="hidden" name="return_to" value="/account/login#recover"/>
            <div className="form__field required">
              <label className="label" htmlFor="recover-email">Email</label>
              <input 
                type="email" 
                className="input w-full" 
                id="recover-email" 
                name="email" 
                autoComplete="email" 
                aria-required="true" 
                required
              />
            </div>
            <div className="mt-6">
              <button className="btn btn--primary w-full">Submit</button>
            </div>
            <p className="mt-8 text-center">
              <a className="link js-login" href="#login">Cancel</a>
            </p>
          </form>
        </div>
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        .js-hidden {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default LoginSection;