import React from 'react';
import ProductComparisonGrid from '@/components/comparisonComponents/ProductComparisonGrid';
import RichText from '@/components/comparisonComponents/RichText';
import CustomLiquidForm from '@/components/comparisonComponents/CustomLiquidForm';
import MultiColumn from '@/components/comparisonComponents/MultiColumn';
import MXLIonizerComparison from '@/components/Comparison1';
import ComparisonExplanation from '@/components/comparisonComponents/ComparisonExplanation';
import FeaturesShowcase from '@/components/comparisonComponents/FeaturesShowcase';

const MainContent = () => {
  return (
    <main id="main-content">
        <MXLIonizerComparison />
        <CustomLiquidForm />
        <ComparisonExplanation />
        <FeaturesShowcase />
        <MultiColumn />
    </main>
  );
};

export default MainContent;