import ProductBreadcrumbs from "@/components/ProductComponents/ProductBreadcrumbs";
import ProductInfo from "@/components/ProductComponents/ProductInfo";
import ProductMediaGallery from "@/components/ProductComponents/ProductMediaGallery";
import StickyATC from "@/components/ProductComponents/StickyATC";

const LifeWaterIonizerMxl5 = () => {
  return (
    <div>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
        }}
      >
        <div style={{ maxWidth: "50%", padding: "0 50px 0 100px" }}>
          <ProductBreadcrumbs />
          <ProductMediaGallery />
        </div>
        <div style={{ maxWidth: "50%" }}>
          <ProductInfo />
        </div>
      </div>
      <div>
        <StickyATC />
      </div>
    </div>
  );
};

export default LifeWaterIonizerMxl5;
