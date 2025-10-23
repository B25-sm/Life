import styles from '@/styles/glossaryStyles/GlossaryHero.module.css';

const GlossaryHero = () => {
    return (
        <div id="shopify-section-template--25503188779296__rich_text_3fUHCP" className="shopify-section cc-rich-text">
            <link href="//lifeionizers.com/cdn/shop/t/6/assets/text-overlay.css?v=67113652353100091651758104083" rel="stylesheet" type="text/css" media="all" />
            <div className={`section color-scheme--transparent cc-animate-init cc-animate-in ${styles.heroSection}`} id="template--25503188779296__rich_text_3fUHCP" data-cc-animate>
                <div className="container flex justify-start text-start md-down:text-center">
                    <div className={`max-w-text-large ${styles.maxWidthLarge}`}>
                        <h1 className={`section__block section__block--heading md-down:px-gutter h3 ${styles.heroTitle}`}>
                            <span className="contained-heading inline-block">Life Ionizers Glossary of Terms: Everything You Need to Know</span>
                        </h1>
                        <div className={`section__block md-down:px-gutter rte mr-auto ${styles.heroContent}`}>
                            <p>Sometimes we forget not everyone has been around water ionizers for&nbsp;
                                <a href="https://ukbeta.lifeionizers.co.uk/our-company/">
                                    <span style={{textDecoration: 'underline'}}>more than 22 years</span>
                                </a>! During your research online and over the phone, you will likely hear a lot of technical terms and other industry-specific terms that may need a little deciphering. Well, that's exactly what our glossary is here for!
                            </p>
                            <p><strong>Click to expand information on any of the terms below.</strong></p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GlossaryHero;