'use client';
import React from 'react';
import Layout from '@/components/topComponents/Layout';
import HeroSection from '@/components/homeComponents/HeroSection';
import AmericasFiltrationCompany from '@/components/homeComponents/AmericasFiltrationCompany';
import BenefitsEveryGlass from '@/components/homeComponents/BenefitsEveryGlass';
import DiscoverLiveHydrogen from '@/components/homeComponents/DiscoverLiveHydrogen';
import ClientTestimonial from '@/components/homeComponents/ClientTestimonial';
import TrustPilotReviews from '@/components/homeComponents/TrustPilotReviews';
import HealthyWaterSolutions from '@/components/homeComponents/HealthyWaterSolutions';
import TestimonialCarousel from '@/components/homeComponents/TestimonialCarousel';
import SeparationOfIons from '@/components/homeComponents/SeparationOfIons';
import PeerReviewedArticles from '@/components/homeComponents/PeerReviewedArticles';
import FreshWater from '@/components/homeComponents/FreshWater';
import LottieAnimation from '@/components/homeComponents/LottieAnimation';
import TrueCost from '@/components/homeComponents/TrueCost';
import BestSellers from '@/components/homeComponents/BestSellers';
import CustomWaterSystem from '@/components/homeComponents/CustomWaterSystem';
import FAQ from '@/components/homeComponents/FAQ';
import CalendlyWidget from '@/components/homeComponents/CalendlyWidget';
import TopCertifications from '@/components/homeComponents/TopCertifications';

export default function Home() {
  return (
    <Layout
      title="Ionizer Comparison Video – Life Ionizers™"
      description="Watch our in‑depth ionizer comparison video—see performance, features, and benefits side‑by‑side to choose your ideal Life Ionizer model."
    >
      <HeroSection />
      <AmericasFiltrationCompany />
      <BenefitsEveryGlass />
      <DiscoverLiveHydrogen />
      <ClientTestimonial />
      <TrustPilotReviews />
      <HealthyWaterSolutions />
      <TestimonialCarousel />
      <SeparationOfIons />
      <PeerReviewedArticles />
      <FreshWater />
      <LottieAnimation />
      {/*<TrueCost />*/}
      <BestSellers />
      <CustomWaterSystem />
      <FAQ />
      <CalendlyWidget />
      <TopCertifications />
    </Layout>
  );
}