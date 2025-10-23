import ComparisonConclusion from "@/components/LifeIonizers_vsKangenComponents/ComparisonConclusion";
import ComparisonGuideForm from "@/components/LifeIonizers_vsKangenComponents/ComparisonGuideForm";
import ComparisonHeader from "@/components/LifeIonizers_vsKangenComponents/ComparisonHeader";
import LifeVsKangenComparison from "@/components/LifeIonizers_vsKangenComponents/LifeVsKangenComparison";
import VideoComparisonSection from "@/components/LifeIonizers_vsKangenComponents/VideoComparisonSection";

const LifeIonizers_vsKangen = () => {

    return(
        <>
            <VideoComparisonSection />
            <ComparisonGuideForm />
            <LifeVsKangenComparison />
            <ComparisonConclusion />
        </>
    )

}

export default LifeIonizers_vsKangen;