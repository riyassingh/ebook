import React from "react";
import Lottie from "lottie-react";
import books from "../../assets/books.json";

const Hero = () => {
  return (
    <div className="h-screen md:h-[75vh] flex flex-col md:flex-row-reverse items-center justify-between px-6 md:px-10 relative">
      
      {/* Animation Section */}
      <div className="w-full md:w-1/2 flex justify-center mb-8 md:mb-0">
        <div className="w-full max-w-xs md:max-w-md">
          <Lottie animationData={books} loop={true} autoPlay={true} />
        </div>
      </div>

      {/* Text Section */}
      <div className="w-full md:w-1/2 flex flex-col items-center md:items-start justify-center">
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-semibold text-blue-500 text-center md:text-left mb-6">
          "From Classics to Bestsellers – <br /> Your Ultimate eBook Destination!"
        </h1>
        <div className="mt-4">
          <button className="text-blue-800 text-lg md:text-xl lg:text-2xl font-semibold border border-red-500 px-8 py-2 md:px-10 md:py-3 hover:bg-red-500 hover:text-white rounded-full">
            Discover Books
          </button>
        </div>
      </div>

    </div>
  );
};

export default Hero;






