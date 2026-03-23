import React from 'react';
import { motion } from 'framer-motion';

const book = {
  image: "https://images.unsplash.com/photo-1610558495616-9ce40f904dde?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwcm9maWxlLWxpa2VkfDJ8fHxlbnwwfHx8fHw%3D",
  description: "A timeless classic about love, society, and self-discovery.",
};

const BookCard = ({ title, image }) => (
  <motion.div
    className="w-72 h-96 flex flex-col items-center"
    initial={{ opacity: 0, y: 50 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
  >
    <img 
      src={image} 
      alt={title} 
      className="w-60 h-80 object-cover rounded-lg"
    />
  </motion.div>
);

export default function FindBookSection() {
  return (
    <div className="flex items-center justify-center py-10 gap-10">
      <BookCard title={book.title} image={book.image} />

      <motion.div
        className="text-gray-900 flex flex-col justify-between h-32"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl font-bold">Find Your Favorite Book</h2>
        <p className="text-lg text-gray-700 mt-2">{book.description}</p>
      </motion.div>
    </div>
  );
}