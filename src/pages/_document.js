/*import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head />
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}*/

import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en">
      <Head>
         {/* Twitter Meta Tags */}
         <meta name="twitter:site" content="@life_ionizers?lang=en" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Faq" />
        <meta name="twitter:description" content="Find answers to common questions about Life Ionizers—installation, maintenance, health benefits, and warranty info all in one place." />
        
        {/* External Stylesheets */}
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" />
        <link rel="preload" href="//lifeionizers.com/cdn/shop/t/6/assets/main.css?v=157161094032068364291758104083" as="style" />
        <link rel="stylesheet" href="//lifeionizers.com/cdn/shop/t/6/assets/main.css?v=157161094032068364291758104083" />
        <link rel="preload" href="//lifeionizers.com/cdn/fonts/dm_sans/dmsans_n4.ec80bd4dd7e1a334c969c265873491ae56018d72.woff2?h1=bGlmZWlvbml6ZXJzLmFjY291bnQubXlzaG9waWZ5LmNvbQ&h2=bGlmZWlvbml6ZXJzLmNvbQ&h3=YWNjb3VudC5saWZlaW9uaXplcnMuY29t&h4=bGlmZWlvbml6ZXJzLmNh&hmac=1ee64a0ef5efe6d6a5ff9f4af2aa80f305471081aac47563690ce6adb8e7a047" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="//lifeionizers.com/cdn/fonts/oswald/oswald_n7.b3ba3d6f1b341d51018e3cfba146932b55221727.woff2?h1=bGlmZWlvbml6ZXJzLmFjY291bnQubXlzaG9waWZ5LmNvbQ&h2=bGlmZWlvbml6ZXJzLmNvbQ&h3=YWNjb3VudC5saWZlaW9uaXplcnMuY29t&h4=bGlmZWlvbml6ZXJzLmNh&hmac=8ee1c584692ca38bd4f87e7e484b10c7207e1dc7b63ecbf80d726309180fa52d" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=DMSans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Oswald:wght@200..700&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
