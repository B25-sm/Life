'use client';

import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import styles from '@/styles/homeStylings/ClientTestimonial.module.css';

export default function ClientTestimonial() {
  const [activeTab, setActiveTab] = useState('Athletes');

  const athletes = [
    {
      name: "Barry Zito",
      title: "World Champion Pitcher",
      image: "https://lifeionizers.com/cdn/shop/files/01.jpg?v=1759480188",
      video: "https://cdn.shopify.com/videos/c/o/v/848916bd87e34aef805c48490885138f.mp4"
    },
    {
      name: "Lindsey Jacobellis",
      title: "Olympic Snowboarder",
      image: "https://lifeionizers.com/cdn/shop/files/04.jpg?v=1759480188",
      video: "https://cdn.shopify.com/videos/c/o/v/4516d20fee3741b1b0de3d6d0d8c835e.mp4"
    },
    {
      name: "Jordan Kunaszyk",
      title: "NFL Pro",
      image: "https://lifeionizers.com/cdn/shop/files/05.jpg?v=1759480188",
      video: "https://cdn.shopify.com/videos/c/o/v/66e73e3979d7489a93c9fe178d737be3.mp4"
    },
    {
      name: "Cecil Fielder",
      title: "MLB",
      image: "https://lifeionizers.com/cdn/shop/files/15.jpg?v=1759484915",
      video: "https://cdn.shopify.com/videos/c/o/v/0f3d3122d9eb4051bb6fd3a07a315de4.mp4"
    },
    {
      name: "Jake Voskuhl",
      title: "NBA**** PLAYER",
      image: "https://lifeionizers.com/cdn/shop/files/13.jpg?v=1759485034",
      video: "https://cdn.shopify.com/videos/c/o/v/a93627df67514f98a6ddf55beff050d0.mp4"
    },
    {
      name: "Oscar Valdez",
      title: "Professional Boxer",
      image: "https://lifeionizers.com/cdn/shop/files/14.jpg?v=1759485146",
      video: "https://cdn.shopify.com/videos/c/o/v/944f99aac5cb49958f72b84b5925e519.mp4"
    },
    {
      name: "Femi Ayanbadejo",
      title: "NFL Veteran",
      image: "https://lifeionizers.com/cdn/shop/files/08_84852755-45ad-4a2f-af9c-520e0ac421ed.jpg?v=1759485849",
      video: "https://cdn.shopify.com/videos/c/o/v/86de654baa364ce3b59c91448bdb509a.mp4"
    },
    {
      name: "Josh Hart",
      title: "NBA Pro",
      image: "https://lifeionizers.com/cdn/shop/files/06.jpg?v=1759480188",
      video: "https://cdn.shopify.com/videos/c/o/v/812eaba2d61c412ea39daa4e60ee3d7b.mp4"
    }
  ];

  const customers = [
    {
      name: "Ruben",
      title: "HAPPY CUSTOMERS",
      image: "https://lifeionizers.com/cdn/shop/files/10.jpg?v=1759480189",
      video: "https://cdn.shopify.com/videos/c/o/v/4222702716464315a79afbfaaf9c5fe4.mp4"
    },
    {
      name: "Marisa",
      title: "HAPPY CUSTOMERS",
      image: "https://lifeionizers.com/cdn/shop/files/03.jpg?v=1759480188",
      video: "https://cdn.shopify.com/videos/c/o/v/68cd8279d1a8493aa762e41186f1c519.mp4"
    },
    {
      name: "Cesar Makapagel",
      title: "HAPPY CUSTOMERS",
      image: "https://lifeionizers.com/cdn/shop/files/07.jpg?v=1759480187",
      video: "https://cdn.shopify.com/videos/c/o/v/5ec78bb3a7d546de8cd62f2c62809500.mp4"
    },
    {
      name: "Travis Illian",
      title: "HAPPY CUSTOMERS",
      image: "https://lifeionizers.com/cdn/shop/files/travis.jpg?v=1759480941",
      video: "https://cdn.shopify.com/videos/c/o/v/b25453edf4f24a2b8aa8c67aac844e3e.mp4"
    },
    {
      name: "Mark Wright",
      title: "HAPPY CUSTOMERS",
      image: "https://lifeionizers.com/cdn/shop/files/11_6bfbf29a-1431-49e4-bcee-6ffa21de2fe0.jpg?v=1759485593",
      video: "https://cdn.shopify.com/videos/c/o/v/6e5a2624c5a04452a0d4eb8e28f6777b.mp4"
    },
    {
      name: "Rob Carpenter",
      title: "Cancer Survivor",
      image: "https://lifeionizers.com/cdn/shop/files/rob.jpg?v=1759798764",
      video: "https://cdn.shopify.com/videos/c/o/v/ce686cd017da45269653818f580e92f5.mp4"
    },
    {
      name: "Dr. Mike Grego",
      title: "Naturopathic Chiropractor",
      image: "https://lifeionizers.com/cdn/shop/files/mike.jpg?v=1759798032",
      video: "https://cdn.shopify.com/videos/c/o/v/3ce02033ea3c4f77b69d9c2aec658f5f.mp4"
    },
    {
      name: "Debra",
      title: "Registered Nurse & Owner of Wellness Center",
      image: "https://lifeionizers.com/cdn/shop/files/debra.jpg?v=1759798143",
      video: "https://cdn.shopify.com/videos/c/o/v/1df2d62642bb4aa1837f6abc171998f7.mp4"
    },
    {
      name: "Laz Alonso",
      title: "American Actor",
      image: "https://lifeionizers.com/cdn/shop/files/Laz.jpg?v=1759798427",
      video: "https://cdn.shopify.com/videos/c/o/v/fc9e1c07895147659782e2514fb7b42a.mp4"
    }
  ];

  const handleTabClick = (tab) => {
    setActiveTab(tab);
  };

  const currentData = activeTab === 'Athletes' ? athletes : customers;

  return (
    <section id="client-testimonial" className={styles.clientTestimonial}>
      <div className={styles.container}>
        <div className={`${styles.cmnTitle} ${styles.textCenter}`}>
          <h2>Who Loves Life Celebrities, Athletes and More!</h2>
        </div>
        <div id="tab" className={styles.tabContainer}>
          <ul className={styles.tabList}>
            <li 
              className={`${styles.tabItem} ${activeTab === 'Athletes' ? styles.active : ''}`}
              onClick={() => handleTabClick('Athletes')}
            >
              <a href="#" onClick={(e) => e.preventDefault()}>Athletes</a>
            </li>
            <li 
              className={`${styles.tabItem} ${activeTab === 'Customers' ? styles.active : ''}`}
              onClick={() => handleTabClick('Customers')}
            >
              <a href="#" onClick={(e) => e.preventDefault()}>Customers</a>
            </li>
          </ul>
          <div className={styles.tabBody}>
            <div className={styles.tabContent}>
              <div className={styles.row}>
                {currentData.map((person, index) => (
                  <div key={index} className={styles.colMd3}>
                    <div className={styles.tabBx}>
                      <div className={styles.tabImg}>
                        <a href={person.video} data-fancybox="gallery">
                          <img 
                            src={person.image} 
                            alt={person.name} 
                            loading="lazy"
                          />
                        </a>
                      </div>
                      <h3>{person.name}</h3>
                      <h6>{person.title}</h6>
                    </div>
                  </div>
                ))}
              </div>
              <div className={styles.mobView}>
                <Swiper
                  spaceBetween={30}
                  slidesPerView={1}
                  breakpoints={{
                    640: {
                      slidesPerView: 2,
                    },
                    768: {
                      slidesPerView: 3,
                    },
                  }}
                  className={styles.mySwiperRow}
                >
                  {currentData.map((person, index) => (
                    <SwiperSlide key={index}>
                      <div className={styles.tabBx}>
                        <div className={styles.tabImg}>
                          <a href={person.video} data-fancybox="gallery">
                            <img 
                              src={person.image} 
                              alt={person.name} 
                              loading="lazy"
                            />
                          </a>
                        </div>
                        <h3>{person.name}</h3>
                        <h6>{person.title}</h6>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}