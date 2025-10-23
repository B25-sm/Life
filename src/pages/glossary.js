import Head from 'next/head';
import GlossaryHero from '@/components/glossaryComponents/GlossaryHero';
import GlossaryAccordion from '@/components/glossaryComponents/GlossaryAccordion';

export default function Glossary() {
    return (
        <>
            <Head>
                <title>Glossary – Life Ionizers™</title>
                <meta name="description" content="Life Ionizers Glossary of Terms: Everything You Need to Know about water ionizers and alkaline water technology." />
                <meta name="viewport" content="width=device-width,initial-scale=1" />
                <link rel="canonical" href="https://lifeionizers.com/pages/glossary" />
                <link rel="icon" href="//lifeionizers.com/cdn/shop/files/small_life_logo.png?crop=center&height=48&v=1743400507&width=48" type="image/png" />
                <link rel="apple-touch-icon" href="//lifeionizers.com/cdn/shop/files/small_life_logo.png?crop=center&height=180&v=1743400507&width=180" />
                
                {/* Open Graph Meta Tags */}
                <meta property="og:site_name" content="Life Ionizers™" />
                <meta property="og:url" content="https://lifeionizers.com/pages/glossary" />
                <meta property="og:title" content="Glossary" />
                <meta property="og:type" content="website" />
                <meta property="og:description" content="Life Ionizers Glossary of Terms: Everything You Need to Know about water ionizers and alkaline water technology." />
                <meta property="og:image" content="http://lifeionizers.com/cdn/shop/files/indir.jpg?crop=center&height=1200&v=1742621663&width=1200" />
                <meta property="og:image:secure_url" content="https://lifeionizers.com/cdn/shop/files/indir.jpg?crop=center&height=1200&v=1742621663&width=1200" />
                <meta property="og:image:width" content="1024" />
                <meta property="og:image:height" content="597" />                
            </Head>

            <main id="main-content">
                <GlossaryHero />
                <GlossaryAccordion />
            </main>
        </>
    );
}