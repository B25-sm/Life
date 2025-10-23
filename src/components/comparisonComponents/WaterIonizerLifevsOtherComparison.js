'use client';

import React from 'react';

const WaterIonizerLifevsOtherComparison = () => {
  const comparisonData = [
    {
      feature: 'Image',
      enagic: {
        image: 'https://cdn.shopify.com/s/files/1/0792/4026/6016/files/Enagic-Leveluk-SD501.jpg?v=1742060951',
        alt: 'Enagic SD 501'
      },
      lifeMxl7: {
        image: 'https://cdn.shopify.com/s/files/1/0792/4026/6016/files/mxl_7-c.jpg?v=1742061005',
        alt: 'Life MXL-7'
      },
      jupiterAthena: {
        image: 'https://cdn.shopify.com/s/files/1/0792/4026/6016/files/Ionways-Athena.jpg?v=1742060971',
        alt: 'Jupiter Athena'
      },
      lifeMxl11: {
        image: 'https://cdn.shopify.com/s/files/1/0792/4026/6016/files/mxl_11-c.jpg?v=1742061005',
        alt: 'Life MXL-11'
      },
      alkaViva: {
        image: 'https://cdn.shopify.com/s/files/1/0792/4026/6016/files/jupiter.jpg?v=1742061062',
        alt: 'AlkaViva Vesta GL'
      },
      lifeMxl15: {
        image: 'https://cdn.shopify.com/s/files/1/0792/4026/6016/files/mxl_15-c.jpg?v=1742061005',
        alt: 'Life MXL-15'
      }
    },
    {
      feature: 'Rating',
      enagic: '7.6',
      lifeMxl7: '8.4',
      jupiterAthena: '5.2',
      lifeMxl11: '9.1',
      alkaViva: '6.6',
      lifeMxl15: '10.0'
    },
    {
      feature: 'Price',
      enagic: '$4,380.00',
      lifeMxl7: '$1,997.00',
      jupiterAthena: '$1,995.00',
      lifeMxl11: '$2,997.00',
      alkaViva: '$2,995.00',
      lifeMxl15: '$3,997.00'
    },
    {
      feature: 'Distributor in US',
      enagic: '2004',
      lifeMxl7: '1996',
      jupiterAthena: '2007',
      lifeMxl11: '1996',
      alkaViva: '2007',
      lifeMxl15: '1996'
    },
    {
      feature: 'Country of Origin',
      enagic: 'Japan',
      lifeMxl7: 'USA / Korea',
      jupiterAthena: 'Korea',
      lifeMxl11: 'USA / Korea',
      alkaViva: '2007',
      lifeMxl15: 'USA / Korea'
    },
    {
      feature: 'Number of Plates',
      enagic: '7',
      lifeMxl7: '7',
      jupiterAthena: '5',
      lifeMxl11: '11',
      alkaViva: '9',
      lifeMxl15: '15'
    },
    {
      feature: 'Plate Surface Area',
      enagic: 'Large',
      lifeMxl7: 'Medium',
      jupiterAthena: 'Medium',
      lifeMxl11: 'Large',
      alkaViva: 'Medium',
      lifeMxl15: 'Oversized'
    },
    {
      feature: 'Plate Material',
      enagic: 'Titanium / Platinum',
      lifeMxl7: 'Double Dipped Platinum / Titanium Plates',
      jupiterAthena: 'Titanium / Platinum',
      lifeMxl11: 'Double Dipped Platinum / Titanium Plates',
      alkaViva: 'Titanium / Platinum',
      lifeMxl15: 'Double Dipped Platinum / Titanium Plates'
    },
    {
      feature: 'Flat or XL Matrix GRID Plates',
      enagic: 'Flat Only',
      lifeMxl7: 'Flat or XL Matrix Grid™',
      jupiterAthena: 'Flat Only',
      lifeMxl11: 'Flat or XL Matrix Grid™',
      alkaViva: 'Flat Only',
      lifeMxl15: 'Flat or XL Matrix Grid™'
    },
    {
      feature: 'Filtration',
      enagic: '1',
      lifeMxl7: '2 Internal  Customized Pre-Filtration',
      jupiterAthena: '2',
      lifeMxl11: '2 Internal  Customized Pre-Filtration',
      alkaViva: '2',
      lifeMxl15: '2 Internal  Customized Pre-Filtration'
    },
    {
      feature: 'Customized External Filter System',
      enagic: 'Not Available',
      lifeMxl7: 'Included Free',
      jupiterAthena: 'Not Available',
      lifeMxl11: 'Included Free',
      alkaViva: 'Not Available',
      lifeMxl15: 'Included Free'
    },
    {
      feature: 'Chloramine Reduction System',
      enagic: 'Not Available',
      lifeMxl7: 'Available',
      jupiterAthena: 'Not Available',
      lifeMxl11: 'Available',
      alkaViva: 'Not Available',
      lifeMxl15: 'Available'
    },
    {
      feature: 'Power (In Watts)',
      enagic: '230 Watts',
      lifeMxl7: '450 Watts',
      jupiterAthena: '110 Watts',
      lifeMxl11: '800 Watts',
      alkaViva: '200 Watts',
      lifeMxl15: '800 Watts'
    },
    {
      feature: 'Warranty',
      enagic: '5 Years',
      lifeMxl7: 'Lifetime on Parts  10 Years on Labor',
      jupiterAthena: 'Lifetime on Parts  5 Years on Labor',
      lifeMxl11: 'Lifetime on Parts & Labor',
      alkaViva: '7 Years',
      lifeMxl15: 'Lifetime on Parts & Labor'
    },
    {
      feature: 'pH Levels',
      enagic: '4.5 - 10.3',
      lifeMxl7: '2.5 - 11.0',
      jupiterAthena: '5.5 - 10.5',
      lifeMxl11: '1.7 - 12.0',
      alkaViva: '5.5 - 10.5',
      lifeMxl15: '1.7 - 12.2'
    },
    {
      feature: 'Flow Rate',
      enagic: '3 L/min',
      lifeMxl7: '5 L/min',
      jupiterAthena: '2 L/min',
      lifeMxl11: '5 L/min',
      alkaViva: '3-4 L/min',
      lifeMxl15: '6.5 L/min'
    },
    {
      feature: 'Year Model Updated',
      enagic: 'Recently Updated \'Silver Color\' Model',
      lifeMxl7: '2023',
      jupiterAthena: '2007',
      lifeMxl11: '2023',
      alkaViva: '2011',
      lifeMxl15: '2023'
    }
  ];

  const renderCellContent = (row, column) => {
    if (row.feature === 'Image') {
      const imageData = row[column];
      return (
        <img 
          src={imageData.image} 
          alt={imageData.alt}
          style={{ height: 'auto', borderRadius: '5px' }}
        />
      );
    }
    return row[column];
  };

  return (
    <section className="shopify-section cc-custom-liquid">
      <div className="section relative section--full-width" data-cc-animate>
        <div className="container">
          <section className="table-container-05">
            <div className="table-container-06">
              <table>
                <thead>
                  <tr className="blue">
                    <th>Feature</th>
                    <th>Enagic SD 501</th>
                    <th>Life MXL-7</th>
                    <th>Jupiter Athena</th>
                    <th>Life MXL-11</th>
                    <th>AlkaViva Vesta GL</th>
                    <th>Life MXL-15</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map((row, index) => (
                    <tr key={index}>
                      <th className="no-color">{row.feature}</th>
                      <td>{renderCellContent(row, 'enagic')}</td>
                      <td>{renderCellContent(row, 'lifeMxl7')}</td>
                      <td>{renderCellContent(row, 'jupiterAthena')}</td>
                      <td>{renderCellContent(row, 'lifeMxl11')}</td>
                      <td>{renderCellContent(row, 'alkaViva')}</td>
                      <td>{renderCellContent(row, 'lifeMxl15')}</td>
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
        .table-container-06 {
          width: 100%;
          overflow-x: auto;
          margin: 20px auto;
          background: white;
          padding: 10px;
        }

        .table-container-06 table {
          width: 100%;
          border-collapse: collapse;
        }

        th, td {
          border: 1px solid #ddd;
          padding: 10px;
          text-align: center;
          font-size: 14px;
        }

        .blue th {
          background-color: #707070;
          color: white;
        }

        th {
          background-color: white;
          color: black;
        }

        th img {
          height: auto;
          border-radius: 5px;
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          th, td {
            font-size: 14px;
            padding: 8px;
          }
        }

        @media (max-width: 480px) {
          th, td {
            font-size: 14px;
            text-align: left;
            padding: 10px;
          }

          th img {
            width: 150px;
          }

          .table-container-06 table {
            white-space: nowrap;
          }
        }
      `}</style>
    </section>
  );
};

export default WaterIonizerLifevsOtherComparison;