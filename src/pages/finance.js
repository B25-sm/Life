import BenefitsList from "@/components/financeComponents/BenefitsList";
import BenefitsSection from "@/components/financeComponents/BenefitsSection";
import FAQSection from "@/components/financeComponents/FAQSection";
import FinanceDisclaimer from "@/components/financeComponents/FinanceDisclaimer";
import FinanceFeatures from "@/components/financeComponents/FinanceFeatures";
import FinanceHero from "@/components/financeComponents/FinanceHero";
import FinanceImage from "@/components/financeComponents/FinanceImage";
import FinanceInfo from "@/components/financeComponents/FinanceInfo";
import FinanceOptions from "@/components/financeComponents/FinanceOptions";
import PaymentMethods from "@/components/financeComponents/PaymentMethods";
import ProductShowcase from "@/components/financeComponents/ProductShowcase";

export default function FinancePage() {
    return (
      <main>
        <FinanceHero />
        <FinanceFeatures />
        <ProductShowcase />
        <FinanceInfo />
        <FinanceImage />
        <FinanceOptions />
        <BenefitsSection />
        <BenefitsList />
        <FAQSection />
        <PaymentMethods />
        <FinanceDisclaimer />
      </main>
    );
  }