import React from "react";
import { Heart } from "lucide-react";
import { motion } from "framer-motion";

const AuthorCard = ({ name, image }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="bg-white rounded-lg shadow-md w-48 h-72 flex flex-col overflow-hidden transition-all duration-300"
    >
      <img src={image} alt={name} className="w-full h-3/4 object-cover" />
      <div className="flex-grow flex items-center justify-center p-3 space-x-2">
        <h4 className="text-gray-900 font-semibold text-md">{name}</h4>
        <motion.div 
          animate={{ scale: [1, 1.2, 1] }} 
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <Heart className="text-red-500 w-5 h-5" />
        </motion.div>
      </div>
    </motion.div>
  );
};

export default function TopAuthors() {
  const authors = [
    { name: "Rabindranath Tagore", image: "https://i.pinimg.com/474x/31/f3/41/31f341d9151c864613726396cc253076.jpg" },
    { name: "Arundhati Roy", image: "https://i.pinimg.com/474x/01/b8/c4/01b8c4f40308ca91d5f7ca0890ba7390.jpg" },
    { name: "William Shakespeare", image: "https://i.pinimg.com/474x/bf/78/35/bf78356334174cb66a654a472b024d81.jpg" },
    { name: "Jane Austen", image: "https://i.pinimg.com/474x/c5/f7/2d/c5f72d6f70598d5f9226edd8c2bfbecf.jpg" },
    { name: "Charles Dickens", image: "https://i.pinimg.com/736x/1e/1e/b9/1e1eb9654cbeb066ebd8f1da49c0fcd3.jpg" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className="p-6 rounded-xl shadow-md text-center bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('https://i.pinimg.com/474x/9b/44/78/9b44787e3aede5e1458a5623a28d8ce8.jpg')" }}
    >
      <h2 className="text-2xl font-bold text-white mb-6">📚 Top Authors</h2>
      <div className="flex flex-wrap justify-center gap-6">
        {authors.map((author, index) => (
          <AuthorCard key={index} name={author.name} image={author.image} />
        ))}
      </div>
    </motion.div>
  );
}
