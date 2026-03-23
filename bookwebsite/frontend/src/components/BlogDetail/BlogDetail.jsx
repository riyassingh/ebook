import React from "react";
import { useParams, Link } from "react-router-dom";

const blogs = [
  {
    id: 1,
    title: "The Magic of Storytelling",
    image: "https://i.pinimg.com/474x/d8/74/49/d874491f421830272a1a30f9f238d526.jpg",
    content: "Storytelling is an ancient art that connects cultures and generations...",
    detailedDescription: `
      **The Power of Stories in Human Culture**\n
Storytelling has been an essential part of human civilization since ancient times. From cave paintings and folklore to modern-day novels and films, stories have shaped our understanding of the world. They serve as a bridge between generations, carrying wisdom, traditions, and emotions across centuries. Whether in the form of myths, fables, or historical accounts, storytelling helps societies preserve their identity and pass down lessons that remain relevant even today./n      **The Emotional Connection of Narratives**\n
      One of the most magical aspects of storytelling is its ability to evoke emotions. A well-crafted story can make people laugh, cry, feel inspired, or even change their perspective on life.\n\n
      **Storytelling as a Tool for Learning and Growth**\n
      Stories have long been used as a medium for education and personal development. They simplify complex ideas, making learning engaging and memorable.\n\n
      **The Art of Crafting a Captivating Story**\n
      A great story is not just about what is told but how it is told. Elements such as strong characters, immersive settings, conflict, and resolution create a compelling narrative that keeps audiences engaged.\n\n
      **The Everlasting Magic of Stories**\n
      Storytelling is an art that transcends time and technology. It adapts to changing mediums—from handwritten manuscripts to digital storytelling in social media and virtual reality.\n\n
    `,
  },
];

const BlogDetail = () => {
  const { id } = useParams();
  const blog = blogs.find((b) => b.id === Number(id));

  if (!blog) {
    return <div className="text-center text-red-500">Blog not found!</div>;
  }

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-lg shadow-xl mt-8 transition-all duration-300">
      {/* Title with Gradient */}
      <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text text-center">
        {blog.title}
      </h2>

      {/* Featured Image */}
      <img 
        src={blog.image} 
        alt={blog.title} 
        className="flex justify-center w-60 h-40 object-cover rounded-lg mt-4 shadow-lg transform transition duration-500 hover:scale-105"
      />

      {/* Detailed Description with Headings and Line Breaks */}
      <p className="mt-6 text-base text-gray-700 leading-relaxed whitespace-pre-line">
        {blog.detailedDescription}
      </p>

      {/* Content */}
      <p className="mt-4 text-lg font-semibold text-gray-800">
        {blog.content}
      </p>

      {/* Back to Blogs Button */}
      <div className="text-center mt-6">
        <Link to="/blogs" className="px-5 py-2 bg-blue-600 text-white rounded-lg shadow-md transition duration-300 hover:bg-blue-700">
          ← Back to Blogs
        </Link>
      </div>
    </div>
  );
};

export default BlogDetail;
