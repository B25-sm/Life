import React, { useState } from 'react';
import styles from '@/styles/homeStylings/FAQ.module.css';

const FAQ = () => {
  const [activeAccordion, setActiveAccordion] = useState(null);

  const faqData = [
    {
      id: 1,
      question: "What is Hydrogen Alkaline Water?",
      answer: "Hydrogen water, also known as purified water infused with elevated levels of molecular hydrogen, demonstrates promising health advantages through its ability to mitigate oxidative stress and inflammation. Recent research indicates that hydrogen water offers numerous benefits, including boosting antioxidant levels and mitigating oxidative stress, safeguarding neurons from degeneration and combating cognitive decline, alleviating stress and anxiety (recognized as a nootropic effect of H2), improving athletic performance by modulating blood pH and decreasing recovery time (a parallel to the effects observed with beta-alanine supplementation), regulating inflammation and fostering tissue healing and repair, while also elevating blood pH levels."
    },
    {
      id: 2,
      question: "What is ORP?",
      answer: "ORP is a measure of anti-oxidant power. A negative ORP means that a substance can donate free electrons, making it an antioxidant. A positive ORP means that a substance steals electrons, making it an oxidant that can be harmful to your health."
    },
    {
      id: 3,
      question: "Why are oxidants like 'free radicals' harmful?",
      answer: "Oxidants are atoms or molecules that damage other atoms or molecules by grabbing electrons from them, which often converts those other atoms into free radicals. The damage done to atoms and molecules by excessive levels of free radicals and other oxidants in the body causes substantial biological damage that leads to aging and illness."
    },
    {
      id: 4,
      question: "What should I expect from drinking alkaline ionized water?",
      answer: "Everyone's body is different, so ionized water's effect on you will depend on your health.. Ionized Water gives you energy by providing hydration to support a healthy metabolism. Ionized Water is much smoother tasting than conventional water. It makes better coffee, tea, juice, etc. Alkaline Water is wonderful to cook with because it helps hydrate the food and bring out its flavor. However, other changes in your body after drinking Ionized Water may be much more subtle and take more time to occur. If your body has been ravaged by poor health, it probably took years for you to get into that condition and it will take some time to reverse it."
    },
    {
      id: 5,
      question: "What is XL Matrix GRID Technology?",
      answer: "XL Matrix GRID Technology™ increases the time that water spends on the plates. This causes an increase of the electrical charge within the water, therefore, boosting the pH and ORP of the water by 5% to 10%. Life Water Ionizers with XL Matrix GRID™ technology delivers an electrical current to the water through an array of positively and negatively charged Platinum coated Titanium plates. The water passes in and out of the Titanium grid system, instead of just flowing straight across like flat plates, so it picks up a greater electrical charge (especially when powered by the newer SMPS power systems). This means you get a higher pH (potential of Hydrogen) and antioxidant ORP (Oxidation-Reduction Potential) in every glass of alkaline water you drink!"
    }
  ];

  const toggleAccordion = (id) => {
    setActiveAccordion(activeAccordion === id ? null : id);
  };

  return (
    <section id="shopify-section-template--25503188058400__faq_64amJQ" className={`shopify-section ${styles['custom-faq']}`}>
      <div className="container">
        <div className="cmn_title text-center">
          <h2>Frequently Asked Questions</h2>
        </div>
        <div className={styles['custom_accordion']}>
          {faqData.map((item) => (
            <div key={item.id} className={styles['ac_repeat']}>
              <div className={`${styles['c_accordion_wrap']} ${styles['c_accordion_inner_wrap']} ${activeAccordion === item.id ? styles['active'] : ''}`}>
                <div 
                  className={`${styles['acc_heading']} ${activeAccordion === item.id ? styles['active'] : ''}`}
                  onClick={() => toggleAccordion(item.id)}
                >
                  {item.question}
                </div>
                <div 
                  className={styles['acc_contents']}
                  style={{
                    height: activeAccordion === item.id ? 'auto' : '0px'
                  }}
                >
                  <div className={styles['content_text']}>
                    <p>{item.answer}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;