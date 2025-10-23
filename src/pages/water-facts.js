import React from 'react';
import Layout from '../components/topComponents/Layout';
import LearnMoreSection from '../components/waterFactsComponents/LearnMoreSection';

export default function WaterFacts() {
  return (
    <Layout 
      title="Learn More About Alkaline Water, Water Ionizers, and more... – Life Ionizers™"
      description="Learn more about alkaline water, water ionizers, pH, ORP, hydration, and more with our comprehensive guides and articles."
    >
      <LearnMoreSection />
    </Layout>
  );
}