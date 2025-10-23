'use client';
import ProductMediaGallery from './ProductMediaGallery';
import ProductInfo from './ProductInfo';
import StickyATC from './StickyATC';
import ProductBreadcrumbs from './ProductBreadcrumbs';

const ProductPage = () => {

  return (
    <div>
        <div
          style={{
            display:'flex',
            flexWrap:'wrap'
          }}
        >
          <div style={{maxWidth:'50%',padding:'0 50px 0 100px'}}>
            <ProductBreadcrumbs />
            <ProductMediaGallery />
          </div>
          <div style={{maxWidth:'50%'}}>
            <ProductInfo />
          </div>
        </div>
      <div style={{width:'100%',display:'flex',justifyContent:'flex-end'}}>
        <StickyATC />
      </div>
    </div>
  );
};

export default ProductPage;
