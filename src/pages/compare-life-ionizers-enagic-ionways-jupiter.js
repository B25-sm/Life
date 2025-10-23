
import CustomLiquidForm from "@/components/comparisonComponents/CustomLiquidForm";
import WaterIonizerComparison from "@/components/comparisonComponents/WaterIonizerComparison";

const CompareLifeIonizersEnagicIonwaysJupiter = () => {
    return(
        <div>
            <div className="shopify-section cc-rich-text">
                <div className="section color-scheme--transparent" data-cc-animate>
                    <div className="container flex justify-start text-start md-down:text-center">
                    <div className="max-w-text-large">
                        <h1 className="section__block section__block--heading md-down:px-gutter h5">
                            <span className="contained-heading inline-block">
                                Compare Life Ionizers, Enagic® & Ionways/Jupiter
                            </span>
                        </h1>
                    </div>
                    </div>
                </div>
            </div>
            <CustomLiquidForm />
            <WaterIonizerComparison />
        </div>
    )
}

export default CompareLifeIonizersEnagicIonwaysJupiter;