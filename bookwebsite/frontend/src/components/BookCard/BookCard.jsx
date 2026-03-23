

// import React from "react";
// import { Swiper, SwiperSlide } from "swiper/react";
// import "swiper/css";
// import "swiper/css/navigation";
// import { Navigation } from "swiper/modules";

// const categories = [
//   { name: "Technology", bgColor: "bg-red-100", image: "https://images.unsplash.com/photo-1711185896337-ee0ca611c5de?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
//   { name: "Nature", bgColor: "bg-blue-100", image: "https://images.unsplash.com/photo-1604533983460-44d5b3c7f4bf?q=80&w=2069&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
//   { name: "Luxury", bgColor: "bg-green-100", image: "https://plus.unsplash.com/premium_photo-1723619021737-df1d775eccc8?q=80&w=2069&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
//   { name: "Cityscape", bgColor: "bg-gray-100", image: "https://images.pexels.com/photos/1741231/pexels-photo-1741231.jpeg?auto=compress&cs=tinysrgb&w=600" },
//   { name: "Art", bgColor: "bg-purple-100", image: "https://images.pexels.com/photos/10018513/pexels-photo-10018513.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" },
//   { name: "Motivation", bgColor: "bg-yellow-100", image: "/images/motivational.jpg" },
//   { name: "Food", bgColor: "bg-orange-100", image: "/images/food.jpg" },
//   { name: "Romance", bgColor: "bg-pink-100", image: "/images/romance.jpg" },
// ];

// const CategoryCard = ({ name, bgColor, image }) => (
//   <div className={`${bgColor} shadow-lg rounded-xl w-[250px] h-[200px] flex items-center justify-center transition-transform duration-300 hover:scale-105 relative`}>
//     <img src={image} alt={name} className="w-full h-full object-cover rounded-xl" />
//     {/* Overlay for category name */}
//     <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300 rounded-xl">
//       <span className="text-white text-lg font-semibold">{name}</span>
//     </div>
//   </div>
// );

// const App = () => {
//   return (
//     <div className="p-5">
//       <Swiper
//         spaceBetween={20}
//         slidesPerView={4}
//         navigation={true}
//         modules={[Navigation]}
//         className="w-full"
//       >
//         {categories.map((category, index) => (
//           <SwiperSlide key={index} className="flex justify-center">
//             <CategoryCard {...category} />
//           </SwiperSlide>
//         ))}
//       </Swiper>
//     </div>
//   );
// };

// export default App;
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";

const categories = [
  { name: "Technology", bgColor: "bg-red-100", image: "https://images.unsplash.com/photo-1711185896337-ee0ca611c5de?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { name: "Nature", bgColor: "bg-blue-100", image: "https://images.unsplash.com/photo-1604533983460-44d5b3c7f4bf?q=80&w=2069&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { name: "Luxury", bgColor: "bg-green-100", image: "https://plus.unsplash.com/premium_photo-1723619021737-df1d775eccc8?q=80&w=2069&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { name: "Cityscape", bgColor: "bg-gray-100", image: "https://images.pexels.com/photos/1741231/pexels-photo-1741231.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { name: "Art", bgColor: "bg-purple-100", image: "https://images.pexels.com/photos/10018513/pexels-photo-10018513.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" },
  { name: "Motivation", bgColor: "bg-yellow-100", image: "/images/motivational.jpg" },
  { name: "Food", bgColor: "bg-orange-100", image: "/images/food.jpg" },
  { name: "Romance", bgColor: "bg-pink-100", image: "/images/romance.jpg" },
];

const CategoryCard = ({ name, bgColor, image }) => (
  <div className={`${bgColor} shadow-lg rounded-xl w-[250px] h-[200px] flex items-center justify-center transition-transform duration-300 hover:scale-105 relative`}>
    <img src={image} alt={name} className="w-full h-full object-cover rounded-xl" />
    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300 rounded-xl">
      <span className="text-white text-lg font-semibold">{name}</span>
    </div>
  </div>
);

const Caption = () => (
   <div className="mt-2 mb-2 pl-20 ">
    <h1 className="text-4xl font-bold text-green-600 mb-2">Unlock a World of Knowledge — One Page at a Time</h1>
    <p className="text-lg text-gray-500 pl-20">Explore captivating stories, insightful guides, and endless learning opportunities.</p>
  </div>
);

const App = () => {
  return (
    <div className="p-5">
      <Swiper
        spaceBetween={20}
        slidesPerView={4}
        navigation={true}
        modules={[Navigation]}
        className="w-full"
      >
        {categories.map((category, index) => (
          <SwiperSlide key={index} className="flex justify-center">
            <CategoryCard {...category} />
          </SwiperSlide>
        ))}
      </Swiper>
      <Caption />
    </div>
  );
};

export default App;


















