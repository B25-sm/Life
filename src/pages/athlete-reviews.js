import ProfessionalAthletesHeader from "@/components/AthletesReviewComponents/ProfessionalAthletesHeader";
import ProfessionalAthletesTestimonials from "@/components/AthletesReviewComponents/ProfessionalAthletesTestimonials";
import ProfessionalAthletesVideos from "@/components/AthletesReviewComponents/ProfessionalAthletesVideos";

const ProfessionalAthletesPage = () => {
    return (
      <main id="main-content">
        <ProfessionalAthletesHeader />
        <ProfessionalAthletesVideos />
        <ProfessionalAthletesTestimonials />
      </main>
    );
  };
  
  export default ProfessionalAthletesPage;