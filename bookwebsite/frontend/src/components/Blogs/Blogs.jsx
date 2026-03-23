import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const blogs = [
  {
    id: 1,
    title: "The Magic of Storytelling",
    image: "https://i.pinimg.com/474x/d8/74/49/d874491f421830272a1a30f9f238d526.jpg",
    description: "Discover how great authors weave magic with words.",
  },
  {
    id: 2,
    title: "Top 10 Must-Read Classics",
    image: "https://i.pinimg.com/474x/ef/9f/8a/ef9f8aaa2dbeacd6ae76c77552d44812.jpg",
    description: "Explore timeless books that continue to inspire readers.",
  },
  {
    id: 3,
    title: "The Art of Writing",
    image: "https://i.pinimg.com/474x/1f/aa/8f/1faa8fa4d87cb60d2b4457cf7a504c7b.jpg",
    description: "Learn the secrets behind crafting compelling stories.",
  },
  {
    id: 4,
    title: "How to Build a Reading Habit",
    description: "Tips and tricks to develop a consistent and rewarding reading habit.",
    image: "https://i.pinimg.com/474x/26/d4/b6/26d4b68e10595ff7eeeaf0b6bc6f1787.jpg",
  },
];

const BlogCard = ({ id, title, image, description }) => (
  <motion.div
    className="bg-[#f5e6cc] rounded-lg shadow-lg w-64 h-72 overflow-hidden border border-[#d4a373] transform hover:scale-105 transition duration-300"
    whileHover={{ scale: 1.05 }}
  >
    <Link to={`/blogs/${id}`}>
      <img src={image} alt={title} className="w-full h-3/5 object-cover hover:opacity-90 transition duration-300" />
      <div className="p-3">
        <h3 className="text-base font-semibold text-[#5e412f]">{title}</h3>
        <p className="text-xs text-[#7f5539] mt-1">{description}</p>
        <p className="text-xs text-[#9c6644] font-medium mt-1 hover:underline">Read More →</p>
      </div>
    </Link>
  </motion.div>
);

export default function Blogs() {
  return (
    <motion.div className="relative flex flex-col items-center justify-center py-12 overflow-hidden">
      {/* 🔹 Blurred Background with Animation */}
      <motion.div
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://plus.unsplash.com/premium_photo-1676422355165-d809008b8342?q=80&w=1998&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
          backgroundSize: "cover",
        }}
        animate={{ filter: ["blur(5px)", "blur(15px)", "blur(5px)"] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* 🔹 Blog Content */}
      <div className="relative z-10 text-center w-full overflow-hidden">
        <h2 className="text-3xl font-bold mb-8 text-[#f5e6cc] ">📖 Book Blogs</h2>

        {/* 🔹 Scrolling Blog Cards */}
        <motion.div className="flex gap-6 whitespace-nowrap overflow-hidden" style={{ display: "flex", width: "200%" }}>
          {[...blogs, ...blogs].map((blog, index) => (
            <BlogCard key={index} {...blog} />
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}
