'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import styles from '@/styles/homeStylings/TestimonialCarousel.module.css';

export default function TestimonialCarousel() {
  const testimonials = [
    {
      name: "Dr. Johnnie Ham",
      title: "M.D.",
      image: "//lifeionizers.com/cdn/shop/files/happy-human.png?v=1758200042",
      text: "I am a strong believer in alkaline water. I have been using the Life Ionizer 9100 for 6 months, and have seen incredible benefits. My whole family uses it every day, and we swear by it for a healthier lifestyle. I recommend alkaline water for all my patients, since I know first-hand the many benefits."
    },
    {
      name: "Dr. Don Colbert",
      title: "",
      image: "//lifeionizers.com/cdn/shop/files/author1_1feeaf96-77fc-4e4f-80a1-546712a88b81.jpg?v=1758976880",
      text: "There is only one water filtration system that I trust and that's Life Ionizer, the life alkaline mineral water ionizer filters tap water through 3 filters then ionizers and alkalizes it. Ionized alkaline mineral water is the healthiest water available, and is one of the foundations of good health."
    },
    {
      name: "George Jackson",
      title: "",
      image: "//lifeionizers.com/cdn/shop/files/author3_6f9d715b-7eed-49ce-b0a8-e428daa5a49d.jpg?v=1758976923",
      text: "As a Healthcare practitioner, I'm always looking for ways to help my patients, I've found one of the best. It is so fast; it is inexpensive and it is so easy to do. There is no substitute for alkaline ionized water and I recommend it to anyone."
    },
    {
      name: "Pete Cerqua",
      title: "",
      image: "//lifeionizers.com/cdn/shop/files/author4_9d2e9aad-fddd-424e-b969-18e17b9d81ea.jpg?v=1758976958",
      text: "I knew drinking water was important… So I took a stand and purchased the Life Ionizer 7600 for my studio in NYC. Now all my clients are getting Alkaline 9.5 pH water when they come in for their workout. Only the best for me, my family and my clients."
    },
    {
      name: "Katy Freeman",
      title: "",
      image: "//lifeionizers.com/cdn/shop/files/author5_d58d2309-494b-4ba2-9077-21f0f3200db3.jpg?v=1758975912",
      text: "I was introduced to ionized water about 8 months ago and it quickly became my body's best friend. Since I have been drinking Ionized water, I have a greater sense of well-being and it's the greatest gift I have given my body in a long time."
    }
  ];

  return (
    <section id="testimonial-carousel" className={styles.testimonialCarousel}>
      <div className={styles.container}>
        <div className={`${styles.cmnTitle} ${styles.textCenter}`}>
          <h2>Happy Words from Happy People</h2>
        </div>
        <div className={styles.happySliderWrapper}>
          <div className="swiper-button-next"></div>
          <div className="swiper-button-prev"></div>
          <Swiper
            modules={[Navigation]}
            navigation={{
              nextEl: '.swiper-button-next',
              prevEl: '.swiper-button-prev',
            }}
            spaceBetween={30}
            slidesPerView={1}
            className={styles.happySlider}
          >
            {testimonials.map((testimonial, index) => (
              <SwiperSlide key={index}>
                <div className={styles.happyBx}>
                  <div className={styles.happyBxImg}>
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      loading="lazy"
                    />
                  </div>
                  <div className={`${styles.happyText} ${styles.textCenter}`}>
                    <h4>{testimonial.name}</h4>
                    {testimonial.title && <h5>{testimonial.title}</h5>}
                    <p>{testimonial.text}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}