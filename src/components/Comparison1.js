'use client';

import { useState, useEffect } from 'react';

const MXLIonizerComparison = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // MXL Ionizer models data
  const ionizerModels = [
    {
      id: 'mxl-5',
      name: 'MXL-5',
      title: 'Best Value Ionizer Core MXL-5™ Alkaline Water Hydrogen Machine',
      image: '//lifeionizers.com/cdn/shop/files/MXL-5_02.png?v=1741812519&width=460',
      imageSrcSet: '//lifeionizers.com/cdn/shop/files/MXL-5_02.png?v=1741812519&width=400 320w, //lifeionizers.com/cdn/shop/files/MXL-5_02.png?v=1741812519&width=575 460w, //lifeionizers.com/cdn/shop/files/MXL-5_02.png?v=1741812519&width=750 600w, //lifeionizers.com/cdn/shop/files/MXL-5_02.png?v=1741812519&width=875 700w, //lifeionizers.com/cdn/shop/files/MXL-5_02.png?v=1741812519&width=1000 800w, //lifeionizers.com/cdn/shop/files/MXL-5_02.png?v=1741812519&width=1125 900w, //lifeionizers.com/cdn/shop/files/MXL-5_02.png?v=1741812519&width=1500 1200w',
      alt: 'MXL 5 Life Ionizer Alkaline Water Purifier hydrogen machine',
      url: '/products/life-water-ionizer-mxl-5',
      price: '$1,397.00',
      comparePrice: '$1,497.00',
      underCounterPrice: 'Not Available',
      plates: 5,
      plateSurfaceArea: 'Medium',
      wattage: 'Adjustable to 249 Watts',
      warranty: '7 Years Parts & Labor',
      maxORP: 'Up to -507',
      orpAt95pH: 'Up to -213',
      phRange: '3.0 - 9.8 pH',
      flowRate: '3 Liters per Minute',
      uvSterilization: false,
      established: '1996',
      country: 'USA/Korea',
      updated: 'Model Updated 2023'
    },
    {
      id: 'mxl-7',
      name: 'MXL-7',
      title: 'Daily Essential Ionizer Elevate MXL-7™ Alkaline Water Hydrogen Unit',
      image: '//lifeionizers.com/cdn/shop/files/MXL-7_02.png?v=1741639916&width=460',
      imageSrcSet: '//lifeionizers.com/cdn/shop/files/MXL-7_02.png?v=1741639916&width=400 320w, //lifeionizers.com/cdn/shop/files/MXL-7_02.png?v=1741639916&width=575 460w, //lifeionizers.com/cdn/shop/files/MXL-7_02.png?v=1741639916&width=750 600w, //lifeionizers.com/cdn/shop/files/MXL-7_02.png?v=1741639916&width=875 700w, //lifeionizers.com/cdn/shop/files/MXL-7_02.png?v=1741639916&width=1000 800w, //lifeionizers.com/cdn/shop/files/MXL-7_02.png?v=1741639916&width=1125 900w, //lifeionizers.com/cdn/shop/files/MXL-7_02.png?v=1741639916&width=1500 1200w',
      alt: 'MXL 7 Life Ionizer Alkaline Water Purifier hydrogen system',
      url: '/products/life-water-ionizer-mxl-7',
      price: '$1,797.00',
      comparePrice: '$1,997.00',
      underCounterPrice: '$2,497',
      plates: 7,
      plateSurfaceArea: 'Medium',
      wattage: 'Adjustable to 450 Watts',
      warranty: '10 Years Parts & Lifetime Labor',
      maxORP: 'Up to -811',
      orpAt95pH: 'Up to -411',
      phRange: '2.0 - 11.5 pH',
      flowRate: '4 Liters per Minute',
      uvSterilization: true,
      established: '1996',
      country: 'USA/Korea',
      updated: 'Model Updated 2023'
    },
    {
      id: 'mxl-9',
      name: 'MXL-9',
      title: 'Strongest Ionizer Supreme MXL-9™ Alkaline Water Hydrogen Machine',
      image: '//lifeionizers.com/cdn/shop/files/MXL-9_02.png?v=1741812898&width=460',
      imageSrcSet: '//lifeionizers.com/cdn/shop/files/MXL-9_02.png?v=1741812898&width=400 320w, //lifeionizers.com/cdn/shop/files/MXL-9_02.png?v=1741812898&width=575 460w, //lifeionizers.com/cdn/shop/files/MXL-9_02.png?v=1741812898&width=750 600w, //lifeionizers.com/cdn/shop/files/MXL-9_02.png?v=1741812898&width=875 700w, //lifeionizers.com/cdn/shop/files/MXL-9_02.png?v=1741812898&width=1000 800w, //lifeionizers.com/cdn/shop/files/MXL-9_02.png?v=1741812898&width=1125 900w, //lifeionizers.com/cdn/shop/files/MXL-9_02.png?v=1741812898&width=1500 1200w',
      alt: 'MXL 9 Life Ionizer Alkaline Purifier Water Machine',
      url: '/products/life-ionizer-mxl-9',
      price: '$2,247.00',
      comparePrice: '$2,497.00',
      underCounterPrice: '$2,997',
      plates: 9,
      plateSurfaceArea: 'Large',
      wattage: 'Adjustable to 504 Watts',
      warranty: 'Guaranteed for Life',
      maxORP: 'Up to -811',
      orpAt95pH: 'Up to -411',
      phRange: '2.0 - 11.5 pH',
      flowRate: '4 Liters per Minute',
      uvSterilization: true,
      established: '1996',
      country: 'USA/Korea',
      updated: 'Model Updated 2023'
    },
    {
      id: 'mxl-11',
      name: 'MXL-11',
      title: 'Optimal Performing Ionizer Omega MXL-11™ Alkaline Water Hydrogen Machine',
      image: '//lifeionizers.com/cdn/shop/files/MXL-11_02.png?v=1741812957&width=460',
      imageSrcSet: '//lifeionizers.com/cdn/shop/files/MXL-11_02.png?v=1741812957&width=400 320w, //lifeionizers.com/cdn/shop/files/MXL-11_02.png?v=1741812957&width=575 460w, //lifeionizers.com/cdn/shop/files/MXL-11_02.png?v=1741812957&width=750 600w, //lifeionizers.com/cdn/shop/files/MXL-11_02.png?v=1741812957&width=875 700w, //lifeionizers.com/cdn/shop/files/MXL-11_02.png?v=1741812957&width=1000 800w, //lifeionizers.com/cdn/shop/files/MXL-11_02.png?v=1741812957&width=1125 900w, //lifeionizers.com/cdn/shop/files/MXL-11_02.png?v=1741812957&width=1500 1200w',
      alt: 'MXL 11 Life Ionizer Alkaline Water Purifier Machine',
      url: '/products/life-ionizer-mxl-11',
      price: '$2,697.00',
      comparePrice: '$2,997.00',
      underCounterPrice: '$3,497',
      plates: 11,
      plateSurfaceArea: 'Large',
      wattage: 'Adjustable to 800 Watts',
      warranty: 'Guaranteed for Life',
      maxORP: 'Up to -880',
      orpAt95pH: 'Up to -411',
      phRange: '2.0 - 11.5 pH',
      flowRate: '4 Liters per Minute',
      uvSterilization: true,
      established: '1996',
      country: 'USA/Korea',
      updated: 'Model Updated 2023'
    },
    {
      id: 'mxl-13',
      name: 'MXL-13',
      title: 'Top Rated Ionizer Titan MXL-13 Alkaline Water Ionizer Molecular Hydrogen Machine',
      image: '//lifeionizers.com/cdn/shop/files/MXL-13_02.png?v=1741709229&width=460',
      imageSrcSet: '//lifeionizers.com/cdn/shop/files/MXL-13_02.png?v=1741709229&width=400 320w, //lifeionizers.com/cdn/shop/files/MXL-13_02.png?v=1741709229&width=575 460w, //lifeionizers.com/cdn/shop/files/MXL-13_02.png?v=1741709229&width=750 600w, //lifeionizers.com/cdn/shop/files/MXL-13_02.png?v=1741709229&width=875 700w, //lifeionizers.com/cdn/shop/files/MXL-13_02.png?v=1741709229&width=1000 800w, //lifeionizers.com/cdn/shop/files/MXL-13_02.png?v=1741709229&width=1125 900w, //lifeionizers.com/cdn/shop/files/MXL-13_02.png?v=1741709229&width=1500 1200w',
      alt: 'MXL 13 Life Ionizer Alkaline Water Purifier',
      url: '/products/life-ionizer-mxl-13',
      price: '$3,197.00',
      comparePrice: '$3,497.00',
      underCounterPrice: '$3,997',
      plates: 13,
      plateSurfaceArea: 'Oversized',
      wattage: 'Adjustable to 800 Watts',
      warranty: 'Guaranteed for Life',
      maxORP: 'Up to -903',
      orpAt95pH: 'Up to -616',
      phRange: '1.7 - 12.2 pH',
      flowRate: '6 Liters per Minute',
      uvSterilization: true,
      established: '1996',
      country: 'USA/Korea',
      updated: 'Model Updated 2023'
    },
    {
      id: 'mxl-15',
      name: 'MXL-15',
      title: 'Life Ionizer MXL-15 Alkaline Water Ionizer Hydrogen Machine',
      image: '//lifeionizers.com/cdn/shop/files/MXL-15_02.png?v=1741813341&width=460',
      imageSrcSet: '//lifeionizers.com/cdn/shop/files/MXL-15_02.png?v=1741813341&width=400 320w, //lifeionizers.com/cdn/shop/files/MXL-15_02.png?v=1741813341&width=575 460w, //lifeionizers.com/cdn/shop/files/MXL-15_02.png?v=1741813341&width=750 600w, //lifeionizers.com/cdn/shop/files/MXL-15_02.png?v=1741813341&width=875 700w, //lifeionizers.com/cdn/shop/files/MXL-15_02.png?v=1741813341&width=1000 800w, //lifeionizers.com/cdn/shop/files/MXL-15_02.png?v=1741813341&width=1125 900w, //lifeionizers.com/cdn/shop/files/MXL-15_02.png?v=1741813341&width=1500 1200w',
      alt: 'MXL 15 Life Ionizer Alkaline Water Purifier system',
      url: '/products/life-ionizer-mxl-15',
      price: '$3,497.00',
      comparePrice: '$3,997.00',
      underCounterPrice: '$4,497',
      plates: 15,
      plateSurfaceArea: 'Oversized',
      wattage: 'Adjustable to 800 Watts',
      warranty: 'Guaranteed for Life',
      maxORP: 'Up to -1003',
      orpAt95pH: 'Up to -966',
      phRange: '1.7 - 12.2 pH',
      flowRate: '6.5 Liters per Minute',
      uvSterilization: true,
      established: '1996',
      country: 'USA/Korea',
      updated: 'Model Updated 2023'
    }
  ];


  const renderPrice = (model) => (
    <div className="price price--on-sale">
      <div className="price__default">
        <span className="price__from">From</span>
        <strong className="price__current">{model.price}</strong>
        <s className="price__was">{model.comparePrice}</s>
      </div>
    </div>
  );

  const renderCheckmark = (hasFeature) => (
    hasFeature ? '✔️' : '❌'
  );

  return (
    <div className="mxli-ionizer-comparison">
      {/* Header Section */}
      <div className="shopify-section cc-rich-text">
        <div className="section color-scheme--transparent">
          <div className="container flex justify-center text-center md-down:text-center">
            <div className="max-w-text-overlay">
              <div className="section__block reading-width--inline md-down:px-gutter rte mx-auto enlarge-text">
                <h1>Life Ionizers 2025 MXL Ionizer Models Compared</h1>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Comparison Grid Section */}
      <section className="shopify-section cc-product-comparison-grid">
        <div className="section">
          <div className="container relative">
            <div className="slider slider--mobile product-comparison-slider">
              <div className="container product-comparison-container">
                <table className="product-comparison-grid product-comparison-grid--wide table-fixed w-full h-full mt-2 lg:mt-0">
                  <caption className="visually-hidden">A table comparing the facets of 6 MXL Ionizer products</caption>
                  
                  {/* Table Header */}
                  <thead>
                    <tr>
                      <th className="product-comparison-grid__th--left">
                        <span className="visually-hidden">Facet</span>
                      </th>
                      {ionizerModels.map((model) => (
                        <th key={model.id}>
                          <div className="product-header-cell">
                            <div className="relative mb-4 last:mb-0">
                              <div className="media w-full" style={{paddingTop: '100.0%'}}>
                                <img 
                                  srcSet={model.imageSrcSet}
                                  src={model.image}
                                  className="img-fit" 
                                  loading="lazy" 
                                  width="1500.0" 
                                  height="1500" 
                                  alt={model.alt}
                                />
                              </div>
                            </div>
                            <div className="mb-4 last:mb-0 flex-auto">{model.title}</div>
                            <a href={model.url} className="btn btn--primary w-full">View details</a>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>

                  {/* Table Body */}
                  <tbody>
                    {/* By */}
                    {isMobile && (
                      <tr className="lg:hidden">
                        <th className="product-comparison-grid__th--top relative" colSpan="6">
                          <span className="product-comparison-grid__sticky">By</span>
                        </th>
                      </tr>
                    )}
                    <tr>
                      <th className="product-comparison-grid__th--left">By</th>
                      {ionizerModels.map((model) => (
                        <td key={model.id}>Life Ionizers</td>
                      ))}
                    </tr>

                    {/* Price */}
                    {isMobile && (
                      <tr className="lg:hidden">
                        <th className="product-comparison-grid__th--top relative" colSpan="6">
                          <span className="product-comparison-grid__sticky">Price</span>
                        </th>
                      </tr>
                    )}
                    <tr>
                      <th className="product-comparison-grid__th--left">Price</th>
                      {ionizerModels.map((model) => (
                        <td key={model.id}>{renderPrice(model)}</td>
                      ))}
                    </tr>

                    {/* Under Counter Pricing Option */}
                    {isMobile && (
                      <tr className="lg:hidden">
                        <th className="product-comparison-grid__th--top relative" colSpan="6">
                          <span className="product-comparison-grid__sticky">Under Counter Pricing Option</span>
                        </th>
                      </tr>
                    )}
                    <tr>
                      <th className="product-comparison-grid__th--left">Under Counter Pricing Option</th>
                      {ionizerModels.map((model) => (
                        <td key={model.id}>
                          <div className="align-bottom block">
                            <span className="metafield-single_line_text_field">{model.underCounterPrice}</span>
                          </div>
                        </td>
                      ))}
                    </tr>

                    {/* Number of Plates */}
                    {isMobile && (
                      <tr className="lg:hidden">
                        <th className="product-comparison-grid__th--top relative" colSpan="6">
                          <span className="product-comparison-grid__sticky">Number of Plates</span>
                        </th>
                      </tr>
                    )}
                    <tr>
                      <th className="product-comparison-grid__th--left">Number of Plates</th>
                      {ionizerModels.map((model) => (
                        <td key={model.id}>
                          <div className="align-bottom block">
                            <span className="metafield-number_integer">{model.plates}</span>
                          </div>
                        </td>
                      ))}
                    </tr>

                    {/* Plate Surface Area */}
                    {isMobile && (
                      <tr className="lg:hidden">
                        <th className="product-comparison-grid__th--top relative" colSpan="6">
                          <span className="product-comparison-grid__sticky">Plate Surface Area</span>
                        </th>
                      </tr>
                    )}
                    <tr>
                      <th className="product-comparison-grid__th--left">Plate Surface Area</th>
                      {ionizerModels.map((model) => (
                        <td key={model.id}>
                          <div className="align-bottom block">
                            <span className="metafield-single_line_text_field">{model.plateSurfaceArea}</span>
                          </div>
                        </td>
                      ))}
                    </tr>

                    {/* Platinum Coated Titanium Plates (8x Coating) */}
                    {isMobile && (
                      <tr className="lg:hidden">
                        <th className="product-comparison-grid__th--top relative" colSpan="6">
                          <span className="product-comparison-grid__sticky">Platinum Coated Titanium Plates (8x Coating)</span>
                        </th>
                      </tr>
                    )}
                    <tr>
                      <th className="product-comparison-grid__th--left">Platinum Coated Titanium Plates (8x Coating)</th>
                      {ionizerModels.map((model) => (
                        <td key={model.id}>{renderCheckmark(true)}</td>
                      ))}
                    </tr>

                    {/* XL Matrix GRID™ or Flat Plate Options */}
                    {isMobile && (
                      <tr className="lg:hidden">
                        <th className="product-comparison-grid__th--top relative" colSpan="6">
                          <span className="product-comparison-grid__sticky">XL Matrix GRID™ or Flat Plate Options</span>
                        </th>
                      </tr>
                    )}
                    <tr>
                      <th className="product-comparison-grid__th--left">XL Matrix GRID™ or Flat Plate Options</th>
                      {ionizerModels.map((model) => (
                        <td key={model.id}>{renderCheckmark(true)}</td>
                      ))}
                    </tr>

                    {/* Filtration */}
                    {isMobile && (
                      <tr className="lg:hidden">
                        <th className="product-comparison-grid__th--top relative" colSpan="6">
                          <span className="product-comparison-grid__sticky">Filtration</span>
                        </th>
                      </tr>
                    )}
                    <tr>
                      <th className="product-comparison-grid__th--left">Filtration</th>
                      {ionizerModels.map((model) => (
                        <td key={model.id}>
                          <div className="align-bottom block">
                            <span className="metafield-single_line_text_field">2 Internal</span>
                          </div>
                        </td>
                      ))}
                    </tr>

                    {/* Customized External Filtration */}
                    {isMobile && (
                      <tr className="lg:hidden">
                        <th className="product-comparison-grid__th--top relative" colSpan="6">
                          <span className="product-comparison-grid__sticky">Customized External Filtration</span>
                        </th>
                      </tr>
                    )}
                    <tr>
                      <th className="product-comparison-grid__th--left">Customized External Filtration</th>
                      {ionizerModels.map((model) => (
                        <td key={model.id}>{renderCheckmark(true)}</td>
                      ))}
                    </tr>

                    {/* Free Water Quality Report Included */}
                    {isMobile && (
                      <tr className="lg:hidden">
                        <th className="product-comparison-grid__th--top relative" colSpan="6">
                          <span className="product-comparison-grid__sticky">Free Water Quality Report Included</span>
                        </th>
                      </tr>
                    )}
                    <tr>
                      <th className="product-comparison-grid__th--left">Free Water Quality Report Included</th>
                      {ionizerModels.map((model) => (
                        <td key={model.id}>{renderCheckmark(true)}</td>
                      ))}
                    </tr>

                    {/* Chloramine Reduction System */}
                    {isMobile && (
                      <tr className="lg:hidden">
                        <th className="product-comparison-grid__th--top relative" colSpan="6">
                          <span className="product-comparison-grid__sticky">Chloramine Reduction System</span>
                        </th>
                      </tr>
                    )}
                    <tr>
                      <th className="product-comparison-grid__th--left">Chloramine Reduction System</th>
                      {ionizerModels.map((model) => (
                        <td key={model.id}>{renderCheckmark(true)}</td>
                      ))}
                    </tr>

                    {/* XL Power™ SMPS */}
                    {isMobile && (
                      <tr className="lg:hidden">
                        <th className="product-comparison-grid__th--top relative" colSpan="6">
                          <span className="product-comparison-grid__sticky">XL Power™ SMPS</span>
                        </th>
                      </tr>
                    )}
                    <tr>
                      <th className="product-comparison-grid__th--left">XL Power™ SMPS</th>
                      {ionizerModels.map((model) => (
                        <td key={model.id}>{renderCheckmark(true)}</td>
                      ))}
                    </tr>

                    {/* Wattage */}
                    {isMobile && (
                      <tr className="lg:hidden">
                        <th className="product-comparison-grid__th--top relative" colSpan="6">
                          <span className="product-comparison-grid__sticky">Wattage</span>
                        </th>
                      </tr>
                    )}
                    <tr>
                      <th className="product-comparison-grid__th--left">Wattage</th>
                      {ionizerModels.map((model) => (
                        <td key={model.id}>
                          <div className="align-bottom block">
                            <span className="metafield-single_line_text_field">{model.wattage}</span>
                          </div>
                        </td>
                      ))}
                    </tr>

                    {/* Warranty */}
                    {isMobile && (
                      <tr className="lg:hidden">
                        <th className="product-comparison-grid__th--top relative" colSpan="6">
                          <span className="product-comparison-grid__sticky">Warranty</span>
                        </th>
                      </tr>
                    )}
                    <tr>
                      <th className="product-comparison-grid__th--left">Warranty</th>
                      {ionizerModels.map((model) => (
                        <td key={model.id}>
                          <div className="align-bottom block">
                            <span className="metafield-single_line_text_field">{model.warranty}</span>
                          </div>
                        </td>
                      ))}
                    </tr>

                    {/* Maximum ORP Levels */}
                    {isMobile && (
                      <tr className="lg:hidden">
                        <th className="product-comparison-grid__th--top relative" colSpan="6">
                          <span className="product-comparison-grid__sticky">Maximum ORP Levels</span>
                        </th>
                      </tr>
                    )}
                    <tr>
                      <th className="product-comparison-grid__th--left">Maximum ORP Levels</th>
                      {ionizerModels.map((model) => (
                        <td key={model.id}>
                          <div className="align-bottom block">
                            <span className="metafield-single_line_text_field">{model.maxORP}</span>
                          </div>
                        </td>
                      ))}
                    </tr>

                    {/* ORP Levels at 9.5 pH */}
                    {isMobile && (
                      <tr className="lg:hidden">
                        <th className="product-comparison-grid__th--top relative" colSpan="6">
                          <span className="product-comparison-grid__sticky">ORP Levels at 9.5 pH</span>
                        </th>
                      </tr>
                    )}
                    <tr>
                      <th className="product-comparison-grid__th--left">ORP Levels at 9.5 pH</th>
                      {ionizerModels.map((model) => (
                        <td key={model.id}>
                          <div className="align-bottom block">
                            <span className="metafield-single_line_text_field">{model.orpAt95pH}</span>
                          </div>
                        </td>
                      ))}
                    </tr>

                    {/* pH Range */}
                    {isMobile && (
                      <tr className="lg:hidden">
                        <th className="product-comparison-grid__th--top relative" colSpan="6">
                          <span className="product-comparison-grid__sticky">pH Range</span>
                        </th>
                      </tr>
                    )}
                    <tr>
                      <th className="product-comparison-grid__th--left">pH Range</th>
                      {ionizerModels.map((model) => (
                        <td key={model.id}>
                          <div className="align-bottom block">
                            <span className="metafield-single_line_text_field">{model.phRange}</span>
                          </div>
                        </td>
                      ))}
                    </tr>

                    {/* Flow Rate */}
                    {isMobile && (
                      <tr className="lg:hidden">
                        <th className="product-comparison-grid__th--top relative" colSpan="6">
                          <span className="product-comparison-grid__sticky">Flow Rate</span>
                        </th>
                      </tr>
                    )}
                    <tr>
                      <th className="product-comparison-grid__th--left">Flow Rate</th>
                      {ionizerModels.map((model) => (
                        <td key={model.id}>
                          <div className="align-bottom block">
                            <span className="metafield-single_line_text_field">{model.flowRate}</span>
                          </div>
                        </td>
                      ))}
                    </tr>

                    {/* Industrial-sized Ultraviolet XL™ Sterilization System */}
                    {isMobile && (
                      <tr className="lg:hidden">
                        <th className="product-comparison-grid__th--top relative" colSpan="6">
                          <span className="product-comparison-grid__sticky">Industrial-sized Ultraviolet XL™ Sterilization System</span>
                        </th>
                      </tr>
                    )}
                    <tr>
                      <th className="product-comparison-grid__th--left">Industrial-sized Ultraviolet XL™ Sterilization System</th>
                      {ionizerModels.map((model) => (
                        <td key={model.id}>
                          <div className="align-bottom block">
                            <div className="metafield-rich_text_field rte">
                              <p>{model.uvSterilization ? '✔️' : 'Not Available'}</p>
                            </div>
                          </div>
                        </td>
                      ))}
                    </tr>

                    {/* Easy-Notify Filter Change™ System */}
                    {isMobile && (
                      <tr className="lg:hidden">
                        <th className="product-comparison-grid__th--top relative" colSpan="6">
                          <span className="product-comparison-grid__sticky">Easy-Notify Filter Change™ System</span>
                        </th>
                      </tr>
                    )}
                    <tr>
                      <th className="product-comparison-grid__th--left">Easy-Notify Filter Change™ System</th>
                      {ionizerModels.map((model) => (
                        <td key={model.id}>{renderCheckmark(true)}</td>
                      ))}
                    </tr>

                    {/* Optional Mineral & Supplement Injection System */}
                    {isMobile && (
                      <tr className="lg:hidden">
                        <th className="product-comparison-grid__th--top relative" colSpan="6">
                          <span className="product-comparison-grid__sticky">Optional Mineral & Supplement Injection System</span>
                        </th>
                      </tr>
                    )}
                    <tr>
                      <th className="product-comparison-grid__th--left">Optional Mineral & Supplement Injection System</th>
                      {ionizerModels.map((model) => (
                        <td key={model.id}>{renderCheckmark(true)}</td>
                      ))}
                    </tr>

                    {/* Life MicroMembrane™ Technology */}
                    {isMobile && (
                      <tr className="lg:hidden">
                        <th className="product-comparison-grid__th--top relative" colSpan="6">
                          <span className="product-comparison-grid__sticky">Life MicroMembrane™ Technology</span>
                        </th>
                      </tr>
                    )}
                    <tr>
                      <th className="product-comparison-grid__th--left">Life MicroMembrane™ Technology</th>
                      {ionizerModels.map((model) => (
                        <td key={model.id}>{renderCheckmark(true)}</td>
                      ))}
                    </tr>

                    {/* Top-loading One-Click Filters™ */}
                    {isMobile && (
                      <tr className="lg:hidden">
                        <th className="product-comparison-grid__th--top relative" colSpan="6">
                          <span className="product-comparison-grid__sticky">Top-loading One-Click Filters™</span>
                        </th>
                      </tr>
                    )}
                    <tr>
                      <th className="product-comparison-grid__th--left">Top-loading One-Click Filters™</th>
                      {ionizerModels.map((model) => (
                        <td key={model.id}>{renderCheckmark(true)}</td>
                      ))}
                    </tr>

                    {/* Vitamin C Ceramic Block Filtration */}
                    {isMobile && (
                      <tr className="lg:hidden">
                        <th className="product-comparison-grid__th--top relative" colSpan="6">
                          <span className="product-comparison-grid__sticky">Vitamin C Ceramic Block Filtration</span>
                        </th>
                      </tr>
                    )}
                    <tr>
                      <th className="product-comparison-grid__th--left">Vitamin C Ceramic Block Filtration</th>
                      {ionizerModels.map((model) => (
                        <td key={model.id}>{renderCheckmark(true)}</td>
                      ))}
                    </tr>

                    {/* Life CleanTech™ Filtration System */}
                    {isMobile && (
                      <tr className="lg:hidden">
                        <th className="product-comparison-grid__th--top relative" colSpan="6">
                          <span className="product-comparison-grid__sticky">Life CleanTech™ Filtration System</span>
                        </th>
                      </tr>
                    )}
                    <tr>
                      <th className="product-comparison-grid__th--left">Life CleanTech™ Filtration System</th>
                      {ionizerModels.map((model) => (
                        <td key={model.id}>{renderCheckmark(true)}</td>
                      ))}
                    </tr>

                    {/* Molecular Hydrogen XL™ Technology */}
                    {isMobile && (
                      <tr className="lg:hidden">
                        <th className="product-comparison-grid__th--top relative" colSpan="6">
                          <span className="product-comparison-grid__sticky">Molecular Hydrogen XL™ Technology</span>
                        </th>
                      </tr>
                    )}
                    <tr>
                      <th className="product-comparison-grid__th--left">Molecular Hydrogen XL™ Technology</th>
                      {ionizerModels.map((model) => (
                        <td key={model.id}>{renderCheckmark(true)}</td>
                      ))}
                    </tr>

                    {/* Updated */}
                    {isMobile && (
                      <tr className="lg:hidden">
                        <th className="product-comparison-grid__th--top relative" colSpan="6">
                          <span className="product-comparison-grid__sticky">Updated</span>
                        </th>
                      </tr>
                    )}
                    <tr>
                      <th className="product-comparison-grid__th--left">Updated</th>
                      {ionizerModels.map((model) => (
                        <td key={model.id}>
                          <div className="align-bottom block">
                            <span className="metafield-single_line_text_field">{model.updated}</span>
                          </div>
                        </td>
                      ))}
                    </tr>

                    {/* Established in the USA */}
                    {isMobile && (
                      <tr className="lg:hidden">
                        <th className="product-comparison-grid__th--top relative" colSpan="6">
                          <span className="product-comparison-grid__sticky">Established in the USA</span>
                        </th>
                      </tr>
                    )}
                    <tr>
                      <th className="product-comparison-grid__th--left">Established in the USA</th>
                      {ionizerModels.map((model) => (
                        <td key={model.id}>
                          <div className="align-bottom block">
                            <span className="metafield-single_line_text_field">{model.established}</span>
                          </div>
                        </td>
                      ))}
                    </tr>

                    {/* Country of Origin */}
                    {isMobile && (
                      <tr className="lg:hidden">
                        <th className="product-comparison-grid__th--top relative" colSpan="6">
                          <span className="product-comparison-grid__sticky">Country of Origin</span>
                        </th>
                      </tr>
                    )}
                    <tr>
                      <th className="product-comparison-grid__th--left">Country of Origin</th>
                      {ionizerModels.map((model) => (
                        <td key={model.id}>
                          <div className="align-bottom block">
                            <span className="metafield-single_line_text_field">{model.country}</span>
                          </div>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Custom Styles */}
      <style jsx>{`
        .mxli-ionizer-comparison {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }

        .shopify-section {
          margin-bottom: 2rem;
        }

        .section {
          padding: 0 5rem;
          margin: 70px 0;
        }

        .container {
          max-width: 2000px;
          margin: 0 auto;
          padding: 0 1rem;
        }

        .enlarge-text h1 {
          font-size: 30px;
          margin: 0;
          color: #333;
        }

        @media screen and (max-width: 480px) {
          .enlarge-text h1 {
            font-size: 24px;
          }
        }

        .product-comparison-grid {
          width: 100%;
          border-collapse: collapse;
          table-layout: fixed;
        }

        .product-comparison-grid th,
        .product-comparison-grid td {
          padding: 1rem;
          text-align: left;
          vertical-align: top;
        }

        .product-comparison-grid th:first-child,
        .product-comparison-grid td:first-child {
          border-left: none;
          border-right:none;
        }

        .product-comparison-grid th:last-child,
        .product-comparison-grid td:last-child {
          border-right: none;
        }

        /* Remove borders from image, title, and button sections */
        .product-comparison-grid thead th {
          border: none;
        }

        
        /* Style for product header cells (image, title, button) */
        .product-comparison-grid thead th:not(:first-child) {
          border: none;
          padding: 0;
        }

        .product-header-cell {
          padding: 1rem;
          display: flex;
          flex-direction: column;
          height: 100%;
        }

        /* Ensure proper spacing for product cells */
        .product-header-cell .media {
          margin-bottom: 1rem;
        }

        .product-header-cell .btn {
          margin-top: 1rem;
        }

        .product-comparison-grid__th--left {
          font-weight: 600;
          color: #374151;
          width: 200px;
        }

        .product-comparison-grid__th--top {
          background-color: #f3f4f6;
          font-weight: 600;
          color: #374151;
        }

        .product-comparison-grid__sticky {
          position: sticky;
          top: 0;
          background-color: #f3f4f6;
          padding: 0.5rem;
          border-radius: 4px;
        }

        .media {
          position: relative;
          width: 100%;
          height: 100%;
        }

        .img-fit {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .btn {
          display: inline-block;
          padding: 0.75rem 1.5rem;
          background-color: #dc2626;
          color: white;
          text-decoration: none;
          border-radius: 999px;
          font-weight: 500;
          text-align: center;
          transition: background-color 0.2s;
        }

        .btn:hover {
          background-color: #b91c1c;
        }

        .btn--primary {
          background-color: #dc2626;
        }

        .price {
          margin: 0.5rem 0;
        }

        .price__default {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .price__from {
          font-size: 0.875rem;
          color: #6b7280;
        }

        .price__current {
          font-size: 1.25rem;
          font-weight: 700;
          color: #dc2626;
        }

        .price__was {
          font-size: 1rem;
          color: #9ca3af;
          text-decoration: line-through;
        }

        .price--on-sale .price__current {
          color: #dc2626;
        }

        .visually-hidden {
          position: absolute;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          border: 0;
        }

        .align-bottom {
          display: flex;
          align-items: flex-end;
        }

        .block {
          display: block;
        }

        .metafield-single_line_text_field,
        .metafield-number_integer,
        .metafield-rich_text_field {
          font-size: 0.875rem;
          color: #374151;
        }

        .rte p {
          margin: 0;
        }

        /* Mobile responsive */
        @media screen and (max-width: 1024px) {
          .product-comparison-grid {
            font-size: 0.875rem;
          }
          
          .product-comparison-grid th,
          .product-comparison-grid td {
            padding: 0.75rem 0.5rem;
          }
        }

        @media screen and (max-width: 768px) {
          .container {
            padding: 0 0.5rem;
          }
          
          .product-comparison-grid th,
          .product-comparison-grid td {
            padding: 0.5rem 0.25rem;
            font-size: 0.75rem;
          }
        }
      `}</style>
    </div>
  );
};

export default MXLIonizerComparison;