import React from 'react';
import styles from '@/styles/homeStylings/BestSellers.module.css';

const BestSellers = () => {
    
  const sellers = [
    {
      id: 1,
      image: "//lifeionizers.com/cdn/shop/files/sl1.png?v=1758268863",
      alt: "MXL -9 Countertop Water Ionizer",
      title: "MXL -9 Countertop Water Ionizer",
      testimonial: "The MXL -9 Countertop Water Ionizer has completely changed the taste of my water. I feel healthier and more energized every day!",
      author: "Rebecca Stevens",
      link: "https://lifeionizers.com/products/life-ionizer-mxl-9"
    },
    {
      id: 2,
      image: "//lifeionizers.com/cdn/shop/files/sl2.png?v=1758268862",
      alt: "Dolphin Whole Home Filtration Set",
      title: "Dolphin Whole Home Filtration Set",
      testimonial: "Since I got the Dolphin Whole Home Filtration Set, my entire house has access to clean, filtered water. I highly recommend it!",
      author: "Connie Fritsch",
      link: "https://lifeionizers.com/products/the-dolphin-well-water-solution"
    },
    {
      id: 3,
      image: "//lifeionizers.com/cdn/shop/files/sl3.png?v=1758268863",
      alt: "MXL -15 Under-Counter Water Ionizer",
      title: "MXL -15 Under-Counter Water Ionizer",
      testimonial: "The MXL -15 Under-Counter Water Ionizer is sleek, efficient, and easy to install. My water has never tasted better!",
      author: "Bacil Smith Sr.",
      link: "https://lifeionizers.com/products/life-ionizer-mxl-15-undercounter"
    }
  ];

  return (
    <section id="shopify-section-template--25503188058400__best_sellers_GCMmzH" className={`shopify-section ${styles['best-sellers']}`}>
      <div className="container">
        <div className="cmn_title text-center">
          <h2 className={styles['cmn-title-h2']}>Best Sellers</h2>
        </div>
        <div className={`row ${styles['best-sellers-row']}`}>
          {sellers.map((seller) => (
            <div key={seller.id} className={styles.card}>
              <div className={styles['seller-bx']}>
                <div className={styles['sl-img']}>
                  <img src={seller.image} alt={seller.alt} />
                </div>
                <div className={styles['sl-text']}>
                  <h4 className={styles['sl-text-h4']}>{seller.title}</h4>
                  <p className={styles['sl-text-p']}>&quot;{seller.testimonial}&quot;</p>
                  <h6 className={styles['sl-text-h6']}>- {seller.author}</h6>
                  <div className={styles['sell-btn']}>
                    <a href={seller.link} className={styles['sell-btn-a']}>Learn More</a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestSellers;