import MediaSections from "@/components/aboutComponents/MediaSections";
import MissionHeader from "@/components/aboutComponents/MissionHeader";
import MissionImage from "@/components/aboutComponents/MissionImage";
import ScienceSection from "@/components/aboutComponents/ScienceSection";
import StatsSection from "@/components/aboutComponents/StatsSection";
import TodaySection from "@/components/aboutComponents/TodaySection";
import VitalityVoyage from "@/components/aboutComponents/VitalityVoyage";

export default function AboutPage() {
  return (
    <main>
      <MissionHeader />
      <MissionImage />
      <ScienceSection />
      <VitalityVoyage />
      <MediaSections />
      <TodaySection />
      <StatsSection />
    </main>
  );
}