'use client';

import React from 'react';

const FeaturesShowcase = () => {
  const features = [
    {
      id: 'xl-chambers',
      title: 'XL Chambers',
      image: '//lifeionizers.com/cdn/shop/files/XLChambers.jpg?v=1742001235&width=700',
      imageSrcSet: '//lifeionizers.com/cdn/shop/files/XLChambers.jpg?v=1742001235&width=425 340w',
      alt: 'XLChambers',
      description: 'Life\'s new XL chambers are triple reinforced to overcome the #1 cause of water ionizer failure: Ionization chamber breakage. Life\'s new large XL ionization chambers increase the contact time that water has with the ionizer plates, which increases the pH and antioxidant ORP levels that Life Ionizers can produce. Life guarantees that our new M Series XL systems will outperform all other comparable ionizers.'
    },
    {
      id: 'life-micromembrane',
      title: 'Life MicroMembrane',
      image: '//lifeionizers.com/cdn/shop/files/LifeMicroMembrane.jpg?v=1742001237&width=700',
      imageSrcSet: '//lifeionizers.com/cdn/shop/files/LifeMicroMembrane.jpg?v=1742001237&width=425 340w',
      alt: 'LifeMicroMembrane',
      description: 'Puts more health in every glass! Life\'s new high efficiency Micromembranes enable our new 2020 M Series XL ionizers to reach higher pH and antioxidant ORP values than ever before! You get more acid-fighting pH balance, and more age-fighting antioxidant potential in every glass of ionized alkaline water you drink! Competing ionizers with conventional membranes can\'t even come close.'
    },
    {
      id: 'molecular-hydrogen-xl',
      title: 'Molecular Hydrogen XL',
      image: '//lifeionizers.com/cdn/shop/files/MolecularHydrogenXL.jpg?v=1742001236&width=700',
      imageSrcSet: '//lifeionizers.com/cdn/shop/files/MolecularHydrogenXL.jpg?v=1742001236&width=425 340w',
      alt: 'MolecularHydrogenXL',
      description: 'Want hydrogen? Some health experts suggest that consuming hydrogen leads to many health benefits. Life\'s new Molecular Hydrogen XL technology enables Life to make more molecular hydrogen than all other brands of ionizer. Life\'s combination of XL Matrix GRID plates and XL Power Systems produces the highest levels of molecular hydrogen that a glass of ionized alkaline water can hold. Life guarantees it.'
    },
    {
      id: 'customized-pre-filter',
      title: 'Customized Pre-Filter System',
      image: '//lifeionizers.com/cdn/shop/files/CustomizedPreFilterSystem.jpg?v=1742001236&width=700',
      imageSrcSet: '//lifeionizers.com/cdn/shop/files/CustomizedPreFilterSystem.jpg?v=1742001236&width=425 340w',
      alt: 'CustomizedPreFilterSystem',
      description: 'Give your family the gift of water as pure as a mountain spring. Every unit is configured by our water quality experts to filter the toxins found in your water quality report. We take your water quality seriously, so you don\'t have to. Independent lab testing has proven that Life Ionizers\' filtration removes common contaminants including chromium, copper, mercury, lead, and others.'
    },
    {
      id: 'cleantech',
      title: 'CleanTech',
      image: '//lifeionizers.com/cdn/shop/files/CleanTech.jpg?v=1742001236&width=700',
      imageSrcSet: '//lifeionizers.com/cdn/shop/files/CleanTech.jpg?v=1742001236&width=425 340w',
      alt: 'CleanTech',
      description: 'Water ionizers are more prone to hard water deposits until now. Life\'s new CleanTech™ anti-scale technology significantly reduces the tendency of minerals like calcium and magnesium to clog your Life ionizer, while leaving the beneficial minerals you need for better health in your water. You get more beneficial minerals – without hard water deposits – for the healthiest glass of ionized alkaline water ever made.'
    },
    {
      id: 'xl-matrix-grid',
      title: 'XL Matrix GRID',
      image: '//lifeionizers.com/cdn/shop/files/XLMatrixGRID.jpg?v=1742001236&width=700',
      imageSrcSet: '//lifeionizers.com/cdn/shop/files/XLMatrixGRID.jpg?v=1742001236&width=425 340w',
      alt: 'XLMatrixGRID',
      description: 'Most efficient ionizer plates available in any brand of ionizer. Life\'s new XL Matrix GRID™ plates increase the efficiency of the ionization process by providing more edges for energy to transfer from the plates and into the water – where alkaline water is actually ionized. Life\'s new high efficiency XL Matrix GRID™ plates produce the highest pH and antioxidant ORP levels you can get in a home ionizer at full flow rates. Competing ionizers have to slow the flow of water way down to try and match Life\'s performance.'
    },
    {
      id: 'ultraviolet-xl',
      title: 'Ultraviolet XL',
      image: '//lifeionizers.com/cdn/shop/files/UltravioletXL.jpg?v=1742001236&width=700',
      imageSrcSet: '//lifeionizers.com/cdn/shop/files/UltravioletXL.jpg?v=1742001236&width=425 340w',
      alt: 'UltravioletXL',
      description: 'Bacteria and other pathogens can strike at any time. Treatment problems, natural disasters, and even pipeline repairs can introduce harmful pathogens to your water supply – without warning. Life\'s powerful new Ultraviolet XL Sterilization System™ destroys harmful pathogens in your water. Industrial Sized! UV light that is essential as an insurance to any water municipality failure and possible mold/bacteria buildup. A Life Ionizer exclusive that is the only EPA certified way of eliminating viruses, paracystic cysts and more without the use of chemicals.'
    },
    {
      id: 'xl-power',
      title: 'XL Power',
      image: '//lifeionizers.com/cdn/shop/files/XLPower.jpg?v=1742001236&width=700',
      imageSrcSet: '//lifeionizers.com/cdn/shop/files/XLPower.jpg?v=1742001236&width=425 340w',
      alt: 'XLPower',
      description: 'Combine Life\'s new XL Power™ supplies with XL Matrix GRID™ plates and you\'ll get the highest pH and antioxidant ORP levels possible. Life\'s high efficiency XL Power™ is perfectly matched to perform with XL Matrix GRID™ plates to produce the highest possible pH and antioxidant ORP levels with energy-saving efficiency.You get the highest levels of acid fighting alkalinity and age-fighting antioxidant potential possible. Competing ionizers can\'t even come close: The healthiest ionized alkaline water in the world is made by Life.'
    },
    {
      id: 'vitamin-c-ceramic',
      title: 'Vitamin C Ceramic Block',
      image: '//lifeionizers.com/cdn/shop/files/VitaminCCeramicBlock.jpg?v=1742001236&width=700',
      imageSrcSet: '//lifeionizers.com/cdn/shop/files/VitaminCCeramicBlock.jpg?v=1742001236&width=425 340w',
      alt: 'VitaminCCeramicBlock',
      description: 'The natural way to effectively remove up to 99% of chlorine and chloramines in your water. Protect your family from the harmful effects of these water additives, which have proven harmful even in tiny amounts! Drink the purest water possible with natural protection for clean and healthy water.'
    },
    {
      id: 'one-click-filters',
      title: 'One-Click Filters',
      image: '//lifeionizers.com/cdn/shop/files/OneClickFilters.jpg?v=1742001237&width=700',
      imageSrcSet: '//lifeionizers.com/cdn/shop/files/OneClickFilters.jpg?v=1742001237&width=425 340w',
      alt: 'OneClickFilters',
      description: 'Life moved the filters to the top of the machine, giving you easy access to the filters for filter changes – no tools needed! Other brands require special tools, or make you strain to change filters. Life makes it easy to change filters with just one click!'
    },
    {
      id: 'easy-filter-change',
      title: 'Easy Filter Change',
      image: '//lifeionizers.com/cdn/shop/files/EasyFilterChange.jpg?v=1742001235&width=700',
      imageSrcSet: '//lifeionizers.com/cdn/shop/files/EasyFilterChange.jpg?v=1742001235&width=425 340w',
      alt: 'EasyFilterChange',
      description: 'Be notified you of upcoming filter changes so you can order new filters before your old ones run out. No other ionizer alerts you ahead of time to filter changes. This means that with competing ionizers, you can be stuck with worn out filters that allow toxins to enter your water for weeks until they ship you new filters. Life makes sure you know ahead of time so you are always protected from toxic chemicals in your water.'
    }
  ];

  return (
    <div className="features-showcase">
        <div className="shopify-section cc-rich-text mb-0 pb-0">
            <div className="section color-scheme--transparent">
            <div className="container flex justify-start text-start md-down:text-center">
                <div className="max-w-text-large">
                <h2 className="section__block section__block--heading md-down:px-gutter h5">
                    <span className="contained-heading inline-block">Country of Origin</span>
                </h2>
                <div className="section__block md-down:px-gutter rte mr-auto">
                    <p>
                    The below table represents an analysis of the distributor of the respective product line. 
                    It is important that you are dealing with a company that has a good track record which can 
                    provide you with the best support available
                    </p>
                </div>
                </div>
            </div>
            </div>
        </div>
      <div className="shopify-section cc-multi-column mt-0 pt-0">
        <div className="section">
          <div className="container">
            <ul className="flex flex-wrap gap-x-theme gap-y-12 md:gap-y-6" role="list">
              {features.map((feature, index) => (
                <li 
                  key={feature.id} 
                  className="multi-column grow w-full max-w-none"
                  style={{ animationDelay: `${0.07 + (index * 0.07)}s` }}
                >
                  <div className="card relative flex flex-col h-full">
                    <div className="card__media media relative w-full text-center">
                      <img
                        srcSet={feature.imageSrcSet}
                        sizes="(min-width: 1388px) calc((1260px - 24px) / 2), (min-width: 1280px) calc((100vw - 152px) / 2), (min-width: 769px) calc((100vw - 88px) / 2), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)"
                        src={feature.image}
                        className="video-played-hidden"
                        style={{ objectPosition: '50.0% 50.0%' }}
                        loading="lazy"
                        width="425.0"
                        height="100"
                        alt={feature.alt}
                      />
                    </div>
                    <div className="card__info flex flex-col flex-auto items-start pt-6">
                      <div className="card__rte flex-auto rte">
                        <p>{feature.description}</p>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        @media (min-width: 769px) {
          .multi-column {
            width: calc(50% - var(--column-gap));
          }
        }

        @media (min-width: 1024px) {
          .multi-column {
            width: calc((100% / 3) - var(--column-gap));
          }
        }
      `}</style>
    </div>
  );
};

export default FeaturesShowcase;