'use client';

import React from 'react';

const WaterIonizerComparison = () => {
  const comparisonData = [
    {
      feature: 'Model Image',
      jupiter: {
        image: 'https://cdn.shopify.com/s/files/1/0792/4026/6016/files/jupiter.jpg?v=1742061062',
        alt: 'Jupiter Vesta GL'
      },
      enagic: {
        image: 'https://cdn.shopify.com/s/files/1/0792/4026/6016/files/Enagic-Leveluk-SD501.jpg?v=1742060951',
        alt: 'Enagic© LeveLuk SD 501'
      },
      life: {
        image: 'https://cdn.shopify.com/s/files/1/0792/4026/6016/files/mxl_9-c.jpg?v=1742061005',
        alt: 'Life MXL-9 Water Ionizer'
      },
      ionways: {
        image: 'https://cdn.shopify.com/s/files/1/0792/4026/6016/files/Ionways-Athena.jpg?v=1742060971',
        alt: 'Ionways Athena™'
      }
    },
    {
      feature: 'Plate Quantity',
      jupiter: '9 Plates',
      enagic: '7 Plates',
      life: '9 XL Matrix GRID Plates',
      ionways: '5 Plates'
    },
    {
      feature: 'Power',
      jupiter: '200 Watts',
      enagic: '235 Watts',
      life: 'XL Power SMPS Up to 504 Watts',
      ionways: '85 Watts'
    },
    {
      feature: 'Country of Design/Origin',
      jupiter: 'Korea',
      enagic: 'Japan',
      life: 'USA/Korea',
      ionways: 'South Korea'
    },
    {
      feature: 'Lead Free Certification',
      jupiter: 'Yes - WQA Certified',
      enagic: 'Yes - WQA Certified',
      life: 'Yes - WQA Certified',
      ionways: 'No (Illegal in Some States)'
    },
    {
      feature: 'Power Type',
      jupiter: 'SMPS',
      enagic: 'Transformer',
      life: 'Max Yield SMPS',
      ionways: 'Transformer'
    },
    {
      feature: 'Filters',
      jupiter: '2 Internal Filters',
      enagic: 'Single Internal Filter',
      life: '2 Internal Filters  Customized Pre-Filtration',
      ionways: '2 Internal Filters'
    },
    {
      feature: 'Plate Material',
      jupiter: 'Platinum & Titanium',
      enagic: 'Platinum & Titanium',
      life: 'Double Dipped Platinum & Titanium',
      ionways: 'Platinum & Titanium'
    },
    {
      feature: 'Plate Design',
      jupiter: 'Solid Plates',
      enagic: 'Solid Plate',
      life: 'Solid Plates or XL Matrix GRID',
      ionways: 'Solid or GRID Plates'
    },
    {
      feature: 'Warranty',
      jupiter: '7 Year Warranty',
      enagic: '5 Year Warranty',
      life: 'Guaranteed Lifetime Warranty',
      ionways: 'Limited Warranty on Some Parts  Labor Fees'
    },
    {
      feature: 'Trial Period',
      jupiter: '60 Days  20% Restocking Fees & Shipping Costs',
      enagic: '3 Days  15% Restocking Fee | Up to 30 Days  20% Restocking Fee',
      life: '75 Days  15% Restocking',
      ionways: '60 Days  20% Restocking'
    },
    {
      feature: 'pH Levels',
      jupiter: 'Good Alkaline & Acidic Levels',
      enagic: 'Good Alkaline & Acidic Levels',
      life: 'Highest Alkaline & Acidic Levels',
      ionways: 'Good Alkaline & Acidic Levels'
    },
    {
      feature: 'Hard Water Adjustments',
      jupiter: 'Periodic Cleaning Required',
      enagic: 'Factory Settings Only',
      life: '5 Amperage Settings  8 Source Water Adjustments',
      ionways: 'Factory Settings Only'
    },
    {
      feature: 'ORP Ratings',
      jupiter: 'Mid-Range ORP Levels',
      enagic: 'Good ORP Ratings',
      life: 'Highest ORP Ratings at up to -812',
      ionways: 'Mid-Range ORP Levels'
    },
    {
      feature: 'Installation',
      jupiter: 'Counter Top Only',
      enagic: 'Available Diverter',
      life: 'Counter Top or Under Counter',
      ionways: 'Available Diverter or Conversion Kit'
    },
    {
      feature: 'UV Light System',
      jupiter: 'Not Available',
      enagic: 'Not Available',
      life: 'Ultraviolet XL Technology - Industrial Sized',
      ionways: 'Not Available'
    },
    {
      feature: 'Started in US',
      jupiter: '2009',
      enagic: '2003',
      life: '1996',
      ionways: '2007'
    },
    {
      feature: 'Year Model Updated',
      jupiter: '2007',
      enagic: '2004',
      life: '2023',
      ionways: '2007'
    },
    {
      feature: 'Price',
      jupiter: '$2,995.00',
      enagic: '$4,380.00',
      life: '$2,497.00',
      ionways: '$1,995.00'
    },
    {
      feature: 'Listed in Physicians\' Desk Reference',
      jupiter: 'No',
      enagic: 'No',
      life: 'Yes',
      ionways: 'No'
    },
    {
      feature: 'Vitamin C Ceramic Filter Technology',
      jupiter: 'No',
      enagic: 'No',
      life: 'Yes',
      ionways: 'No'
    },
    {
      feature: 'Frequency Technology',
      jupiter: 'No',
      enagic: 'No',
      life: 'Yes',
      ionways: 'No'
    },
    {
      feature: 'Value',
      jupiter: 'Ok Value',
      enagic: 'Sold Through MLM - Overpriced',
      life: 'Best Value',
      ionways: 'Ok Value'
    }
  ];

  const renderCellContent = (row, column) => {
    if (row.feature === 'Model Image') {
      const imageData = row[column];
      return (
        <img 
          src={imageData.image} 
          alt={imageData.alt}
          style={{ margin: 'auto' }}
        />
      );
    }
    return row[column];
  };

  return (
    <section className="shopify-section cc-custom-liquid">
      <div className="section relative section--full-width" data-cc-animate>
        <div className="container">
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>Jupiter Vesta GL</th>
                  <th>Enagic© LeveLuk SD 501</th>
                  <th>Life MXL-9 Water Ionizer</th>
                  <th>Ionways Athena™</th>
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((row, index) => (
                  <tr key={index}>
                    <td>{row.feature}</td>
                    <td>{renderCellContent(row, 'jupiter')}</td>
                    <td>{renderCellContent(row, 'enagic')}</td>
                    <td>{renderCellContent(row, 'life')}</td>
                    <td>{renderCellContent(row, 'ionways')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        .table-container {
          width: 100%;
          overflow-x: auto;
          margin: auto;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          border-radius: 10px;
        }

        table {
          width: 100%;
          border-collapse: collapse;
          background: #f2f2f2;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          overflow: show;
        }

        th, td {
          border: 1px solid #ddd;
          padding: 12px;
          text-align: center;
        }

        th {
          background: #707070;
          color: white;
          text-transform: uppercase;
          text-align: center;
        }

        td img {
          margin: auto;
        }

        tr:nth-child(odd) {
          background: #fff;
        }

        @media (max-width: 768px) {
          .table-container {
            overflow-x: auto;
          }

          table, th, td {
            font-size: 14px;
            white-space: nowrap;
            text-align: left;
          }

          th, td {
            padding: 12px;
          }

          td img {
            width: 150px;
          }
        }
      `}</style>
    </section>
  );
};

export default WaterIonizerComparison;

