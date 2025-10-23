"use client";
import { useState } from "react";
import { FaChevronDown, FaChevronRight, FaRegUser } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";
import Image from "next/image";
import Link from 'next/link';
import styles from "@/styles/Header1.module.css";
import SearchHeader from "./SearchHeader";

const Navbar = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [activeSubItem, setActiveSubItem] = useState("Ionizer MXL Series");

  const waterSystemData = [
    {
      name: "Ionizer MXL Series",
      icon: "https://lifeionizers.com/cdn/shop/collections/mxl-15-uc-front_e0570fc2-77ed-4119-89ae-b63f5aa37e4a.jpg?v=1742078424&width=60",
      products: [
        { name: "Life Water Ionizer Core MXL-5", image: "https://lifeionizers.com/cdn/shop/files/MXL-5_02.png?crop=center&height=300&v=1741812519&width=300", link: "/products/life-water-ionizer-mxl-5" },
        { name: "Life Water Ionizer Elevate MXL-7", image: "https://lifeionizers.com/cdn/shop/files/MXL-7_02.png?crop=center&height=300&v=1741639916&width=300", link: "/products/life-water-ionizer-mxl-7" },
        { name: "Life Water Ionizer Supreme MXL-9", image: "https://lifeionizers.com/cdn/shop/files/MXL-9_02.png?crop=center&height=300&v=1741812898&width=300", link: "/products/life-ionizer-mxl-9" },
        { name: "Life Water Ionizer Omega MXL-11", image: "https://lifeionizers.com/cdn/shop/files/MXL-11_02.png?crop=center&height=300&v=1741812957&width=300", link: "/products/life-ionizer-mxl-11" },
        { name: "Life Water Ionizer Titan MXL-13", image: "https://lifeionizers.com/cdn/shop/files/MXL-13_02.png?crop=center&height=300&v=1741709229&width=300", link: "/products/life-ionizer-mxl-13" },
        { name: "Life Water Ionizer Apex MXL-15", image: "https://lifeionizers.com/cdn/shop/files/MXL-15_Undercounter.png?crop=center&height=300&v=1741812375&width=300", link: "/products/life-ionizer-mxl-15-undercounter" },
      ],
      link: "/collections/life-water-ionizer-mxl-series"
    },
    {
      name: "Whole Home System",
      icon: "https://lifeionizers.com/cdn/shop/collections/Double-Dolphin-Whole-Home-Filtration.jpg?v=1741207016&width=60",
      products: [
        { name: "3-Stage Whole House System", image: "https://lifeionizers.com/cdn/shop/files/Champion_3-Stage_Whole_House_System.png?crop=center&height=300&v=1742934244&width=300", link: "/products/champion-3-stage-whole-house-system" },
        { name: "Dolphin Well Water Solution", image: "https://lifeionizers.com/cdn/shop/files/The_Dolphin_Fluoride_Filter.png?crop=center&height=300&v=1749687636&width=300", link: "/products/the-dolphin-well-water-solution" },
        { name: "Salt-Free Dolphin Whole Home", image: "https://lifeionizers.com/cdn/shop/files/Salt-Free_Dolphin_Whole_Home_Filtration_Set.png?crop=center&height=300&v=1742078656&width=300", link: "/products/salt-free-dolphin-whole-home-filtration-set" },
        { name: "Dolphin VOC Filter", image: "https://lifeionizers.com/cdn/shop/files/The_Dolphin_Fluoride_Filter.png?crop=center&height=300&v=1749687636&width=300", link: "/products/the-dolphin-voc-filter" },
        { name: "Anti-Scale Whole Home System", image: "https://lifeionizers.com/cdn/shop/files/Whole-Home-Triple-Filtration-System.jpg?crop=center&height=300&v=1729123108&width=300", link: "/products/life%E2%84%A2-whole-home-anti-scale-system" },
        { name: "Chlorine Reduction Whole Home System", image: "", link: "/search" },
        { name: "Whole House System - Guardian XXL", image: "https://lifeionizers.com/cdn/shop/files/The_Dolphin_Fluoride_Filter_1.png?crop=center&height=300&v=1760537310&width=300", link: "/products/whole-house-system-guardian-xxl" },
      ],
      link: "/collections/ionizer-whole-home-systems"
    },
    {
      name: "Life Ionizers",
      icon: "https://lifeionizers.com/cdn/shop/collections/hydrogen_water_machine_and_whole_house_filter.webp?v=1742078462&width=60",
      products: [
        { name: "MXL-5 with Whole House Filter", image: "https://lifeionizers.com/cdn/shop/files/MXL-5_Under_Counter_Champion_3-Stage_Whole_House_Filter_01.png?crop=center&height=300&v=1741811566&width=300", link: "/products/mxl-5-under-counter-3-stage-house-filter" },
        { name: "MXL-11 with Double Dolphin House Filter", image: "", link: "/" },
        { name: "MXL-11 & Single Dolphin House Filter", image: "https://lifeionizers.com/cdn/shop/files/MXL-11_Under-Counter_Single_Dolphin_Whole_House_Water_Filter_01.png?crop=center&height=300&v=1741811468&width=300", link: "/products/mxl-11-under-counter-ionizer-single-dolphin-house-filter" },
        { name: "MXL-9 & Single Dolphin House Filter", image: "https://lifeionizers.com/cdn/shop/files/MXL-9_Under-Counter_Single_Dolphin_Whole_House_Water_Filter_01.png?crop=center&height=300&v=1741811514&width=300", link: "/products/mxl-9-under-counter-water-ionizer-dolphin-whole-house-filter" },
      ],
      link: "/collections/life-ionizer"
    },
    {
      name: "Commerical Water Ionizers",
      icon: "https://lifeionizers.com/cdn/shop/collections/LC-30Front.jpg?v=1741188972&width=60",
      products: [
        { name: "Life Ionizer LC-11", image: "https://lifeionizers.com/cdn/shop/files/Life_Ionizer_LC-11_Alkaline_Water_Ionizer_02.png?crop=center&height=300&v=1737166172&width=300", link: "/products/life-ionizer-lc-11" },
        { name: "Life Ionizers LC-13", image: "https://lifeionizers.com/cdn/shop/files/Life_Ionizer_LC-13_Alkaline_Water_Ionizer_02.png?crop=center&height=300&v=1737166150&width=300", link: "/products/life-ionizers-lc-13" },
        { name: "Life Ionizer LC-30", image: "https://lifeionizers.com/cdn/shop/files/Life_Ionizer_LC-30_Alkaline_Water_Ionizer_01.png?crop=center&height=300&v=1737166077&width=300", link: "/products/life-ionizer-lc-30" },
        { name: "Life Ionizer LC-60", image: "https://lifeionizers.com/cdn/shop/files/LC_60_Water_Ionizer_01.png?crop=center&height=300&v=1737165985&width=300", link: "/products/life-ionizer-lc-60-water-ionizer" },
        { name: "Life Ionizer LC-90", image: "https://lifeionizers.com/cdn/shop/files/LC_90_Water_Ionizer_01.png?crop=center&height=300&v=1737165636&width=300", link: "/products/life-ionizer-lc-90-water-ionizer" },
      ],
      link: "/collections/commerical-water-ionizers"
    },
  ];
  
  const filterData = [
    {
      name: "M/MX/MXL Filter",
      icon: "https://lifeionizers.com/cdn/shop/collections/MX_MXL_Filter1.jpg?v=1741206900&width=60",
      items: [
        { name: "MXL Internal Replacement Filter 1", link: "/products/life-mxl-internal-replacement-filter" },
        { name: "MXL Internal Replacement Filter 2", link: "/products/mxl-internal-replacement-filter" },
        { name: "Ionizers MX Next Gen Filter 1", link: "/products/life-ionizers-mx-next-gen-x-filter-2017" },
        { name: "Ionizers MX Next Gen Filter 2", link: "/search" },
      ],
      link: "/collections/life-ionizer-m-mx-mxl-series"
    },
    {
      name: "7500/7600/8000 Filters",
      icon: "https://lifeionizers.com/cdn/shop/collections/7500-Replacement-1.jpg?v=1741206942&width=60",
      items: [
        { name: "Life 7500-8100 Filter 1", link: "/products/life-7500-8100-filter" },
        { name: "Life 7500-8100 Filter 2", link: "/products/life-7500-7600-8000-8100-filter" },
        { name: "Citric Acidic Cleaner 7500-8100", link: "/products/life-7500-8100-citric-acidic-cleaner-system" },
      ],
      link: "/collections/ionizer-7500-7600-8000-filter-series"
    },
    {
      name: "Ionizer 7700/9000 Filters",
      icon: "https://lifeionizers.com/cdn/shop/collections/7700-9100-Filter2_1.jpg?v=1741206868&width=60",
      items: [
        { name: "Life 7700-9200 Filter 1", link: "/products/life-7700-9000-9100-9200-filter" },
        { name: "Life 7700-9200 Filter 2", link: "/products/life-7700-9200-filter" },
        { name: "Citric Acidic Cleaner 7700-9200", link: "/products/citric-acidic-cleaner-system-7700-9200" },
      ],
      link: "/collections/ionizer-7700-9000-next-gen-filter-series"
    },
    {
      name: "Accessories",
      icon: "https://lifeionizers.com/cdn/shop/collections/Life-Hydrocare-HC-44.jpg?v=1729132857&width=60",
      items: [], // No sub-items listed, just a link to collection
      link: "/collections/other-accessories"
    },
    {
      name: "Reverse Osmosis System",
      icon: "https://lifeionizers.com/cdn/shop/collections/ro_system_with_faucet_and_inline_post_mineral_cartirdge_2.jpg?v=1729132489&width=60",
      items: [], // No sub-items listed, just a link to collection
      link: "/collections/reverse-osmosis-system"
    },
  ];
  

  const navItems = [
    { id: 1, name: "Home", link: "/" },
    { id: 2, name: "Water Systems", dropdown: "mega", link: "/collections/life-ionizer" },
    { id: 3, name: "Ionizer Filters", dropdown: "filterMega", link: "#" },
    { id: 4, name: "Comparison", dropdown: [
      { name: "Compare Life Ionizers, Enagic® & Ionways/Jupiter", link: "/compare-life-ionizers-enagic-ionways-jupiter" },
      { name: "Life Ionizers vs Top Brands", link: "/life-ionizer-vs-other-top-brand-water-ionizers" },
      { name: "Life vs Kangen", link: "/life-ionizers-vs-kangen" },
      { name: "Comparision Videos", link: "/ionizer-comparison-video" }
    ], link: "/comparison" },
    { id: 5, name: "Learn", dropdown: [
      { name: "Videos", link: "/videos" },
      { name: "Blog", link: "/blogs/news" },
      { name: "Studies", link: "/" },
      { name: "Support", link: "/support" },
      { name: "Free Water Report", link: "/free-water-report" }
    ], link: "#" },
    { id: 6, name: "Testimonials", dropdown: [
      { name: "Satisfied Customers", link: "/satisfied-customer-reviews" },
      { name: "Health Care Professionals", link: "/health-care-reviews" },
      { name: "Actors & Musician", link: "/actors-musician-reviews" },
      { name: "Professional Athletes", link: "/athlete-reviews" }
    ], link: "/testimonials" },
    { id: 7, name: "Finance", link: "/finance" },
    { id: 8, name: "About Us", dropdown: [
      { name: "Contact", link: "/contact" }
    ], link: "/about" },
    { id: 9, name: "Support", dropdown: [
      { name: "Faq", link: "/faq" },
      { name: "Glossary", link: "/glossary" },
      { name: "Certification", link: "/certification" },
      { name: "Our Company", link: "/our-company" },
      { name: "Water FACTS", link: "/water-facts" },
      { name: "Business Opportunities", link: "/business-opportunities" }
    ], link: "/support" },
  ];
  
  return (
    <header>
  
      <nav className={styles.mainNav}>
        
        <div className={`header__logo logo flex js-closes-menu ${styles.header__logo}`}>
          <h1 className={`logo__h1 m-0 ${styles.logo__h1}`}>
            <Link className={`logo__link inline-block ${styles.logo__link}`} href="/">
              <span className="flex" style={{maxWidth: '300px'}}>
                <img src="//lifeionizers.com/cdn/shop/files/Ionizer_Logo.png?v=1729125043&width=300" style={{objectPosition: '50.0% 50.0%'}} loading="eager" width="300" height="42" alt="Life Ionizer"/>
              </span>
            </Link>
          </h1>
        </div>

        <div className={styles.searchBar}>
          <SearchHeader />
        </div>
  
        <div className={styles.icons}>
          <Link href="/account/login" className={styles.icon}>
            <FaRegUser />
          </Link>
          <Link href="/cart" className={styles.icon}>
            <IoCartOutline size={24} />
          </Link>
        </div>
      </nav>
  
      <ul className={styles.menu}>
        {navItems.slice(0, 3).map((item) => (
          <li
            key={item.id}
            onMouseEnter={() => setActiveDropdown(item.id)}
            onMouseLeave={() => setActiveDropdown(null)}
            className={styles.first}
          >
            <Link href={item.link}>
              <span>
                {item.name} {item.dropdown && <FaChevronDown className={styles.downIcon} />}
              </span>
            </Link>
  
            {item.name === "Water Systems" && activeDropdown === item.id && (
              <div className={styles.megaDropdown}>
                <div className={styles.leftPanel}>
                  {waterSystemData.map((sub) => (
                    <Link
                      href={sub.link}
                      key={sub.name}
                      className={`${styles.leftItem} ${activeSubItem === sub.name ? styles.active : ""}`}
                      onMouseEnter={() => setActiveSubItem(sub.name)}
                    >
                      {sub.icon && <Image src={sub.icon} alt={sub.name} width={30} height={30} />}
                      <span>{sub.name}</span>
                      <FaChevronRight className={styles.rightArrow} />
                    </Link>
                  ))}
                </div>
  
                <div className={styles.rightPanel}>
                  {waterSystemData
                    .find((s) => s.name === activeSubItem)
                    ?.products.map((prod) => (
                      <Link key={prod.name} href={prod.link} className={styles.productCard}>
                        {prod.image&&<Image src={prod.image} alt={prod.name} width={120} height={120} />}
                        <p>{prod.name}</p>
                      </Link>
                    ))}
                </div>
              </div>
            )}
  
            {item.name === "Ionizer Filters" && activeDropdown === item.id && (
              <div className={styles.filterMegaDropdown}>
                {filterData.map((filter) => (
                  <div key={filter.name} className={styles.filterColumn}>
                    <Link href={filter.link} className={styles.filterHeader}>
                      <Image src={filter.icon} alt={filter.name} width={40} height={40} />
                      <h4>{filter.name}</h4>
                    </Link>
                    <hr />
                    <ul>
                      {filter.items.map((filterItem) => (
                        <li key={filterItem.name}>
                          <Link href={filterItem.link}>{filterItem.name}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </li>
        ))}
  
        {navItems.slice(3).map((item) => (
          <li
            key={item.id}
            onMouseEnter={() => setActiveDropdown(item.id)}
            onMouseLeave={() => setActiveDropdown(null)}
            className={styles.remainingMenuItems}
          >
            <Link href={item.link}>
              <span>
                {item.name} {item.dropdown && <FaChevronDown className={styles.downIcons} />}
              </span>
            </Link>
  
            {item.dropdown && (
              <div className={`${styles.dropdown} ${activeDropdown === item.id ? styles.show : ""}`}>
                {item.dropdown.map((sub, i) => (
                  <Link key={i} href={sub.link}>
                    {sub.name}
                  </Link>
                ))}
              </div>
            )}
          </li>
        ))}
      </ul>
    </header>
  );
  
  
  
};

export default Navbar;
