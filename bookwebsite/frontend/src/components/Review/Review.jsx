import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';

const reviews = [
  {
    name: "Aisha K.",
    review: "This website helped me discover amazing books I never knew existed! A must for every book lover.",
    rating: 5,
    image: "https://randomuser.me/api/portraits/women/1.jpg",
  },
  {
    name: "Rahul M.",
    review: "The personalized recommendations are spot on! My reading list keeps growing.",
    rating: 4.5,
    image: "https://randomuser.me/api/portraits/men/1.jpg",
  },
  {
    name: "Emily J.",
    review: "I love the detailed book reviews. They help me pick my next great read!",
    rating: 5,
    image: "https://randomuser.me/api/portraits/women/2.jpg",
  },
];

export default function ReaderReviews() {
  return (
    <div 
      className="bg-yellow-50 py-8 px-4 text-center relative bg-cover bg-center flex justify-center items-center min-h-[50vh]" 
      style={{ backgroundImage: "url('https://source.unsplash.com/1600x900/?books')" }}
    >
      <div className="bg-yellow-50 p-6 rounded-xl shadow-md max-w-md w-full">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">📢 What Our Readers Are Saying</h2>
        <Swiper
          modules={[Pagination]}
          spaceBetween={20}
          slidesPerView={1}
          pagination={{ clickable: true }}
          className="relative"
        >
          {reviews.map((review, index) => (
            <SwiperSlide key={index} className="bg-yellow-50 p-4 rounded-lg shadow-md flex flex-col items-center">
              <FaQuoteLeft className="text-3xl text-gray-400 mb-3" />
              <p className="text-sm text-gray-700 italic">"{review.review}"</p>
              <div className="mt-2 text-yellow-500 flex">
                {Array.from({ length: Math.floor(review.rating) }, (_, i) => (
                  <FaStar key={i} className="text-md" />
                ))}
              </div>
              <div className="flex items-center mt-3">
                <img src={review.image} alt={review.name} className="w-8 h-8 rounded-full border-2 border-yellow-300 shadow-sm mr-2" />
                <h4 className="text-gray-900 font-semibold text-md">{review.name}</h4>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
