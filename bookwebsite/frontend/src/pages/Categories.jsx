import React, { useState } from "react";

const categories = ["Fiction", "Science", "Self-Help", "Technology", "History"];

const Categories = ({ onCategorySelect }) => {
  const [activeCategory, setActiveCategory] = useState(null);

  const handleCategoryClick = (category) => {
    setActiveCategory(category);
    onCategorySelect(category);
  };

  return (
    <div className="text-center p-4">
      <h2 className="text-xl font-semibold mb-4">Book Categories</h2>
      <div className="flex flex-wrap justify-center gap-4">
        {categories.map((category, index) => (
          <button
            key={index}
            onClick={() => handleCategoryClick(category)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300
              ${
                activeCategory === category
                  ? "bg-blue-500 text-white shadow-lg"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Categories;
