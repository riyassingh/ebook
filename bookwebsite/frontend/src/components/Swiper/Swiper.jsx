import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';


// import required modules
import { Navigation, Pagination, Mousewheel, Keyboard } from 'swiper/modules';

export default function App() {
  // Array to store image URLs
  const images = [
    'https://www.bookswagon.com/bannerimages/2_inr.jpg?v=3.6',
    'https://www.bookswagon.com/bannerimages/2_inr.jpg?v=3.6',
    'https://www.bookswagon.com/bannerimages/2_inr.jpg?v=3.6',
];

  return (
    <>
      <Swiper
        cssMode={true}
        navigation={true}
        pagination={true}
        mousewheel={true}
        keyboard={true}
        modules={[Navigation, Pagination, Mousewheel, Keyboard]}
        className="mySwiper"
      >
        {images.map((imageSrc, index) => (
          <SwiperSlide key={index}>
            <img src={imageSrc} alt={`Slide ${index + 1}`} style={{ width: '100%', height: 'auto' }} />
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
}

