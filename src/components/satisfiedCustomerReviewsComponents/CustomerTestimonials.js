'use client';

import React, { useState } from 'react';
import styles from '@/styles/satisfiedCustomerReviewsStylings/CustomerTestimonials.module.css';

const CustomerTestimonials = () => {
  const [activePopup, setActivePopup] = useState(null);

  const testimonials = [
    {
      id: 'FE7hkz',
      name: 'Rebecca Stevens',
      title: 'Satisfied Customer',
      image: 'https://lifeionizers.com/cdn/shop/files/RebeccaStevens.jpg?v=1741905154&width=400',
      quote: '"Great product for anyone wanting to improve their overall health…"',
      fullTestimonial: '"This is me with my Aussie Bailey. I\'ve been using my M7 for about a year now & love it! I\'ve noticed better recovery time with my race walking, less need for digestive supplements with meals and general wellness. I plan to begin giving to my dog also for her general health. Great product for anyone wanting to improve their overall health!"'
    },
    {
      id: 'WnxWMm',
      name: 'Marisa Zeppieri Caruna',
      title: 'Satisfied Customer',
      image: 'https://lifeionizers.com/cdn/shop/files/MarisaCaruna.jpg?v=1741905240&width=400',
      quote: '"I can\'t imagine life without my Life Ionizer…"',
      fullTestimonial: '"My husband and I have been using our Life Ionizer for several months and are thrilled with the benefits. The machine provides water that tastes incredible and has been phenomenal in terms of removing toxins and dirt in our produce. We juice several times per day and soak our vegetables in the water from our machine. We noticed from the very first time how much better the juice tastes! Within just a few minutes of soaking, you can see the water becomes dark as it removes the impurities. This is a huge help for someone like me whose body and immune system is already not working properly – now my body doesn\'t have to take on extra chemicals and toxins, because the Life Ionizer removes them for me. We soak the majority of our food of before we eat or cook. We both cannot imagine going back to drinking regular tap or bottled water ever again. Even traveling for a few days makes us long to be home and close to our machine! I would recommend soaking your produce in alkaline water to anyone who wants to avoid toxins in their food. Out of everything I\'ve done, my Life Ionizer has been one of the best. With my body continuing to improve and get healthier, I cannot imagine life without my Life Ionizer-I feel like my body has been given the best gift it could have ever received."'
    },
    {
      id: 'dxKXAC',
      name: 'Bacil Smith Sr.',
      title: 'Satisfied Customer',
      image: 'https://lifeionizers.com/cdn/shop/files/BacilSmith.jpg?v=1741905287&width=400',
      quote: '"I have been sharing this wonderful water with my friends…"',
      fullTestimonial: '"After just three days of drinking water from my new life ionizer… I have been sharing this wonderful water with my friends and can honestly say they are experience similar results as well."'
    },
    {
      id: 'WtjK9b',
      name: 'Angelica Quezada',
      title: 'Satisfied Customer',
      image: 'https://lifeionizers.com/cdn/shop/files/AngelicaQuezada.jpg?v=1741905349&width=400',
      quote: '"Aprovecho hasta el agua acida para mi cara…"',
      fullTestimonial: '"Me compre mi filtro el ano pasado y no dejo de maravillarme, de los beneficios, tanto a mi familia como a mi, por si no fuera poco me acabo de ganar 439.00 dlls. Por referir a una persona que compro el filtro. Me siento con mas energia, mis problemas digestivos se han acabado, estoy muy feliz y no me arrepiento de haberlo comprado, aprovecho hasta el agua acida para mi cara y cabello aaa y mis plantas… Gracias!"'
    },
    {
      id: '44PHHe',
      name: 'Connie Fritsch',
      title: 'Satisfied Customer',
      image: 'https://lifeionizers.com/cdn/shop/files/ConnieFritsch.jpg?v=1741905377&width=400',
      quote: '"I also love my machine and the alkaline water for me, too…"',
      fullTestimonial: '"My husband is in stage four kidney failure and his doctor said alkaline water was one of the best things he could do for his kidney. I also love my machine and the alkaline water for me, too!"'
    },
    {
      id: 'Dk33ax',
      name: 'Curtis Poirier',
      title: 'Satisfied Customer',
      image: 'https://lifeionizers.com/cdn/shop/files/CurtisPoirier.jpg?v=1741905424&width=400',
      quote: '"The Ionizer water really tastes great, we purchased the under counter unit…"',
      fullTestimonial: '"It sure is nice to use Ionizer water for everything. We can taste the difference when we make coffee. We drink a lot of coffee. The Ionizer water really tastes great. We purchased the under the counter machine. Lucky, we had a hole in the granite for the Ionizer. It was a neat first class installation. Thanks!"'
    },
    {
      id: 'RxemFC',
      name: 'David Wright',
      title: 'Satisfied Customer',
      image: 'https://lifeionizers.com/cdn/shop/files/DavidWright.jpg?v=1741905499&width=400',
      quote: '"Life Ionizers uses an array of the latest advanced technology…"',
      fullTestimonial: '"I am a proponent for optimal wellness living and have spent many years learning about the science of the body, aging, and nutrition, and researching companies and products that provide the best technology and value for the masses. Water is an absolute necessity for the body to function properly. The chemistry of the water molecule is extremely interesting to say the least, but it leads to many different variables that could lead to water products that aren\'t optimized for utilization in the human body. Life Ionizers uses an array of the latest advanced technology to provide products that produce water that I find to be the most hydrating in the world. I am proud to be an owner of a Life Ionizer and look forward to a long life of ionized water to support my best health! Thank you!"'
    },
    {
      id: 'wCEfFA',
      name: 'Ellie Liggett',
      title: 'Satisfied Customer',
      image: 'https://lifeionizers.com/cdn/shop/files/EllieLiggett.jpg?v=1741905553&width=400',
      quote: '"I think that drinking it throughout the day is central…"',
      fullTestimonial: '"I don\'t own a \'Life ionizer but have tasted a friends ionized water many times;sometimes he brings me some, because he knows I love the fresh spring water taste of it. I think that drinking it throughout the day is central to keeping my body PH alkalinized. I know that an alkaline body is resistant to bacteria, virus, fungal and parasitic items that can be lurking in the nose, stomach or intestines. Feeling better after drinking it and avoiding all of the toxic material in tap water is very important to me. I\'d rather drink this than ice tea or soda because it tastes so good and its so healthy for my body. I know that would be true for you too. Buy one today if you can or if you can\'t, get a good friend to bring you some!"'
    },
    {
      id: 'b6AcMn',
      name: 'Howard & Verna Campbell',
      title: 'Satisfied Customer',
      image: 'https://lifeionizers.com/cdn/shop/files/HowardVernaCampbell.jpg?v=1741905605&width=400',
      quote: '"Alkaline ionized water makes traveling a lot better for both of us…"',
      fullTestimonial: '"Hello, My wife and I have had our LIFE IONIZER 9000 for about two years, we have used it faithfully and find that when we travel my wife\'s legs and feet do not swell as they did before. Makes traveling a lot better for both of us."'
    },
    {
      id: 'DKrHgf',
      name: 'Hugo Gumbs',
      title: 'Satisfied Customer',
      image: 'https://lifeionizers.com/cdn/shop/files/HugoGumbs.jpg?v=1741905626&width=400',
      quote: '"When family or friends visit my home I excitedly promote the ionized water…"',
      fullTestimonial: '"n March 2012, I purchased the Life Ionizer 9100 Machine, and I am greatly satisfied with its quality of water. When family or friends visit my home I excitedly promote the ionize water and offer them a small bottle for them to take home for their drinking pleasure. Moreover, I am drinking more water now from my Life Ionizer 9100 Machine than I have ever drank in my previous 65 years of living. I have such a peace of mind drinking the ionize water, knowing that I am putting the best quality water in my body. I wake up in the morning to two full glasses within the first half hour of my daily routine. I highly recommend the Life Ionizer 9100 Machine. Life is precious and you deserve to drink the best water for a healthier you."'
    },
    {
      id: 'A3AR48',
      name: 'Jimi Dorsey',
      title: 'Satisfied Customer',
      image: 'https://lifeionizers.com/cdn/shop/files/JimDorsey.jpg?v=1741905721&width=400',
      quote: '"Unbelievable, wonderful and fantastic are the best words I can say…"',
      fullTestimonial: '"Unbelievable, wonderful and fantastic are the best words I can say about my Life Ionizer machine. I\'ve had my machine over 4 years now and I feel great. Not only does it make me feel good but it make my drinking water taste wonderful. You must try it."'
    },
    {
      id: 'YL8J3W',
      name: 'Katie Johnson',
      title: 'Satisfied Customer',
      image: 'https://lifeionizers.com/cdn/shop/files/KatieJohnson.jpg?v=1741905782&width=400',
      quote: '"Everyone should have one of these machines…"',
      fullTestimonial: '"I am so happy to finally have my own Life Ionizer! My friend from Hawaii has one and I fell in love with it while I was there visiting. I compared several different brands of similar units and found that the Life Ionizer unit was every bit as good, if not better than the others and for a lot better price. I love my new ionized water and look forward to keeping my body\'s ph at a good healthy level. Everyone should have one of these machines!"'
    },
    {
      id: 'XL4JGG',
      name: 'Kimberly Morrison',
      title: 'Satisfied Customer',
      image: 'https://lifeionizers.com/cdn/shop/files/KimberlyMorrrison.jpg?v=1741906714&width=400',
      quote: '"I would recommend this to anyone who is trying alkaline water…"',
      fullTestimonial: '"Hi I was pleased to give a testimony about the Picture of Life alkaline water maker. I Love the product so much I purchased one for my son after using it for just 6 months . the water is soft and crisp and clear and it so convenient to use. I have notice a difference in how I feel over all and my joints are less achy after my walks and workouts. I feel completely hydrated. My elimination has improved as well. I would recommend this to anyone who is trying alkaline water for the first time and need to see a difference it can make. I no longer buy bottle water . I live in Michigan and our water is good , but now my drinking water is GREAT"'
    },
    {
      id: 'f9Kwjp',
      name: 'Mel Garratt',
      title: 'Satisfied Customer',
      image: 'https://lifeionizers.com/cdn/shop/files/MelGarratt.jpg?v=1741906714&width=400',
      quote: '"We only drink ionized water in everything like tea, coffee, etc…"',
      fullTestimonial: '"My name is Mel Garratt. I am 73 years old and have been using a Life 7500 ionizer for about 4 years steady. We only drink ionized water in everything like tea, coffee, scotch etc. I feel great and I would bet that my pee has a higher pH than my next door neighbor on his best day. "'
    },
    {
      id: 'y6HbgN',
      name: 'Michelle & Jarrett Skidmore',
      title: 'Satisfied Customer',
      image: 'https://lifeionizers.com/cdn/shop/files/MichelleJarettSkidmore.jpg?v=1741906714&width=400',
      quote: '"My husband and I have reaped the rewards of drinking the alkaline water…"',
      fullTestimonial: '"My husband and I have reaped the rewards of drinking the alkaline water from our Life Ionizer pitcher! We both have had more energy, mental clarity and we love the fresh taste as a bonus! Thanks for a great product!"'
    },
    {
      id: 'NrAyd4',
      name: 'Blake Dewberry',
      title: 'Satisfied Customer',
      image: 'https://lifeionizers.com/cdn/shop/files/BlakeDewberry.jpg?v=1741906714&width=400',
      quote: '"I highly recommend Life Ionizer for your overall well being…"',
      fullTestimonial: '"Hello, I love the taste and the way I am feeling since I bought my 7700 Life Ionizer! I wake up feeling refreshed. People have really noticed a difference in my appearance as well. I totally am thankful I bought the unit and recommend it to my friends daily. Thank you for the great product!"'
    },
    {
      id: 'qhcf7q',
      name: 'Richard R.',
      title: 'Satisfied Customer',
      image: 'https://lifeionizers.com/cdn/shop/files/RichardR.jpg?v=1741906714&width=400',
      quote: '"I have lost 21 pounds so far and have a ways to go…"',
      fullTestimonial: '"I have been using my water ionizer together with my daily raw juicing. I have lost 21 pounds so far and have a ways to go. I drink 16 ounces of ph 8 water first thing in the morning and it gets me moving quicker. I love my water ionizer and don\'t know how I spent all those years drinking nasty tap water. Thank you for making such a great product!"'
    },
    {
      id: 'wkFAc3',
      name: 'Earlene Coats',
      title: 'Satisfied Customer',
      image: 'https://lifeionizers.com/cdn/shop/files/EarleneCoats.jpg?v=1741906714&width=400',
      quote: '"I love it! Several of my co-workers have started drinking the Alkaline water…"',
      fullTestimonial: '"My husband brought it home a few weeks ago, so I could use it in my office. I love it. Several of my co-workers have started drinking the Alkaline water. We all seem to have more energy and feel better. For me, I sleep much better now that I have been drinking it for several weeks and my coffee taste so much better, – the bitter taste is gone."'
    },
    {
      id: '93EM38',
      name: 'EA Von Bergen',
      title: 'Satisfied Customer',
      image: 'https://lifeionizers.com/cdn/shop/files/EAVonBergon.jpg?v=1741906714&width=400',
      quote: '"I wouldn\'t recommend this company if I didn\'t feel that they were the best…"',
      fullTestimonial: '"I have bought 4 of the 9100\'s because I believe they represent the best value in the industry and of course I have kept one for myself. Others who have bought from competitors have had some problems, but so far, in 2 1/2 years I have not seen any problems arise. I think the salesman who insisted on the pre-filter on these units for this hard water area was spot on. I wouldn\'t recommend this company or support group if I didn\'t feel that they were the best."'
    },
    {
      id: 'LnNFPm',
      name: 'Mark & Angi Schreiber',
      title: 'Satisfied Customer',
      image: 'https://lifeionizers.com/cdn/shop/files/MarkAngiSchreiber.jpg?v=1741906714&width=400',
      quote: '"We are very happy and satisfied with our Life water ionizer…"',
      fullTestimonial: '"We are very happy and satisfied with our Life Water System! I have a chlorine allergy and can detect the minutest amount in tap water, but our water is clean and tastes wonderful thanks to our Life water system. I also picked up a bacterial infection from our city water system prior to installing the Life machine, but now I am confident that no bacteria is present in our water anymore, making me feel much safer. I clean using the acidic water setting and water my plants using the alkaline water settings. We are extremely satisfied that the money we spent has improved our overall health and cleared up my chlorine problems. I suggest it to all my friends and my daughter comes over just to fill her water jugs (thanks Mom!). "'
    },
    {
      id: 'NtDejE',
      name: 'Sheila',
      title: 'Satisfied Customer',
      image: 'https://lifeionizers.com/cdn/shop/files/Sheila.jpg?v=1741906714&width=400',
      quote: '"I had been researching water ionizers for approximately three years…"',
      fullTestimonial: '"I love my Life Iionizer!!!! My first introduction to alkaline water was about four years ago when I attended a presentation given by Enagic for Kangen Water. While the presentation was impressive, the price was extremely high, and I was not convinced that this was the only machine on the market for the production of alkaline water. So, I started researching. My son (who was 8 at the time) and I had been researching water ionizers for approximately three years. We analyzed the science and technology of all the machines and Life Ionizer topped them all for us. We purchased our machine in June of 2012 and never looked back. My husband, my son, my parents are all drinking and reaping the benefits of alkaline water. We are very happy with our investment. Our bodies feel better and the taste is super clean and fresh. I am able to grow my wheatgrass and sprouts at home with ease and peace of mind that my harvest will be organically grown with alkaline water."'
    },
    {
      id: '64WGBD',
      name: 'Carey Hairston',
      title: 'Satisfied Customer',
      image: 'https://lifeionizers.com/cdn/shop/files/CareyHairston.jpg?v=1741906714&width=400',
      quote: '"I can\'t live without this water! It makes me feel so good…"',
      fullTestimonial: '"I can\'t live without this water! It makes me feel so good. I tell everyone I know. It\'s incredible. Thank you LIFE Ionizers!"'
    },
    {
      id: 'yNyfPe',
      name: 'Laura P.',
      title: 'Satisfied Customer',
      image: 'https://lifeionizers.com/cdn/shop/files/LauraP.jpg?v=1741906714&width=400',
      quote: '"It also is the most delicious water I\'ve ever tasted…"',
      fullTestimonial: '"I love my Life water. It gives me lots of energy so I can keep up with my grand-kids! It also is the most delicious water I\'ve ever tasted. Thank You for making a great product!"'
    },
    {
      id: 'BxJt4m',
      name: 'Ruth Willard',
      title: 'Satisfied Customer',
      image: 'https://lifeionizers.com/cdn/shop/files/RuthWillard.jpg?v=1741906714&width=400',
      quote: '"I recommend Life Ionizers to anyone who is interested in feeling their best…"',
      fullTestimonial: '"My name is Ruth Willard from Nampa, Idaho. I am 73 years young and I have always been a health minded person and believe to this day how important it is for us to take good care of our bodies. With that in mind, I am delighted to be the happy owner of the Life 9200-under the counter ionizer. It is one of the highest quality systems from Life Ionizers that alkalize and ionize my water right under my kitchen sink. What a treat to be able to simply push a button on the water faucet and out comes the healthful alkaline or purified water whenever I so desire. No more having to carry heavy bottled water from the groceries to my home every week. I would recommend Life Ionizers to anyone who is interested in feeling their best and to experience greater energy for life."'
    },
    {
      id: 'QR39Az',
      name: 'Nancy & Steve Marx',
      title: 'Satisfied Customer',
      image: 'https://lifeionizers.com/cdn/shop/files/NancySteveMarx.jpg?v=1741906714&width=400',
      quote: '"We think this water helps to keep us looking and feeling young…"',
      fullTestimonial: '"I would like to say how much our whole family enjoys the water filter. My husband and I both use the alkaline water for drinking. This water really hydrates you…you can tell the difference. No matter how much tap water you drink you don\'t ever really feel quenched. I use the purified water for all my smoothies, sprouting, fermented beverages and for my granddaughter\'s tropical fish which has survived from last summer. I use the alkaline water on my house plants and hanging pots and they thrive. I use the acid water to spray on my face. My grown children come by our house several times a week to fill water jugs for their families. My husband just turned 71 in December and I will be 62 next month. We think this water helps to keep us looking and feeling young!"'
    },
    {
      id: 'BRH9fk',
      name: 'Jan Kennedy',
      title: 'Satisfied Customer',
      image: 'https://lifeionizers.com/cdn/shop/files/JanKennedy.jpg?v=1741906714&width=400',
      quote: '"I\'ve experienced a transformation in recovery…"',
      fullTestimonial: '"Hello, I enjoyed talking with you this morning. I wanted to let you and Life Ionizer know how much I am enjoying my Life Water machine. I drink Life water everyday! I just love it. My two children drink it, too. The hardest thing for us to do is to take our water on trips with us. We pack as many containers of water in ice that we can, when we travel. I purchased two machines, one for my house and one for my mother\'s house. The only thing I would change, would be if I could have purchased my machines before my father passed away last year."'
    },
    {
      id: 'NEHkjb',
      name: 'Nancy Lynam',
      title: 'Satisfied Customer',
      image: 'https://lifeionizers.com/cdn/shop/files/NancyLynam.jpg?v=1741906714&width=400',
      quote: '"This machine offers so much by comparison to others…"',
      fullTestimonial: '"I researched alkalinity due to acid reflux. For 6 years, I read all that I could…as well as looked into water ionizing machines. I found through my own efforts that tweaking my diet and drinking more water was helpful, but it didn\'t totally get rid of the reflux. I finally decided on "Life Ionizer" after much deliberation. This machine offers so much by comparison to others. I bought the best model they offer which comes with a lifetime unconditional warranty. The support of sales and technicians has been great..always responsive and available…as well as knowledgeable. I use this machine for everything! I rinse fresh produce with acidic water, and then soak it all in high ph water to rid it of pesticides, herbacides, preservatives etc. You cannot believe what the water looks like after a soak. Being a skeptic, I also compared it to my healthy well water. That water remained clear which indicated it did nothing to remove all unwanted additives. I drink at least 8 glasses of water daily. I make my morning coffee with 11.5 water. I do not have a meter to measure the ph, but I believe the ph of the coffee/water is much higher than if I made it with plain tap water. The taste is so much better. I fill two spray bottles with the water. One has acidic water, and the other high ph…aka 11.5. While my machine only makes 4.0 acidic water, I have learned to add food-grade citric acid crystals to lower it further. This water is used to clean and disinfect. I use it to clean the bathroom sinks and toilets. It tends to remove any mineral deposits. I love the idea of not using chemicals or costly cleaning products…haven\'t bought any since I own this machine! I use the 11.5 spray bottle to clean the tub and showers as it if great for quickly removing soap scum. The fiberglass units sparkle. In addition, I keep a small spray bottle of 5.5 water on the bathroom counter. I mist my face to close the pores after a shower. I also mist my shampooed hair which seems to create a really healthy shine. I brush my teeth with 11.5 water…without toothpaste at first. You can feel and hear the \'sqeaky clean\' it leaves. I have soaked a small towel in 11.5 water and applied it to a swollen ankle. Within a half hour, the swelling was radically improved. I have used it on skin issues i.e rashes, cuts, insect bites and it has been very beneficial. I cannot say enough good things about this machine. I am always finding new uses for it. The health benefits alone make the investment well worthwhile. I chose this machine over another well known brand because I felt their pricing was more in line and without a lot of middle men. I do believe this is the only company that offers an unconditional lifetime warranty!"'
    },
    {
      id: 'LafTj3',
      name: 'Tony & Marion Perrotta',
      title: 'Satisfied Customer',
      image: 'https://lifeionizers.com/cdn/shop/files/TonyMarionPerrotta.jpg?v=1741906714&width=400',
      quote: '"I highly recommend Life Ionizer for your overall well being…"',
      fullTestimonial: '"My name is Marion Perrotta. My husband Tony and I purchased a Life Ionizer 9100 2 years ago. We are both health conscious people..I am 60 and my husband is 72. We are more than pleased with our Ionizer! I use the alkaline water daily from morning til bedtime. I make the best coffee, the best rice, homemade bread, and i soak all my vegetables and cook them in alkaline water. The taste is amazing! I soak fresh fish in the alkaline water for 1 hour before cooking it comes out tasting incredibly fresh with no fishy taste whatsoever. We each drink about 6 to 8 glasses a day of the alkaline water..crave it actually and it is the best for making stock or soups or gravy. We also use it in our fresh fruit smoothies the taste of the fruit is fresh picked . The acid water I use as a household disinfectant and as a facial rinse at night before bed. Any burns or bites are quickly soothed and healed with this water. I have to say that the Life Ionizer with it\'s amazing filter system and easy use is the best appliance we have ever purchased. Daily use of this water keeps us hydrated and healthy..and keeps our weight down.. a definite bonus!!!"'
    },
    {
      id: 'bcmtdb',
      name: 'Robert M.',
      title: 'Satisfied Customer',
      image: 'https://lifeionizers.com/cdn/shop/files/RobertM.jpg?v=1741906714&width=400',
      quote: '"Thank you Life Ionizers. We saved over $500 using alkaline water…"',
      fullTestimonial: '"We are in the 2nd year using the 7700 model( with EFT & UV light and Mesh) and we take the alkaline water with us wherever we go, even for longer trips(3-4 days). We didn\'t get sick in the past year, no cavity to be taken care of. Thank you Life Ionizer. We saved over 500$ using alkaline water vs bottled water. We will continue using it."'
    },
    {
      id: 'z3Tpy6',
      name: 'Ben Simon',
      title: 'Satisfied Customer',
      image: 'https://lifeionizers.com/cdn/shop/files/BenSimon.jpg?v=1741906714&width=400',
      quote: '"My family and I absolutely love the the life ionizer…"',
      fullTestimonial: '"This is Ben. I have had the life ionizer 9100 for almost a year now. My family and I absolutely love the the life ionizer and what it is doing for our family. The water quality is excellent and it is very hard for us to drink or cook with anything else. My kids are 4,6,9, and 11 years old and they can all taste the difference when we drink water anywhere else but home. We are very active and bring our water everywhere we go. Thanks!"'
    },
    {
      id: 'jyTyVf',
      name: 'Irene Maple',
      title: 'Satisfied Customer',
      image: 'https://lifeionizers.com/cdn/shop/files/IreneMaple.jpg?v=1741906714&width=400',
      quote: '"It is clearly the most advanced ionizer on the market…"',
      fullTestimonial: '"I have been enjoying the health benefits of my life Ionizer 9200 for the past 8 months. The under counter mount with stainless counter top faucet blends nicely with my kitchen decor. It is clearly the most advanced ionizer on the market backed by an unconditional lifetime warranty."'
    },
    {
      id: 'YRyTJb',
      name: 'Mary Papa',
      title: 'Satisfied Customer',
      image: 'https://lifeionizers.com/cdn/shop/files/MaryPapa.jpg?v=1741906714&width=400',
      quote: '"I have been using the alkaline water system for over 5 years…"',
      fullTestimonial: '"I have been using the alkaline water system for over 5 years and I swear by it I am an acupuncturist in Fountain Hills and I recommend to my patients to drink alkaline water as well."'
    },
    {
      id: 'AxncNF',
      name: 'LeAnne Whitaker',
      title: 'Satisfied Customer',
      image: 'https://lifeionizers.com/cdn/shop/files/LeAnneWhitaker.jpg?v=1741906714&width=400',
      quote: '"I noticed immediately that I had more energy…"',
      fullTestimonial: '"My chiropractor cousin introduced me to Life ionized water on a visit with her, and I have used this water for 3 years. I noticed immediately that I had more energy. I went to the Internet to compare different alkaline water machines and chose the Life from the comparisons I found there. Also, I have not had a dental cavity since I have started drinking alkaline water. I hope to never be without my filter again."'
    },
    {
      id: 'gKGhRr',
      name: 'B. Kaiser',
      title: 'Satisfied Customer',
      image: 'https://lifeionizers.com/cdn/shop/files/BKaiser.jpg?v=1741906714&width=400',
      quote: '"It was also much less expensive than a lot of the other brands…"',
      fullTestimonial: '"Thanks for all your help today. After a lot of research on the internet, comparing different water ionizers, I chose your model 7700. I love it! It was also MUCH less expensive than a lot of the other brands out there. Since I travel a lot, I have also ordered the Pitcher of Life, so I can continue to maintain my desired pH of water. I\'ve noticed a big difference in how much energy I have already. Thanks again!"'
    },
    {
      id: 'eTabbD',
      name: 'Sandra Simpson',
      title: 'Satisfied Customer',
      image: 'https://lifeionizers.com/cdn/shop/files/SandraSimpson.jpg?v=1741906714&width=400',
      quote: '"This machine offers so much by comparison to others…"',
      fullTestimonial: '"I am so happy with my new Life Ionizer 9100. The filtration system does a great job. The water tastes so good. It is the best drinking water. I not only use alkaline water for drinking but I use it in my cooking. Especially for cooking vegetables and making soups. I love all the health benefits for my family from drinking and using alkaline water."'
    },
    {
      id: 'Kk8iH7',
      name: 'Elmagene Dorsett',
      title: 'Satisfied Customer',
      image: 'https://lifeionizers.com/cdn/shop/files/ElmageneDorsett.jpg?v=1741906714&width=400',
      quote: '"I am 84 years old, in good health and enjoy life…"',
      fullTestimonial: '"I have been using Life Ionized water since 5/10/10 and am pleased with the results. I am 84 years old, in good health and enjoy life. Besides drinking the ionized water, I eat healthy–green smoothies, fruits, vegetables, nuts & grains. Life is good."'
    }
  ];

  const openPopup = (testimonialId) => {
    setActivePopup(testimonialId);
  };

  const closePopup = () => {
    setActivePopup(null);
  };

  return (
    <div className={styles.testimonialsSection}>
      <div className={styles.container}>
        <div className={styles.testimonialsGrid}>
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className={styles.testimonialItem}>
              <div className={styles.columnMedia}>
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className={styles.testimonialImage}
                />
              </div>
              <div className={styles.columnDescription}>
                <p className={styles.customerTitle}>{testimonial.title}</p>
                <h5 className={styles.customerName}>{testimonial.name}</h5>
                <p className={styles.customerQuote}>{testimonial.quote}</p>
              </div>
              <button 
                className={styles.popupButton}
                onClick={() => openPopup(testimonial.id)}
              >
                READ FULL TESTIMONIAL
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Popup Modal */}
      {activePopup && (
        <div className={styles.popupOverlay} onClick={closePopup}>
          <div className={styles.popupContent} onClick={(e) => e.stopPropagation()}>
            {(() => {
              const testimonial = testimonials.find(t => t.id === activePopup);
              return testimonial ? (
                <>
                  <h2 className={styles.popupTitle}>
                    {testimonial.name} | {testimonial.title}
                  </h2>
                  <div className={styles.popupText}>
                    <p>{testimonial.fullTestimonial}</p>
                  </div>
                  <button className={styles.popupClose} onClick={closePopup}>
                    Close
                  </button>
                </>
              ) : null;
            })()}
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerTestimonials;