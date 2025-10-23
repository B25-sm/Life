'use client';

import React, { useState } from 'react';
import styles from '@/styles/HealthCareProfessionalsStyles/HealthCareProfessionalsTestimonials.module.css';

const ActorsMusiciansTestimonials = () => {
  const [activePopup, setActivePopup] = useState(null);

  const testimonials = [
    {
      id: '7cPHWQ',
      name: 'Mýa',
      title: 'Grammy Award Winning Artist',
      image: 'https://lifeionizers.com/cdn/shop/files/Mya.jpg?v=1741967398&width=150',
      quote: '"After my first sip I just knew I had to add it to my routine…"',
      fullTestimonial: '"I take my health seriously, I eat the healthiest foods, work hard every day in the gym, and now I drink the healthiest water. When I discovered the amazing health benefits of alkaline water, I just knew I had to add it to my routine. I looked at a lot of different machines, bottled waters. and I chose LIFE Ionizers because I was impressed by the care and attention they gave me. They took the time to find out about my water at home, and they made sure I had the best filters for it. The water from my LIFE Ionizer tastes great and I really feel hydrated by it. I recommend you try it, you\'ll feel the difference too."'
    },
    {
      id: 'FdzJFM',
      name: 'Anthony Anderson',
      title: 'Professional Actor',
      image: 'https://lifeionizers.com/cdn/shop/files/AnthonyAnderson.jpg?v=1741967398&width=300',
      quote: '"A close friend let me try the water and I knew I needed my own machine…"',
      fullTestimonial: '"My demanding schedule means sometimes I\'m forced to put myself on the back-burner, but the first time I tasted Alkaline water I knew I needed a machine of my own. I found and purchased a Life Ionizer, now it travels absolutely everywhere with me and I drink it every day. I love it!"'
    },
    {
      id: 'yVrnjY',
      name: 'Debra Messing',
      title: 'Professional Actress',
      image: 'https://lifeionizers.com/cdn/shop/files/DebraMessing.png?v=1741967398&width=400',
      quote: '"After making the switch to alkaline water, I have the energy I need…"',
      fullTestimonial: '"I got my Life Ionizer when I heard about the amazing benefits of alkaline water. I have the energy I need to keep up with my busy schedule, and i feel great! it makes a big difference in my health and lifestyle… and I know it would in yours too!"'
    },
    {
      id: 'kNLy4R',
      name: 'Grace Potter',
      title: 'Professional Musician',
      image: 'https://lifeionizers.com/cdn/shop/files/GracePotter.jpg?v=1741967398&width=400',
      quote: '"Drinking alkaline water is one of the most important things I do…"',
      fullTestimonial: '"Drinking alkaline water is one of the most important things I do to keep myself healthy, energized, and hydrated. That\'s why when I found out that Life Ionizers had the filtration technology necessary to fit my tour bus with a water ionizer, I jumped at the opportunity. The water from my Life Ionizer is delicious, and I can really feel the difference – the whole band can because we all drink it now. It\'s incredible, I feel better rested, more energized, and better than I ever have while touring, all from a glass of incredible water. You owe it to yourself to try it."'
    },
    {
      id: 'UXNt8d',
      name: 'Laz Alonso',
      title: 'Professional Actor',
      image: 'https://lifeionizers.com/cdn/shop/files/LazAlonso.jpg?v=1741967398&width=400',
      quote: '"I started drinking the water and felt amazing changes right away…"',
      fullTestimonial: '"I\'ve worked my whole life to achieve my dreams, and one thing I won\'t let slow me down is my health. That\'s why I was interested in alkaline water and Life Ionizers. This water keeps me hydrated and energized, even on those long days that never seem to end."'
    },
    {
      id: 'cd7cyR',
      name: 'Liquid Blue',
      title: 'Renowned Song & Dance Group',
      image: 'https://lifeionizers.com/cdn/shop/files/LiquidBlue.jpg?v=1741967398&width=400',
      quote: '"We simply can\'t afford getting sick or falling behind…"',
      fullTestimonial: '"The Life Ionizers 8000 has exceeded all of our expectations. As a 7 piece band that has performed in over 100 countries, Liquid Blue is working around the clock writing and recording new material, and preparing to hit the road for tour after tour. That\'s why it is crucial that we stay on top of our health and maintain a high energy level. With our fast pace and demanding profession, we simply can\'t afford getting sick or falling behind. Thanks to the cutting edge technology of the Life Ionizer, we are more productive and creative than ever before. We enjoy the benefits of the Life Ionizers 8000 in our recording and rehearsal studio at home and the Life Ionizers 7500 while on the road."'
    },
    {
      id: 'BqbUH8',
      name: 'Julian Pavone',
      title: 'World\'s Youngest Drummer',
      image: 'https://lifeionizers.com/cdn/shop/files/JulianPavone.jpg?v=1741967398&width=400',
      quote: '"Recognized the immediate health benefits of drinking Life water…"',
      fullTestimonial: '"As a traveling Rock Star at such a young tender age, Julian\'s parents, his strongest supporters, were concerned about his busy schedule. Julian\'s mom, Lisa Pavone M.D. double board certified, recognized the immediate benefits of drinking LIFE Alkaline Water. "LIFE Ionizers has certainly helped Julian cope with his never ending busy schedule" says Lisa Pavone, M.D. Traveling with Life Ionizer Alkaline Water around the country, Julian is not only entertaining the masses with his astute musical gift, but also educating people on the benefits of drinking Alkaline Water."'
    },
    {
      id: 'iPQg6R',
      name: 'Nick S.',
      title: 'Singer / Songwriter',
      image: 'https://lifeionizers.com/cdn/shop/files/NickS.jpg?v=1741967400&width=400',
      quote: '"I count on alkaline ionized water to keep my performance up…"',
      fullTestimonial: '"As a singer/songwriter I count on ionized water to keep me at my best. I drink from the LIFE 9200 at Level 4. I love this water!"'
    }
  ];

  const openPopup = (testimonialId) => {
    setActivePopup(testimonialId);
  };

  const closePopup = () => {
    setActivePopup(null);
  };

  return (
    <section className={styles.multiColumnSection}>
      <div className={styles.container}>
        <div className={styles.multiColumnGrid}>
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className={styles.multiColumnItem}>
              <div className={styles.columnMedia}>
                <img src={testimonial.image} alt={testimonial.name} />
              </div>
              <div className={styles.columnDescription}>
                <p>{testimonial.title}</p>
                <h5>{testimonial.name}</h5>
                <p>{testimonial.quote}</p>
              </div>
              <button 
                className={styles.popupButton} 
                onClick={() => openPopup(testimonial.id)}
              >
                READ FULL TESTIMONIAL
              </button>
              
              {activePopup === testimonial.id && (
                <div className={styles.popupOverlay}>
                  <div className={styles.popupContent}>
                    <h2>{testimonial.name} | {testimonial.title}</h2>
                    <div className={styles.popupText}>
                      <p>{testimonial.fullTestimonial}</p>
                    </div>
                    <button className={styles.popupClose} onClick={closePopup}>
                      Close
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ActorsMusiciansTestimonials;