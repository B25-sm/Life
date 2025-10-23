'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import styles from '@/styles/homeStylings/TrustPilotReviews.module.css';

export default function TrustPilotReviews() {
  const reviews = [
    {
      name: "Corbin Cowan",
      date: "Sept 16, 2025",
      title: "Promises Made Promises Kept",
      body: "It is rare that you find companies that follow through on verbal promises. Brad at life ionizers is that guy. He goes above and beyond and if something goes wrong he steps in to solve the issue. I highly recommend the whole home and counter top water systems. Promises Made Promises Kept"
    },
    {
      name: "Cody Fritz",
      date: "Sept 04, 2025",
      title: "Couldn't be more happy with my purchase",
      body: "Couldn't be more happy with my purchase and experience with Brad! Super helpful and very knowledgeable, I was able to get the right water machine at the best price. Additionally he is always available to help me whenever I do have questions. Highly recommended working with Brad if you're looking to get one of these machines!"
    },
    {
      name: "SB Oakland",
      date: "Aug 02, 2025",
      title: "I've had my MXL-9 for 3 years now and I",
      body: "I've had my MXL-9 for 3 years now and I love it! I bought a 2nd one for a 2nd home. Whole family is drinking and staying healthy especially during winter. I use the acid water as toner for face and aesthetician says it's genius; also use acid water as hair rinse and makes hair shiny and naturally wavy. Love these machines! Also recommend constantly to fitness clients."
    },
    {
      name: "Jose VALLE",
      date: "Aug 26, 2025",
      title: "I love my life ionizer!",
      body: "I love my life ionizer.I've had it for 5 years and the filtration is very affordable and always great customer service. I have the countertop but i'm most likely going to buy one for underneath sink as well. I literally lost weight drinking the alkaline water, as advertised about twelve pounds in two and a half months."
    },
    {
      name: "Paul",
      date: "Aug 25, 2025",
      title: "Very understanding company",
      body: "Very understanding company. Their ionizer are top of the line quality and the water has never been more silky smooth. I've been dealing with them for four years, plus and have no regrets. Great customer service great technical support when needed and great explanatory videos showing and describing step-by-step processes with their system. Highly recommend!!"
    },
    {
      name: "Lorena Bezerra",
      date: "Aug 05, 2025",
      title: "I ve had MXL15 and absolutely love the",
      body: "I ve had MXL15 and absolutely love the hydrogen and antixodant benefits that it provides. The amount of energy have increased significantly. I feel more alert and work outs are more productive because I am repleneshing my body with enough nutrients that it needs for a healthy living! So glad to have found life ionizers!!"
    }
  ];

  const renderStars = () => {
    return Array.from({ length: 5 }, (_, index) => (
      <img
        key={index}
        src="//lifeionizers.com/cdn/shop/t/6/assets/star-icon.svg?v=80817714785772628421758903642"
        width="28"
        height="28"
        alt="star"
      />
    ));
  };

  return (
    <section id="trust-pilot-reviews" className={styles.trustPilotReviews}>
      <div className={styles.container}>
        <div className={`${styles.cmnTitle} ${styles.textCenter}`}>
          <h2>Trust Pilot Reviews</h2>
        </div>
        <div className={styles.swiperContainer}>
          <Swiper
            modules={[Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            loop={true}
            autoplay={{
              delay: 1000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            breakpoints={{
              640: {
                slidesPerView: 2,
              },
              768: {
                slidesPerView: 3,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
            className={styles.mySwiperTrust}
          >
            {reviews.map((review, index) => (
              <SwiperSlide key={index}>
                <div className={styles.reviewCard}>
                  <div className={styles.reviewHeader}>
                    <div className={styles.reviewerInfo}>
                      <strong>{review.name}</strong>
                      <small></small>
                    </div>
                    <div className={styles.reviewDate}>{review.date}</div>
                  </div>
                  <div className={styles.reviewRating}>
                    {renderStars()}
                  </div>
                  <div className={styles.reviewTitle}>
                    <strong>{review.title}</strong>
                  </div>
                  <div className={styles.reviewBody}>{review.body}</div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}