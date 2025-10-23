import React from 'react';
import styles from '@/styles/comparison/ProductComparisonGrid.module.css';

const ProductComparisonGrid = () => {
  const products = [
    {
      id: 'mxl-5',
      name: 'Best Value Ionizer Core MXL-5™ Alkaline Water Hydrogen Machine',
      image: '//lifeionizers.com/cdn/shop/files/MXL-5_02.png?v=1741812519&width=460',
      imageSet: '//lifeionizers.com/cdn/shop/files/MXL-5_02.png?v=1741812519&width=400 320w, //lifeionizers.com/cdn/shop/files/MXL-5_02.png?v=1741812519&width=575 460w, //lifeionizers.com/cdn/shop/files/MXL-5_02.png?v=1741812519&width=750 600w, //lifeionizers.com/cdn/shop/files/MXL-5_02.png?v=1741812519&width=875 700w, //lifeionizers.com/cdn/shop/files/MXL-5_02.png?v=1741812519&width=1000 800w, //lifeionizers.com/cdn/shop/files/MXL-5_02.png?v=1741812519&width=1125 900w, //lifeionizers.com/cdn/shop/files/MXL-5_02.png?v=1741812519&width=1500 1200w',
      link: '/products/life-water-ionizer-mxl-5',
      price: '$1,397.00',
      wasPrice: '$1,497.00',
      underCounter: 'Not Available',
      plates: 5,
      plateSurface: 'Medium',
      wattage: 'Adjustable to 249 Watts',
      warranty: '7 Years Parts &Labor',
      maxORP: 'Up to -507',
      orpAt95pH: 'Up to -213',
      phRange: '3.0 - 9.8 pH',
      flowRate: '3 Liters per Minute',
      uvSterilization: false
    },
    {
      id: 'mxl-7',
      name: 'Daily Essential Ionizer Elevate MXL-7™ Alkaline Water Hydrogen Unit',
      image: '//lifeionizers.com/cdn/shop/files/MXL-7_02.png?v=1741639916&width=460',
      imageSet: '//lifeionizers.com/cdn/shop/files/MXL-7_02.png?v=1741639916&width=400 320w, //lifeionizers.com/cdn/shop/files/MXL-7_02.png?v=1741639916&width=575 460w, //lifeionizers.com/cdn/shop/files/MXL-7_02.png?v=1741639916&width=750 600w, //lifeionizers.com/cdn/shop/files/MXL-7_02.png?v=1741639916&width=875 700w, //lifeionizers.com/cdn/shop/files/MXL-7_02.png?v=1741639916&width=1000 800w, //lifeionizers.com/cdn/shop/files/MXL-7_02.png?v=1741639916&width=1125 900w, //lifeionizers.com/cdn/shop/files/MXL-7_02.png?v=1741639916&width=1500 1200w',
      link: '/products/life-water-ionizer-mxl-7',
      price: '$1,797.00',
      wasPrice: '$1,997.00',
      underCounter: '$2,497',
      plates: 7,
      plateSurface: 'Medium',
      wattage: 'Adjustable to 450 Watts',
      warranty: '10 Years Parts &Lifetime Labor',
      maxORP: 'Up to -811',
      orpAt95pH: 'Up to -411',
      phRange: '2.0 - 11.5 pH',
      flowRate: '4 Liters per Minute',
      uvSterilization: true
    },
    {
      id: 'mxl-9',
      name: 'Strongest Ionizer Supreme MXL-9™ Alkaline Water Hydrogen Machine',
      image: '//lifeionizers.com/cdn/shop/files/MXL-9_02.png?v=1741812898&width=460',
      imageSet: '//lifeionizers.com/cdn/shop/files/MXL-9_02.png?v=1741812898&width=400 320w, //lifeionizers.com/cdn/shop/files/MXL-9_02.png?v=1741812898&width=575 460w, //lifeionizers.com/cdn/shop/files/MXL-9_02.png?v=1741812898&width=750 600w, //lifeionizers.com/cdn/shop/files/MXL-9_02.png?v=1741812898&width=875 700w, //lifeionizers.com/cdn/shop/files/MXL-9_02.png?v=1741812898&width=1000 800w, //lifeionizers.com/cdn/shop/files/MXL-9_02.png?v=1741812898&width=1125 900w, //lifeionizers.com/cdn/shop/files/MXL-9_02.png?v=1741812898&width=1500 1200w',
      link: '/products/life-ionizer-mxl-9',
      price: '$2,247.00',
      wasPrice: '$2,497.00',
      underCounter: '$2,997',
      plates: 9,
      plateSurface: 'Large',
      wattage: 'Adjustable to 504 Watts',
      warranty: 'Guaranteed for Life',
      maxORP: 'Up to -811',
      orpAt95pH: 'Up to -411',
      phRange: '2.0 - 11.5 pH',
      flowRate: '4 Liters per Minute',
      uvSterilization: true
    },
    {
      id: 'mxl-11',
      name: 'Optimal Performing Ionizer Omega MXL-11™ Alkaline Water Hydrogen Machine',
      image: '//lifeionizers.com/cdn/shop/files/MXL-11_02.png?v=1741812957&width=460',
      imageSet: '//lifeionizers.com/cdn/shop/files/MXL-11_02.png?v=1741812957&width=400 320w, //lifeionizers.com/cdn/shop/files/MXL-11_02.png?v=1741812957&width=575 460w, //lifeionizers.com/cdn/shop/files/MXL-11_02.png?v=1741812957&width=750 600w, //lifeionizers.com/cdn/shop/files/MXL-11_02.png?v=1741812957&width=875 700w, //lifeionizers.com/cdn/shop/files/MXL-11_02.png?v=1741812957&width=1000 800w, //lifeionizers.com/cdn/shop/files/MXL-11_02.png?v=1741812957&width=1125 900w, //lifeionizers.com/cdn/shop/files/MXL-11_02.png?v=1741812957&width=1500 1200w',
      link: '/products/life-ionizer-mxl-11',
      price: '$2,697.00',
      wasPrice: '$2,997.00',
      underCounter: '$3,497',
      plates: 11,
      plateSurface: 'Large',
      wattage: 'Adjustable to 800 Watts',
      warranty: 'Guaranteed for Life',
      maxORP: 'Up to -880',
      orpAt95pH: 'Up to -411',
      phRange: '2.0 - 11.5 pH',
      flowRate: '4 Liters per Minute',
      uvSterilization: true
    },
    {
      id: 'mxl-13',
      name: 'Top Rated Ionizer Titan MXL-13 Alkaline Water Ionizer Molecular Hydrogen Machine',
      image: '//lifeionizers.com/cdn/shop/files/MXL-13_02.png?v=1741709229&width=460',
      imageSet: '//lifeionizers.com/cdn/shop/files/MXL-13_02.png?v=1741709229&width=400 320w, //lifeionizers.com/cdn/shop/files/MXL-13_02.png?v=1741709229&width=575 460w, //lifeionizers.com/cdn/shop/files/MXL-13_02.png?v=1741709229&width=750 600w, //lifeionizers.com/cdn/shop/files/MXL-13_02.png?v=1741709229&width=875 700w, //lifeionizers.com/cdn/shop/files/MXL-13_02.png?v=1741709229&width=1000 800w, //lifeionizers.com/cdn/shop/files/MXL-13_02.png?v=1741709229&width=1125 900w, //lifeionizers.com/cdn/shop/files/MXL-13_02.png?v=1741709229&width=1500 1200w',
      link: '/products/life-ionizer-mxl-13',
      price: '$3,197.00',
      wasPrice: '$3,497.00',
      underCounter: '$3,997',
      plates: 13,
      plateSurface: 'Oversized',
      wattage: 'Adjustable to 800 Watts',
      warranty: 'Guaranteed for Life',
      maxORP: 'Up to -903',
      orpAt95pH: 'Up to -616',
      phRange: '1.7 - 12.2 pH',
      flowRate: '6 Liters per Minute',
      uvSterilization: true
    },
    {
      id: 'mxl-15',
      name: 'Life Ionizer MXL-15 Alkaline Water Ionizer Hydrogen Machine',
      image: '//lifeionizers.com/cdn/shop/files/MXL-15_02.png?v=1741813341&width=460',
      imageSet: '//lifeionizers.com/cdn/shop/files/MXL-15_02.png?v=1741813341&width=400 320w, //lifeionizers.com/cdn/shop/files/MXL-15_02.png?v=1741813341&width=575 460w, //lifeionizers.com/cdn/shop/files/MXL-15_02.png?v=1741813341&width=750 600w, //lifeionizers.com/cdn/shop/files/MXL-15_02.png?v=1741813341&width=875 700w, //lifeionizers.com/cdn/shop/files/MXL-15_02.png?v=1741813341&width=1000 800w, //lifeionizers.com/cdn/shop/files/MXL-15_02.png?v=1741813341&width=1125 900w, //lifeionizers.com/cdn/shop/files/MXL-15_02.png?v=1741813341&width=1500 1200w',
      link: '/products/life-ionizer-mxl-15',
      price: '$3,497.00',
      wasPrice: '$3,997.00',
      underCounter: '$4,497',
      plates: 15,
      plateSurface: 'Oversized',
      wattage: 'Adjustable to 800 Watts',
      warranty: 'Guaranteed for Life',
      maxORP: 'Up to -1003',
      orpAt95pH: 'Up to -966',
      phRange: '1.7 - 12.2 pH',
      flowRate: '6.5 Liters per Minute',
      uvSterilization: true
    }
  ];

  const features = [
    { name: 'By', values: products.map(() => 'Life Ionizers') },
    { name: 'Price', values: products.map(p => ({ price: p.price, wasPrice: p.wasPrice })) },
    { name: 'Under Counter Pricing Option', values: products.map(p => p.underCounter) },
    { name: 'Number of Plates', values: products.map(p => p.plates) },
    { name: 'Plate Surface Area', values: products.map(p => p.plateSurface) },
    { name: 'Platinum Coated Titanium Plates (8x Coating)', values: products.map(() => '✔️') },
    { name: 'XL Matrix GRID™ or Flat Plate Options', values: products.map(() => '✔️') },
    { name: 'Filtration', values: products.map(() => '2 Internal') },
    { name: 'Customized External Filtration', values: products.map(() => '✔️') },
    { name: 'Free Water Quality Report Included', values: products.map(() => '✔️') },
    { name: 'Chloramine Reduction System', values: products.map(() => '✔️') },
    { name: 'XL Power™ SMPS', values: products.map(() => '✔️') },
    { name: 'Wattage', values: products.map(p => p.wattage) },
    { name: 'Warranty', values: products.map(p => p.warranty) },
    { name: 'Maximum ORP Levels', values: products.map(p => p.maxORP) },
    { name: 'ORP Levels at 9.5 pH', values: products.map(p => p.orpAt95pH) },
    { name: 'pH Range', values: products.map(p => p.phRange) },
    { name: 'Flow Rate', values: products.map(p => p.flowRate) },
    { name: 'Industrial-sized Ultraviolet XL™ Sterilization System', values: products.map(p => p.uvSterilization ? '✔️' : 'Not Available') },
    { name: 'Easy-Notify Filter Change™ System', values: products.map(() => '✔️') },
    { name: 'Optional Mineral & Supplement Injection System', values: products.map(() => '✔️') },
    { name: 'Life MicroMembrane™ Technology', values: products.map(() => '✔️') },
    { name: 'Top-loading One-Click Filters™', values: products.map(() => '✔️') },
    { name: 'Vitamin C Ceramic Block Filtration', values: products.map(() => '✔️') },
    { name: 'Life CleanTech™ Filtration System', values: products.map(() => '✔️') },
    { name: 'Molecular Hydrogen XL™ Technology', values: products.map(() => '✔️') },
    { name: 'Updated', values: products.map(() => 'Model Updated 2023') },
    { name: 'Established in the USA', values: products.map(() => '1996') },
    { name: 'Country of Origin', values: products.map(() => 'USA/Korea') }
  ];

  return (
    <section id="shopify-section-template--25503188451616__product_comparison_grid_ACPCTy" className="shopify-section cc-product-comparison-grid">
      <div className={styles.section}>
        <div className={`${styles.carousel} block`} data-cc-animate disable-desktop="true">
          <div className={`${styles.container} ${styles.relative}`} style={{ maxWidth: '2000px' }}>
            <div className={`${styles.slider} ${styles.sliderMobile} ${styles.productComparisonSlider}`}>
              <div className={`${styles.container} ${styles.productComparisonContainer}`}>
                <table className={`${styles.productComparisonGrid} ${styles.productComparisonGridWide} ${styles.tableFixed} ${styles.wFull} ${styles.hFull} ${styles.mt2} ${styles.lgMt0}`} data-num-products="6">
                  <caption className={styles.visuallyHidden}>A table comparing the facets of 6 products</caption>
                  <thead>
                    <tr>
                      <th className={styles.thLeft}>
                        <span className={styles.visuallyHidden}>Facet</span>
                      </th>
                      {products.map((product) => (
                        <th key={product.id}>
                          <div className={`${styles.flex} ${styles.flexCol} ${styles.hFull}`}>
                            <div className={`${styles.relative} ${styles.mb4} ${styles.lastMb0}`}>
                              <div className={`${styles.media} ${styles.wFull}`} style={{ paddingTop: '100.0%' }}>
                                <img 
                                  srcSet={product.imageSet}
                                  src={product.image}
                                  className={styles.imgFit} 
                                  loading="lazy" 
                                  width="1500.0" 
                                  height="1500" 
                                  alt={product.name}
                                />
                                <div className={`${styles.absolute} ${styles.top0} ${styles.start}`}></div>
                              </div>
                            </div>
                            <div className={`${styles.mb4} ${styles.lastMb0} ${styles.flexAuto}`}>{product.name}</div>
                            <a href={product.link} className={`${styles.btn} ${styles.btnPrimary} ${styles.wFull}`}>View details</a>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {features.map((feature, index) => (
                      <React.Fragment key={index}>
                        <tr className={styles.lgHidden}>
                          <th className={`${styles.thTop} ${styles.relative}`} colSpan="6">
                            <span className={styles.sticky}>{feature.name}</span>
                          </th>
                        </tr>
                        <tr>
                          <th className={styles.thLeft}>{feature.name}</th>
                          {feature.values.map((value, valueIndex) => (
                            <td key={valueIndex}>
                              {typeof value === 'object' ? (
                                <div className={`${styles.price} ${styles.priceOnSale}`}>
                                  <div className="price__default">
                                    <span className={styles.priceFrom}>From</span>
                                    <strong className={styles.priceCurrent}>{value.price}</strong>
                                    <s className={styles.priceWas}>{value.wasPrice}</s>
                                  </div>
                                </div>
                              ) : (
                                <div className={`${styles.alignBottom} ${styles.block}`}>
                                  <span className={styles.metafieldSingleLineTextField}>{value}</span>
                                </div>
                              )}
                            </td>
                          ))}
                        </tr>
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductComparisonGrid;