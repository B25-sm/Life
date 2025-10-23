import HealthCareProfessionalsHeader from "@/components/HealthCareProfessionalsReviewComponents/HealthCareProfessionalsHeader";
import HealthCareProfessionalsTestimonials from "@/components/HealthCareProfessionalsReviewComponents/HealthCareProfessionalsTestimonials";
import HealthCareProfessionalsVideos from "@/components/HealthCareProfessionalsReviewComponents/HealthCareProfessionalsVideos";

const HealthCareProfessionalsPage = () => {
    return (
      <main id="main-content">
        <HealthCareProfessionalsHeader />
        <HealthCareProfessionalsVideos />
        <HealthCareProfessionalsTestimonials />
      </main>
    );
  };
  
  export default HealthCareProfessionalsPage;