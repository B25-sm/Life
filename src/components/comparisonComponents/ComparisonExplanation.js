'use client';

import React from 'react';

const ComparisonExplanation = () => {
  return (
    <div className="comparison-explanation">
      {/* What Does all of this Mean for You? Section */}
      <div className="shopify-section cc-multi-column">
        <div className="section">
          <div className="container">
            <div className="section__header items-center flex flex-row flex-wrap gap-x-theme">
              <h2 className="h6 section__heading mb-0 flex-auto text-start">
                What Does all of this Mean for You? Comparison Chart Features Explained
              </h2>
            </div>
          </div>
          <div className="container">
            <ul className="flex flex-wrap gap-x-theme gap-y-12 md:gap-y-6" role="list">
              <li className="multi-column grow w-full max-w-none">
                <div className="card relative flex flex-col h-full">
                  <div className="card__info flex flex-col flex-auto items-start pt-6">
                    <h3 className="card__title">Electrode Plate & Chamber Specifications</h3>
                    <div className="card__rte flex-auto rte">
                      <p>
                        The most efficient ionizer plates available in any brand of ionizer industry-wide. 
                        Life&apos;s new XL Matrix™ GRID plates increase the efficiency of the ionization process 
                        by providing more edges for energy to transfer from the plates and into the water – 
                        where alkaline water is actually ionized. Life&apos;s new high efficiency XL Matrix™ 
                        GRID plates produce the highest pH and antioxidant ORP levels you can get in a 
                        home ionizer at full flow rates. Competing ionizers have to slow the flow of water 
                        way down to try and match Life&apos;s performance.
                      </p>
                      <h5>Customized Filtration</h5>
                      <p>
                        Life Ionizers protects you. Did you know that lead, hexavalent chromium 6, and other 
                        toxic metals have been found at unsafe levels in over 1,000 city water supplies? 
                        Life Ionizers has answered the challenge by upgrading our filters to address the 
                        harmful heavy metals that are poisoning your water supply. No other brand of ionizer 
                        works harder to protect you from harmful toxins found in your water supply than 
                        Life Ionizers. M-Series XL filters have been completely reformulated with a 
                        proprietary blend combination of Coconut Shell Carbon, KDF, Vitamin C to reduce 
                        VOCs, heavy metals, excessive levels of scale and corrosive minerals.
                      </p>
                    </div>
                  </div>
                </div>
              </li>
              <li className="multi-column grow w-full max-w-none">
                <div className="card relative flex flex-col h-full">
                  <div className="card__info flex flex-col flex-auto items-start pt-6">
                    <h3 className="card__title">pH, ORP, & Hydrogen Specifications</h3>
                    <div className="card__rte flex-auto rte">
                      <p>
                        Life MicroMembrane™ technology puts more health in every glass Life&apos;s new high 
                        efficiency Micromembranes enable our new 2021 M Series XL ionizers to reach higher 
                        pH and antioxidant ORP values than ever before! You get more acid-fighting pH balance, 
                        and more age-fighting antioxidant potential in every glass of ionized alkaline water 
                        you drink! Competing ionizers with conventional membranes can&apos;t even come close
                      </p>
                      <h5>Power System</h5>
                      <p>
                        Perfectly matched power: Combine Life&apos;s new XL Power™ supplies with XL Matrix GRID 
                        plates and you&apos;ll get the highest pH and antioxidant ORP levels possible. Life&apos;s 
                        high efficiency XL Power™ is perfectly matched to perform with XL Matrix GRID™ 
                        plates to produce the highest possible pH and antioxidant ORP levels with energy-saving 
                        efficiency.You get the highest levels of acid fighting alkalinity and age-fighting 
                        antioxidant potential possible. Competing ionizers can&apos;t even come close: The healthiest 
                        ionized alkaline water in the world is made by Life.
                      </p>
                      <h5>Unique Options and Add on Features</h5>
                      <p>
                        The best quality water ionizers in the industry just got even better! Life Ionizers 
                        has completely redesigned our popular M-Series ionizers and achieved a whole new level 
                        of quality and performance that will have the competition struggling to keep up.
                      </p>
                    </div>
                  </div>
                </div>
              </li>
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

        .max-w-text-large {
          max-width: 100%;
        }
      `}</style>
    </div>
  );
};

export default ComparisonExplanation;