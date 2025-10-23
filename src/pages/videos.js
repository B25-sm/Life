import ComparisonVideos from "@/components/VideosComponents/ComparisonVideos";
import DetailedProductVideos from "@/components/VideosComponents/DetailedProductVideos";
import MXLVideos from "@/components/VideosComponents/MXLVideos";
import OverviewVideos from "@/components/VideosComponents/OverviewVideos";
import ProductOverviewVideos from "@/components/VideosComponents/ProductOverviewVideos";
import ProfessionalTestimonials from "@/components/VideosComponents/ProfessionalTestimonials";
import StudyOverviewVideos from "@/components/VideosComponents/StudyOverviewVideos";
import VideoTestimonials from "@/components/VideosComponents/VideoTestimonials";
import VideosHeader from "@/components/VideosComponents/VideosHeader";

const VideosPage = () => {
    return (
      <main id="main-content">
        <VideosHeader />
        <MXLVideos />
        <OverviewVideos />
        <ComparisonVideos />
        <ProductOverviewVideos />
        <DetailedProductVideos />
        <VideoTestimonials />
        <ProfessionalTestimonials />
        <StudyOverviewVideos />
      </main>
    );
  };
  
  export default VideosPage;