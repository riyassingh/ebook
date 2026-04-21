import React from "react";
import Lottie from "lottie-react";
import books from "../../assets/books.json";

const Hero = () => {
  return (
    <div className="flex flex-col items-center px-6 md:px-10 py-10">
      
      {/* Top Section */}
      <div className="w-full flex flex-col md:flex-row-reverse items-center justify-between">
        
        {/* Animation */}
        <div className="w-full md:w-1/2 flex justify-center mb-8 md:mb-0">
          <div className="w-full max-w-xs md:max-w-md">
            <Lottie animationData={books} loop autoPlay />
          </div>
        </div>

        {/* Text Only */}
        <div className="w-full md:w-1/2 flex flex-col items-center md:items-start">
          
          <h1 className="text-3xl md:text-5xl font-semibold text-blue-500 mb-6 text-center md:text-left">
            "From Classics to Bestsellers – Your Ultimate eBook Destination!"
          </h1>

          <p className="text-gray-600 text-center md:text-left">
            Discover thousands of books, explore new genres, and enjoy reading anytime, anywhere 📚
          </p>

        </div>
      </div>

    </div>
  );
};

export default Hero;