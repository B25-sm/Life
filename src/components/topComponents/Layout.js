'use client';

import React from 'react';
import Head from 'next/head';
//import Header from './Header';
//import Footer from './Footer';
import styles from '@/styles/topStyling/Layout.module.css';

const Layout = ({ children, title = 'Life Ionizers™', description = 'Premium alkaline water ionizers and innovative products for your wellness journey.' }) => {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=DMSans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Oswald:wght@200..700&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" />
      </Head>
      
      <div className={styles.layout}>
        
        <main className={styles.main} id="main-content">
          {children}
        </main>
      </div>
    </>
  );
};

export default Layout;