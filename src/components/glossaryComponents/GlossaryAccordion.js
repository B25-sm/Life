import { useEffect } from 'react';
import styles from '@/styles/glossaryStyles/GlossaryAccordion.module.css';

const GlossaryAccordion = () => {
    useEffect(() => {
        // Accordion functionality
        const accordionHeadings = document.querySelectorAll('.custom_accordion .acc_heading');
        
        accordionHeadings.forEach(heading => {
            heading.addEventListener('click', function() {
                const content = this.nextElementSibling;

                // If open → close
                if (content.style.height && content.style.height !== "0px") {
                    content.style.height = content.scrollHeight + "px";
                    // set to current height first
                    requestAnimationFrame(() => {
                        content.style.height = "0";
                    });

                    // remove active after 0.4s
                    setTimeout(() => {
                        this.classList.remove('active');
                    }, 400);

                } else {
                    // Open current
                    this.classList.add('active');
                    content.style.height = content.scrollHeight + "px";
                    content.addEventListener('transitionend', function handler() {
                        content.style.height = "auto";
                        // reset to auto so it grows naturally
                        content.removeEventListener('transitionend', handler);
                    });
                }

                // Close siblings
                const parent = this.closest('.ac_repeat');
                if (parent) {
                    const siblings = parent.parentElement.querySelectorAll('.ac_repeat .acc_heading');
                    siblings.forEach(sib => {
                        if (sib !== this) {
                            const sibContent = sib.nextElementSibling;
                            if (sibContent && sibContent.style.height !== "0px") {
                                sibContent.style.height = sibContent.scrollHeight + "px";
                                requestAnimationFrame(() => {
                                    sibContent.style.height = "0";
                                });

                                // remove active after 0.4s
                                setTimeout(() => {
                                    sib.classList.remove('active');
                                }, 400);
                            }
                        }
                    });
                }
            });
        });
    }, []);

    return (
        <section id="shopify-section-template--25503188779296__faqs" className={`shopify-section custom-faq ${styles.glossarySection}`}>
            <div className="container">
                <div className={`cmn_title text-center ${styles.glossaryTitle}`}>
                    <h2>Frequently Asked Questions</h2>
                </div>
                <div className="custom_accordion"></div>
            </div>
        </section>
    );
};

export default GlossaryAccordion;