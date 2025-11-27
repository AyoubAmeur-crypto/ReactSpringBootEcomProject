import React, { useEffect } from "react";
import Slider from "../components/Slider";
import "../comp_css/Slider.css";
import "../comp_css/Home.css";
import Atta from "../picture/Atta_and_dals.avif";
import Beauty from "../picture/Beauty_and_personal_care.avif";
import Cleaning from "../picture/Cleaning_essentials.avif";
import Home_essentials from "../picture/Home_essentials.avif";
import kids_fashion from "../picture/kids_fashion.avif";
import Kitchen_must_haves from "../picture/Kitchen_must_haves.avif";
import Laptops_and_Tablets from "../picture/Laptops_and_Tablets.avif";
import men_fashion from "../picture/men_fashion.avif";
import Oil_and_ghee from "../picture/Oil_and_ghee.avif";
import Smart_Televisions from "../picture/Smart_Televisions.avif";
import Product from "./Product.jsx";

const Home = () => {
  const categories = [
    { img: Atta, name: "Atta & Dals" },
    { img: Beauty, name: "Beauty & Personal Care" },
    { img: Cleaning, name: "Cleaning Essentials" },
    { img: Home_essentials, name: "Home Essentials" },
    { img: kids_fashion, name: "Kids Fashion" },
    { img: Kitchen_must_haves, name: "Kitchen Must Haves" },
    { img: Laptops_and_Tablets, name: "Laptops & Tablets" },
    { img: men_fashion, name: "Men Fashion" },
    { img: Oil_and_ghee, name: "Oil & Ghee" },
    { img: Smart_Televisions, name: "Smart Televisions" },
  ];

  const mainSlides = [
    "https://res.cloudinary.com/dlomtxi0t/image/upload/v1764274129/10801470_4573818_fpldjk.png",
   
  ];

  const sideSlides = [
    "https://www.jiomart.com/images/cms/aw_rbslider/slides/1691773740_Paytm_Wallet_1240x209.jpg?im=Resize=(1241,195)",
    "https://www.jiomart.com/images/cms/aw_rbslider/slides/1691435554_MobiKwik_1240x209.jpg?im=Resize=(1241,195)",
  ];

  useEffect(() => {
    document.title = "Ecommerce | Home Page";
    return () => {
      document.title = "Ecommerce App";
    };
  }, []);

  return (
    <div className="home-container">
      {/* Banner Section */}
      <div className="banner-section">
        <div className="side-banner left-banner">
          <img 
            src="https://res.cloudinary.com/dlomtxi0t/image/upload/v1764260904/Sidebar_lumx2f.png"
            alt="Side Banner"
          />
        </div>
        <div className="main-banner">
          <img src={mainSlides} alt="Main Banner" />
        </div>
        <div className="side-banner right-banner">
          <img
            src="https://res.cloudinary.com/dlomtxi0t/image/upload/v1764260904/Sidebar_lumx2f.png"

alt="Side Banner"
          />
        </div>
      </div>

      {/* Deals Banner */}
      <div className="deals-banner">
        <img
          src="https://res.cloudinary.com/dlomtxi0t/image/upload/v1764274343/Untitled-6_vic6qj.png"
          alt="Today's Deals"
        />
      </div>

      {/* Categories Section */}
     

      {/* Products Section */}
      <div className="products-section">
        <h2 className="section-title">Featured Products</h2>
        <Product />
      </div>
    </div>
  );
};

export default Home;
