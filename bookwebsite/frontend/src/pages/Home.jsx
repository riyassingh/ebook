import React from "react";
import Hero from "../components/Home/Hero";
import Swiper from "../components/Swiper/Swiper";
import BookCard from "../components/BookCard/BookCard";
import Review from "../components/Review/Review";
import Authors from "../components/Authors/Authors";
import Blogs from "../components/Blogs/Blogs";
import FavBook from "../components/favBook/favBook";
import KeyFeatures from "../components/keyFeature/keyFeature";
const Home = () => {
  return (
    <div className="bg-yellow-50 text-gray-800 p-10">
      <Hero />
      <Swiper />
      <BookCard />
      <FavBook />
      <Authors />
      <KeyFeatures />
    
      <Blogs />
      <Review />
    </div>
  );
};

export default Home;
