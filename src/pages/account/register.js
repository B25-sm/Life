'use client';

import React from 'react';
import Link from 'next/link';

const RegisterSection = () => {
  return (
    <div className="shopify-section cc-main-register section section--template">
      <div className="container">
        <div className="section__header text-center">
          <h1 className="h2">Create account</h1>
        </div>
        <form 
          method="post" 
          action="/account" 
          id="create_customer" 
          acceptCharset="UTF-8" 
          data-login-with-shop-sign-up="true" 
          className="form form-width mx-auto" 
          noValidate
        >
          <input type="hidden" name="form_type" value="create_customer"/>
          <input type="hidden" name="utf8" value="✓"/>
          
          <div className="form__field">
            <label className="label" htmlFor="register-first-name">First name</label>
            <input 
              type="text" 
              className="input w-full" 
              id="register-first-name" 
              name="customer[first_name]" 
              autoComplete="given-name"
            />
          </div>
          
          <div className="form__field">
            <label className="label" htmlFor="register-last-name">Last name</label>
            <input 
              type="text" 
              className="input w-full" 
              id="register-last-name" 
              name="customer[last_name]" 
              autoComplete="family-name"
            />
          </div>
          
          <div className="form__field required">
            <label className="label" htmlFor="register-email">Email</label>
            <input 
              type="email" 
              className="input w-full" 
              id="register-email" 
              name="customer[email]" 
              autoComplete="email" 
              aria-required="true" 
              required
            />
          </div>
          
          <div className="form__field required">
            <label className="label" htmlFor="register-password">Password</label>
            <input 
              type="password" 
              className="input w-full" 
              id="register-password" 
              name="customer[password]" 
              autoComplete="new-password" 
              aria-required="true" 
              required
            />
          </div>
          
          <div className="mt-6">
            <button className="btn btn--primary w-full">Create account</button>
          </div>
          
          <p className="mt-8 mb-0 text-center">
            Already have an account?{' '}
            <Link className="link" href="/account/login">Log in here</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default RegisterSection;