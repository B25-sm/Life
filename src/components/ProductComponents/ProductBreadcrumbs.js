'use client';

import Link from 'next/link';
import styles from '@/styles/productStyling/ProductBreadcrumbs.module.css';

const ProductBreadcrumbs = () => {
  return (
    <main id="main-content">
      <div className={`container ${styles.productBreadcrumbs}`}>
        <script 
          type="application/ldjson"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": "Home",
                  "item": "https://lifeionizers.com/"
                },
                {
                  "@type": "ListItem",
                  "position": 2,
                  "name": "Best Value Ionizer Core MXL-5™ Alkaline Water Hydrogen Machine",
                  "item": "https://lifeionizers.com/products/life-water-ionizer-mxl-5"
                }
              ]
            })
          }}
        />
        <nav className={`breadcrumbs flex justify-between w-full ${styles.breadcrumbs}`} aria-label="Breadcrumbs">
          <ol className={`breadcrumbs-list flex has-ltr-icon ${styles.breadcrumbsList}`}>
            <li className="flex items-center">
              <Link className={`breadcrumbs-list__link ${styles.breadcrumbsListLink}`} href="/">Home</Link>
              <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false" role="presentation" className={`icon ${styles.icon}`}>
                <path d="m9.693 4.5 7.5 7.5-7.5 7.5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
              </svg>
            </li>
            <li className="flex items-center">
              <Link 
                className={`breadcrumbs-list__link ${styles.breadcrumbsListLink}`} 
                href="/products/life-water-ionizer-mxl-5" 
                aria-current="page"
              >
                Best Value Ionizer Core MXL-5™ Alkaline Water Hydrogen Machine
              </Link>
            </li>
          </ol>
        </nav>
      </div>
    </main>
  );
};

export default ProductBreadcrumbs;