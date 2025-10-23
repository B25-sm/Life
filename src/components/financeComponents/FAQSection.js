'use client';

import React, { useState, useEffect } from 'react';
import styles from '@/styles/financeStyling/FAQSection.module.css';

const FAQSection = () => {
  const [activeAccordion, setActiveAccordion] = useState(null);

  const faqItems = [
    /*{
      id: 1,
      question: "What financing options are available?",
      answer: "We offer several financing options including 0% APR \"Same As Cash\" financing for Tier 1 credit buyers, low APR financing for good-to-fair credit buyers, and extended payment plans for all approved applicants. All financing is subject to credit approval."
    },
    {
      id: 2,
      question: "How do I apply for financing?",
      answer: "Applying for financing is easy! Simply select the \"Bread Pay™\" option at checkout and complete the quick application. You'll get a decision in seconds with no obligation and no credit impact to check your rate."
    },
    {
      id: 3,
      question: "What credit score do I need?",
      answer: "Credit requirements vary by financing option. Tier 1 credit buyers (typically 720 credit score) qualify for 0% APR financing. Good-to-fair credit buyers can still qualify for low APR financing. We work with all credit levels to find the best option for you."
    },
    {
      id: 4,
      question: "Are there any prepayment penalties?",
      answer: "No! There are absolutely no prepayment penalties. You can pay off your purchase early at any time without any additional fees or charges."
    },
    {
      id: 5,
      question: "What payment methods do you accept?",
      answer: "We accept all major credit and debit cards, PayPal, bank transfers, and Bread Pay™ financing. Choose the payment method that works best for you."
    },
    {
      id: 6,
      question: "How long does the financing process take?",
      answer: "The financing application process takes just a few minutes and you'll receive an instant decision. Once approved, your order will be processed immediately and shipped according to our standard delivery times."
    }*/
  ];

  const toggleAccordion = (id) => {
    setActiveAccordion(activeAccordion === id ? null : id);
  };

  useEffect(() => {
    // Add smooth height transitions
    const accordionContents = document.querySelectorAll(`.${styles.accContents}`);
    
    accordionContents.forEach((content) => {
      if (content.style.height && content.style.height !== "0px") {
        content.style.height = content.scrollHeight + "px";
        requestAnimationFrame(() => {
          content.style.height = "0";
        });
      } else if (activeAccordion && content.closest(`.${styles.accordionItem}`)?.dataset.id === activeAccordion.toString()) {
        content.style.height = content.scrollHeight + "px";
        content.addEventListener('transitionend', function handler() {
          content.style.height = "auto";
          content.removeEventListener('transitionend', handler);
        });
      }
    });
  }, [activeAccordion]);

  return (
    <section className={styles.faqSection}>
      <div className={styles.container}>
        <div className={styles.titleSection}>
          <h2>Frequently Asked Questions</h2>
        </div>
        <div className={styles.accordionContainer}>
          {faqItems.map((item) => (
            <div key={item.id} className={styles.accordionItem} data-id={item.id}>
              <div 
                className={`${styles.accHeading} ${activeAccordion === item.id ? styles.active : ''}`}
                onClick={() => toggleAccordion(item.id)}
              >
                {item.question}
              </div>
              <div className={styles.accContents}>
                <div className={styles.contentText}>
                  <p>{item.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;