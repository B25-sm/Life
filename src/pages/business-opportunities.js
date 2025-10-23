import BusinessOpportunitiesContent from "@/components/businessOpportunitiesComponents/businessOpportunitiesContent";
import BusinessOpportunitiesHeader from "@/components/businessOpportunitiesComponents/businessOpportunitiesHeader";
import BusinessOpportunitiesImages from "@/components/businessOpportunitiesComponents/businessOpportunitiesImage";

export default function BusinessOpportunities() {
    return (
      <main style={{display:'flex',flexDirection:'column',alignItems:'center',padding:'0px 40px',width:'100%'}}>
        <BusinessOpportunitiesHeader />
        <BusinessOpportunitiesImages />
        <BusinessOpportunitiesContent />
      </main>
    );
  }