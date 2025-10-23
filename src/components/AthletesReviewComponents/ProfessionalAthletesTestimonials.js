'use client';

import React, { useState } from 'react';
import styles from '@/styles/AthletesReviewStyles/ProfessionalAthletesTestimonials.module.css';

const ProfessionalAthletesTestimonials = () => {
  const [activePopup, setActivePopup] = useState(null);

  // First section - 4 testimonials (25% width each)
  const testimonials1 = [
    {
      id: '7xAKDp',
      name: 'Paul Goldschmidt',
      title: 'MLB Professional',
      quote: '"I did my research and decided to check out Life Ionizers…"',
      fullTestimonial: '"I try to keep things simple, and one of the simplest things you can do is try to stay healthy. That\'s why I decided to look into Life Ionizers. I\'d heard from other players that drinking alkaline water is an easy way to stay hydrated and healthy. So I did my research and decided to check out Life Ionizers. The water tastes great, and it makes great tasting coffee! I\'d definitely recommend Life Ionizers to anybody."'
    },
    {
      id: 'TC9VFR',
      name: 'Karim Mayfield',
      title: 'Boxer Professional',
      quote: '"I\'ve experienced a transformation in recovery…"',
      fullTestimonial: '"I\'ve experienced a transformation in recovery, new vigor, and better hydration in my training and everyday life."'
    },
    {
      id: '8z3WDy',
      name: 'Barry Zito',
      title: 'MLB Professional',
      quote: '"Life Ionizers water ionizers enable me to stay on top of my game…"',
      fullTestimonial: '"Life Ionizers water filters & alkalizers enable me to stay on top of my game throughout both my arduous season and off-season cycles."'
    },
    {
      id: 'xc9d4W',
      name: 'Dave Stewart',
      title: 'MLB Professional',
      quote: '"I highly recommend Life Ionizer for your overall well being…"',
      fullTestimonial: '"I purchased a Life Ionizer for my Summer home and in just a short time I could tell the difference. My three Children now have them for their families and could not be happier. I highly recommend Life Ionizer for your overall well being."'
    }
  ];

  // Second section - 3 testimonials (33% width each)
  const testimonials2 = [
    {
      id: 'WJmwKx',
      name: 'Ángel Pagán',
      title: 'MLB Professional',
      quote: '"I\'ve got energy, I\'ve got focus, and I feel healthy, that\'s important…"',
      fullTestimonial: '"The water truly tastes amazing, and I can feel the difference, on and off the field. I\'ve got energy, I\'ve got focus, and I feel healthy, that\'s important. That\'s why, if you want to feel like your on top of your game, I recommend LIfe Ionizers."'
    },
    {
      id: 'XFwUCi',
      name: 'Raymond Floyd',
      title: 'PGA Professional',
      quote: '"I feel energized, refreshed, and ready to go out there and give 100%…"',
      fullTestimonial: '"When I drink alkaline water from my Life Ionizers, I feel energized, refreshed, and ready to go out there and give 100%."'
    },
    {
      id: 'BLETCE',
      name: 'Jason Babin',
      title: 'NFL Professional',
      quote: '"If you want to be on top of your game, my advice to you is to get a Life Ionizer…"',
      fullTestimonial: '"You really don\'t know how big a difference the right kind of water makes until you try it! I also feel better knowing that my family is drinking the cleanest water possible thanks to the custom filtration system that Life Ionizers provided with my ionizer. If you want to be on top of your game, my advice to you is to get a Life Ionizer."'
    }
  ];

  // Third section - 16 testimonials (6% width each)
  const testimonials3 = [
    {
      id: 'PnNRiW',
      name: 'Kevin Ollie',
      title: 'NCAA HEAD Coach',
      quote: '"I recommend it to my team, my family, and you…"',
      fullTestimonial: '"To be truly at the top of my game, I need hydration and stamina. That\'s where I turn to my Life water Ionizer. The hydration it provides makes a big difference in my workouts and while I coach. I use and recommend Life Ionizers to my team, my family, and definitely for you."'
    },
    {
      id: 'iznwaV',
      name: 'Derek Lee',
      title: 'MLB Professional',
      quote: '"I recommend using a Life Ionizer to anyone and everyone…"',
      fullTestimonial: 'Drinking the ionized alkaline mineral drinking water from my Life Ionizer has become an important part of my workouts'
    },
    {
      id: 'ncPdjV',
      name: 'Quentin Demps',
      title: 'NFL Professional',
      quote: '"My performance on the field has definitely improved…"',
      fullTestimonial: '"My performance on the field has definitely improved since picking up my Life Ionizer, I\'ve never felt as invigorated or energized before I started drinking this water. It\'s great!"'
    },
    {
      id: 'xPEttH',
      name: 'Marc Mariani',
      title: 'NFL Professional',
      quote: '"Life ionizers changed the way I look at my drinking water…"',
      fullTestimonial: '"I use the LIFE Ionizer every day and it has become an essential part of my daily regiment on and off the ﬁeld!"'
    },
    {
      id: 'hEmR39',
      name: 'James Bishop',
      title: 'AA Baseball',
      quote: '"Best water before, during and after my workouts…"',
      fullTestimonial: '"As a professional baseball player for thirteen years and now a high school coach, I swear by Life Ionizers. I encourage everyone to start drinking the water immediately."'
    },
    {
      id: 'MGhMH3',
      name: 'Curtis Marsh',
      title: 'NFL Professional',
      quote: '"The best water I\'ve ever had for sports performance…"',
      fullTestimonial: '"My Life Ionized water comes with me everyday to the locker room and out to the field. Thank you life ionizers!"'
    },
    {
      id: 'yx4dDa',
      name: 'Edgar Jones',
      title: 'NFL Professional',
      quote: '"I found Life Ionizers\' alkaline water and was hooked from the start…"',
      fullTestimonial: '"As a professional football player, I am always looking out for my performance on and off the field. I found Life Ionizers\' alkaline water and was hooked from the start. Drinking the water always leaves me feeling fresher, energized, and generally on top of my game!"'
    },
    {
      id: 'TJfzU8',
      name: 'Miguel Cotto',
      title: 'Professional Boxer',
      quote: '"I love my Life Ionizers water filtration system…"',
      fullTestimonial: '"I love my Life ionizers water filtration system. With the heavy demands of very intense training periods I have rely heavily on quality sources of water. Life ionizers has become a very convenient and reliant aspect of my program."'
    },
    {
      id: 'HxTex6',
      name: 'Damian Jackson',
      title: 'MLB Professional',
      quote: '"Life Ionizers alkaline ionized water has become my \'go-to\' water…"',
      fullTestimonial: '"Alkaline water from my LIFE Ionizer has become a vital part of my daily routine and I encourage you to try it and see what it does for you!"'
    },
    {
      id: 'mHtnfJ',
      name: 'Ryan Dempster',
      title: 'MLB Professional',
      quote: '"I look for the best products out there and I\'ve found that in Life Ionizers…"',
      fullTestimonial: '"As a professional athlete, husband and father I look for the best products out there and I have found that in Life Ionizer water filtration systems. I know I will benefit from the product and, just as important, so will my my growing family. I would highly recommend these products."'
    },
    {
      id: 'kRReRa',
      name: 'Geoff Geary',
      title: 'MLB Professional',
      quote: '"Life Ionizers quickly became a key part of my game and my performance…"',
      fullTestimonial: '"As a professional baseball player I know that what I do off the field can predict how I perform on the field. My LIFE Alkaline Water Ionizer is the most important part of my off field regimen. From high school all the way through my 10+ years of major league baseball I have used all sorts of supplements and routines to keep my performance on the mound at peak level, but I like my Life Ionizers best."'
    },
    {
      id: 'kXXmCj',
      name: 'Cecil Fielder',
      title: 'MLB Professional',
      quote: '"Life really is the best of the best when it comes to water filtration…"',
      fullTestimonial: 'Click here to check out the awesome video testimonial Cecil Fielder has done for Life Ionizers.'
    },
    {
      id: 'QXVhXd',
      name: 'Jordan Pacheco',
      title: 'MLB Professional',
      quote: '"Life Ionizers alkaline ionized water has become my \'go-to\' water…"',
      fullTestimonial: '"Alkaline water from my LIFE Ionizer has become a vital part of my daily routine and I encourage you to try it and see what it does for you!"'
    },
    {
      id: 'XpRUKK',
      name: 'Femi Ayanbadejo',
      title: 'MLB Professional',
      quote: '"I look for the best products out there and I\'ve found that in Life Ionizers…"',
      fullTestimonial: '"As a professional athlete, husband and father I look for the best products out there and I have found that in Life Ionizer water filtration systems. I know I will benefit from the product and, just as important, so will my my growing family. I would highly recommend these products."'
    },
    {
      id: 'wwKGdg',
      name: 'James Lee',
      title: 'MLB Professional',
      quote: '"Life really is the best of the best when it comes to water filtration…"',
      fullTestimonial: 'Click here to check out the awesome video testimonial Cecil Fielder has done for Life Ionizers.'
    },
    {
      id: 'bEp4EU',
      name: 'Joe Duarte',
      title: 'MMA Professional',
      quote: '"As an athlete, I find no water better than alkaline water by Life…"',
      fullTestimonial: '"I was introduced to Alkaline water by my teammate Diego Sanchez (UFC Fighter) a couple years back. Since then I have always made a conscious effort to only use water with a PH level of 9.5. As an athlete, I find no water better than the alkaline water from my Life Ionizer. After all, our bodies are made up of an average 60-70% water. With that being said, the right water is extremely important."'
    }
  ];

  // Fourth section - 3 testimonials (33% width each)
  const testimonials4 = [
    {
      id: 'CWBedg',
      name: 'Gordy Gilbert',
      title: 'Professional Soccer Player',
      quote: '"Gordy became familiar with the tremendous benefits of Life  Ionizers…"',
      fullTestimonial: '"As a high performance soccer athlete, Gordy was looking for that extra edge! While in Europe, Gordy became familiar with the benefits of drinking alkaline water. Upon his return to South Africa to take up his position with MP Black Aces he immediately got in touch with us to ensure he could get Alkaline Ionized Mineral Water all day long every day!"'
    },
    {
      id: '8rnq4B',
      name: 'Alun-Wyn Jones',
      title: 'Professional Rugby Player',
      quote: '"I fill up two of the large 2.2L Life Ionizer water bottles and I\'m set for the day…"',
      fullTestimonial: '"Since I started using my Life Ionizer 9000; it has become a part of my daily routine, I fill up two of the large 2.2L Life Ionizer water bottles and I\'m set for the day, before during and after training."'
    },
    {
      id: 'WKwHjH',
      name: 'Dotsie Bausch',
      title: 'Professional Cyclist',
      quote: '"I love my Life Ionizer and drinking alkaline water…"',
      fullTestimonial: '"Drinking alkaline water over the past month has really made a difference for me. I had a hydration saturation test done pre and post alkaline water consumption and the numbers don\'t lie. I love my Life Ionizer and alkaline water! Thanks so much!"'
    }
  ];

  // Fifth section - 2 testimonials (50% width each)
  const testimonials5 = [
    {
      id: 'GkwQpi',
      name: 'David Quessenberry',
      title: 'NFL Professional',
      quote: '"I have always seen hydration as a critical element of my performance, and after"',
      fullTestimonial: '"I have always seen hydration as a critical element of my performance, and after I received my Life Ionizer I noticed an immediate positive impact. Their pure and Ionized water that helps me recover faster and perform at my best day in and day out during the NFL season. A no brainer for any athlete looking to maximize peak performance."'
    }
  ];

  const openPopup = (testimonialId) => {
    setActivePopup(testimonialId);
  };

  const closePopup = () => {
    setActivePopup(null);
  };

  const renderTestimonials = (testimonials, itemWidth) => (
    <div className={styles.multiColumnGrid} style={{ '--item-width': itemWidth }}>
      {testimonials.map((testimonial) => (
        <div key={testimonial.id} className={styles.multiColumnItem}>
          <div className={styles.columnDescription}>
            <p><strong>{testimonial.title}</strong></p>
            <h3 className={styles.columnTitle}>{testimonial.name}</h3>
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
  );

  return (
    <section className={styles.multiColumnSection}>
      <div className={styles.container}>
        {/* First section - 4 testimonials */}
        {renderTestimonials(testimonials1, '25%')}
        
        {/* Second section - 3 testimonials */}
        {renderTestimonials(testimonials2, '33%')}
        
        {/* Third section - 16 testimonials */}
        {renderTestimonials(testimonials3, '6%')}
        
        {/* Fourth section - 3 testimonials */}
        {renderTestimonials(testimonials4, '33%')}
        
        {/* Fifth section - 2 testimonials */}
        <div className={styles.multiColumnGrid} style={{ '--item-width': '50%' }}>
          {testimonials5.map((testimonial) => (
            <div key={testimonial.id} className={styles.multiColumnItem}>
              <div className={styles.columnDescription}>
                <p><strong>{testimonial.title}</strong></p>
                <h3 className={styles.columnTitle}>{testimonial.name}</h3>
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
          <div className={styles.multiColumnItem}>
            <div className={styles.columnMedia}>
              <img src="https://lifeionizers.com/cdn/shop/files/number-one-250x250.jpg?v=1741901074&width=400" alt="number one" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfessionalAthletesTestimonials;