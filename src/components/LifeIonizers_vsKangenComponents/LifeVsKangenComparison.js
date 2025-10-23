'use client';

import React from 'react';

const LifeVsKangenComparison = () => {
  const comparisonData = [
    {
      feature: 'pH & ORP',
      life: 'Our \'M\' Series XL 7 Plate ranges from 2.5 to 11 pH with Antioxidant Potential Levels up to -700',
      kangen: 'The Kangen machine provides a pH range of 4.5 to 10.3 pH without chemicals. It is possible to reach nearly -600 ORP, but not at drinkable pH levels'
    },
    {
      feature: 'Price',
      life: 'Life Ionizers \'M\' Series includes high quality machines starting at $1,497.00 - we guarantee something to match everyone\'s specific budget and needs',
      kangen: 'Kangen machines start at $2,810.00 and go up'
    },
    {
      feature: 'Filtration',
      life: 'Every Life Ionizer comes with a free customized filtration system configured to address particular toxins and contaminants in your water',
      kangen: 'One Internal Filter'
    },
    {
      feature: 'Counter Top or Under Counter',
      life: 'Starting with the MXL-7 and up, every unit can be converted from counter top to under counter and vice versa',
      kangen: 'Either counter top only or under counter only'
    },
    {
      feature: 'Warranty',
      life: 'Our MXL-9 model and up include Guaranteed Lifetime Warranties',
      kangen: 'Limited 5 Year Warranty'
    },
    {
      feature: 'Return Policy',
      life: '75-day period with a 15% restocking fee',
      kangen: '3-day period with 15% restocking fee. After that, up to 30 days with a 20% restocking fee'
    },
    {
      feature: 'Needs Chemical Additives',
      life: 'No, the quality and composition of our components allow us to provide the highest pH and antioxidant-rich water without the need for added chemicals.',
      kangen: 'Commonly'
    },
    {
      feature: 'How Often Does it Need to be Cleaned?',
      life: 'Only during filter changes (6 months or longer depending on use)',
      kangen: 'Every 6 weeks'
    }
  ];

  return (
    <section className="shopify-section cc-custom-liquid">
      <div className="section relative section--full-width" data-cc-animate>
        <div className="container">
          <section className="table-container-01">
            <div className="table-container-02">
              <table>
                <thead>
                  <tr className="blue">
                    <th>Feature</th>
                    <th>Life Ionizers</th>
                    <th>Enagic/Kangen</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map((row, index) => (
                    <tr key={index}>
                      <th>{row.feature}</th>
                      <td>{row.life}</td>
                      <td>{row.kangen}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        .table-container-01 {
          width: 100%;
          overflow-x: auto;
          margin: 20px auto;
          background: white;
          padding: 10px;
        }

        table {
          width: 100%;
          border-collapse: collapse;
        }

        th, td {
          border: 1px solid #ddd;
          padding: 10px;
          text-align: center;
          font-size: 16px;
        }

        .blue th {
          background-color: #707070;
          color: white;
        }

        th {
          background-color: none;
          color: black;
        }

        @media (max-width: 768px) {
          th, td {
            font-size: 16px;
            padding: 8px;
          }
        }

        @media (max-width: 480px) {
          th, td {
            font-size: 16px;
            padding: 12px;
            white-space: nowrap;
            text-align: left;
          }
        }
      `}</style>
    </section>
  );
};

export default LifeVsKangenComparison;