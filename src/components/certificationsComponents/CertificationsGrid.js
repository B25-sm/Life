import styles from '@/styles/certificationsStyles/CertificationsGrid.module.css';

const CertificationsGrid = () => {
    const certifications = [
        {
            id: 'websiterep',
            src: '//lifeionizers.com/cdn/shop/files/websiterep.jpg?v=1742003076&width=700',
            srcSet: '//lifeionizers.com/cdn/shop/files/websiterep.jpg?v=1742003076&width=575 460w, //lifeionizers.com/cdn/shop/files/websiterep.jpg?v=1742003076&width=875 700w, //lifeionizers.com/cdn/shop/files/websiterep.jpg?v=1742003076&width=1075 860w',
            alt: 'websiterep',
            delay: '0.07s'
        },
        {
            id: 'ukas',
            src: '//lifeionizers.com/cdn/shop/files/ukas.jpg?v=1742003064&width=700',
            srcSet: '//lifeionizers.com/cdn/shop/files/ukas.jpg?v=1742003064&width=575 460w, //lifeionizers.com/cdn/shop/files/ukas.jpg?v=1742003064&width=875 700w, //lifeionizers.com/cdn/shop/files/ukas.jpg?v=1742003064&width=1075 860w',
            alt: 'ukas',
            delay: '0.14s'
        },
        {
            id: 'pdr',
            src: '//lifeionizers.com/cdn/shop/files/pdr.jpg?v=1742003056&width=700',
            srcSet: '//lifeionizers.com/cdn/shop/files/pdr.jpg?v=1742003056&width=575 460w, //lifeionizers.com/cdn/shop/files/pdr.jpg?v=1742003056&width=875 700w, //lifeionizers.com/cdn/shop/files/pdr.jpg?v=1742003056&width=1075 860w',
            alt: 'pdr',
            delay: '0.21s'
        },
        {
            id: 'greenbusiness',
            src: '//lifeionizers.com/cdn/shop/files/greenbusiness.jpg?v=1742003050&width=700',
            srcSet: '//lifeionizers.com/cdn/shop/files/greenbusiness.jpg?v=1742003050&width=575 460w, //lifeionizers.com/cdn/shop/files/greenbusiness.jpg?v=1742003050&width=875 700w, //lifeionizers.com/cdn/shop/files/greenbusiness.jpg?v=1742003050&width=1075 860w',
            alt: 'greenbusiness',
            delay: '0.28s'
        },
        {
            id: 'kgmp',
            src: '//lifeionizers.com/cdn/shop/files/kgmp.jpg?v=1742003033&width=700',
            srcSet: '//lifeionizers.com/cdn/shop/files/kgmp.jpg?v=1742003033&width=575 460w, //lifeionizers.com/cdn/shop/files/kgmp.jpg?v=1742003033&width=875 700w, //lifeionizers.com/cdn/shop/files/kgmp.jpg?v=1742003033&width=1075 860w',
            alt: 'kgmp',
            delay: '0.35s'
        },
        {
            id: 'pac',
            src: '//lifeionizers.com/cdn/shop/files/pac.jpg?v=1742003045&width=700',
            srcSet: '//lifeionizers.com/cdn/shop/files/pac.jpg?v=1742003045&width=575 460w, //lifeionizers.com/cdn/shop/files/pac.jpg?v=1742003045&width=875 700w, //lifeionizers.com/cdn/shop/files/pac.jpg?v=1742003045&width=1075 860w',
            alt: 'pac',
            delay: '0.42s'
        },
        {
            id: 'iofs',
            src: '//lifeionizers.com/cdn/shop/files/iofs.jpg?v=1742003027&width=700',
            srcSet: '//lifeionizers.com/cdn/shop/files/iofs.jpg?v=1742003027&width=575 460w, //lifeionizers.com/cdn/shop/files/iofs.jpg?v=1742003027&width=875 700w, //lifeionizers.com/cdn/shop/files/iofs.jpg?v=1742003027&width=1075 860w',
            alt: 'iofs',
            delay: '0.49s'
        },
        {
            id: 'ce',
            src: '//lifeionizers.com/cdn/shop/files/ce.jpg?v=1742003018&width=700',
            srcSet: '//lifeionizers.com/cdn/shop/files/ce.jpg?v=1742003018&width=575 460w, //lifeionizers.com/cdn/shop/files/ce.jpg?v=1742003018&width=875 700w, //lifeionizers.com/cdn/shop/files/ce.jpg?v=1742003018&width=1075 860w',
            alt: 'ce',
            delay: '0.56s'
        },
        {
            id: 'kipo',
            src: '//lifeionizers.com/cdn/shop/files/kipo.jpg?v=1742003013&width=700',
            srcSet: '//lifeionizers.com/cdn/shop/files/kipo.jpg?v=1742003013&width=575 460w, //lifeionizers.com/cdn/shop/files/kipo.jpg?v=1742003013&width=875 700w, //lifeionizers.com/cdn/shop/files/kipo.jpg?v=1742003013&width=1075 860w',
            alt: 'kipo',
            delay: '0.63s'
        },
        {
            id: 'fraudamex',
            src: '//lifeionizers.com/cdn/shop/files/fraudamex.jpg?v=1742003002&width=700',
            srcSet: '//lifeionizers.com/cdn/shop/files/fraudamex.jpg?v=1742003002&width=575 460w, //lifeionizers.com/cdn/shop/files/fraudamex.jpg?v=1742003002&width=875 700w, //lifeionizers.com/cdn/shop/files/fraudamex.jpg?v=1742003002&width=1075 860w',
            alt: 'fraudamex',
            delay: '0.7s'
        },
        {
            id: 'kfda',
            src: '//lifeionizers.com/cdn/shop/files/kfda.jpg?v=1742002976&width=700',
            srcSet: '//lifeionizers.com/cdn/shop/files/kfda.jpg?v=1742002976&width=575 460w, //lifeionizers.com/cdn/shop/files/kfda.jpg?v=1742002976&width=875 700w, //lifeionizers.com/cdn/shop/files/kfda.jpg?v=1742002976&width=1075 860w',
            alt: 'kfda',
            delay: '0.77s'
        },
        {
            id: 'iic',
            src: '//lifeionizers.com/cdn/shop/files/iic.jpg?v=1742003008&width=700',
            srcSet: '//lifeionizers.com/cdn/shop/files/iic.jpg?v=1742003008&width=575 460w, //lifeionizers.com/cdn/shop/files/iic.jpg?v=1742003008&width=875 700w, //lifeionizers.com/cdn/shop/files/iic.jpg?v=1742003008&width=1075 860w',
            alt: 'iic',
            delay: '0.84s'
        }
    ];

    return (
        <div id="shopify-section-template--25503188386080__multi_column_aYCJWC" className={`shopify-section cc-multi-column ${styles.certificationsGrid}`}>
            <div className="section" id="template--25503188386080__multi_column_aYCJWC">
                <div className="container">
                    <div className={`section__header items-center flex flex-row flex-wrap gap-x-theme cc-animate-init cc-animate-in ${styles.sectionHeader}`} data-cc-animate>
                        <h2 className="h4 section__heading mb-0 flex-auto text-start">Multi-column</h2>
                    </div>
                </div>
                <div className="container">
                    <ul className={`flex flex-wrap gap-x-theme gap-y-12 md:gap-y-6 ${styles.certificationsList}`} role="list">
                        {certifications.map((cert, index) => (
                            <li 
                                key={cert.id}
                                className={`multi-column grow w-full max-w-none cc-animate-init cc-animate-in ${styles.certificationItem}`}
                                data-cc-animate
                                data-cc-animate-delay={cert.delay}
                                style={{animationDelay: cert.delay}}
                            >
                                <div className={`card relative flex flex-col h-full ${styles.certificationCard}`}>
                                    <div className={`card__media media relative w-full text-center ${styles.certificationMedia}`}>
                                        <img
                                            srcSet={cert.srcSet}
                                            sizes="(min-width: 1388px) calc((1260px - 48px) / 3), (min-width: 1280px) calc((100vw - 176px) / 3), (min-width: 769px) calc((100vw - 112px) / 3), (min-width: 600px) calc(100vw - 64px), calc(100vw - 40px)"
                                            src={cert.src}
                                            className="video-played-hidden"
                                            style={{objectPosition: '50.0% 50.0%'}}
                                            loading="lazy"
                                            width="1075.0"
                                            height="1075"
                                            alt={cert.alt}
                                        />
                                    </div>
                                    <div className={`card__info flex flex-col flex-auto items-start pt-6 text-center items-center ${styles.certificationInfo}`}>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default CertificationsGrid;