import React from "react";
import { useParams, Link } from "react-router-dom";
import { books } from "./AllBooks"; // ✅ import book list

const BookDetails = () => {
  const { id } = useParams();
  const book = books.find((b) => b.id === parseInt(id));

  if (!book) {
    return (
      <div className="p-10 text-center">
        <h2 className="text-2xl font-bold text-red-600">Book not found</h2>
        <Link
          to="/all-books"
          className="mt-4 inline-block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Back to Books
        </Link>
      </div>
    );
  }

  // ✅ Add to Cart function
  const handleAddToCart = () => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const exists = cart.find((item) => item.id === book.id);

    if (!exists) {
      cart.push(book);
      localStorage.setItem("cart", JSON.stringify(cart));
      alert(`${book.title} has been added to your cart ✅`);
    } else {
      alert(`${book.title} is already in your cart 🛒`);
    }
  };

  return (
    <div className="p-10 flex flex-col md:flex-row gap-8 bg-yellow-50 min-h-screen">
      {/* Book Image */}
      <img
        src={book.image}
        alt={book.title}
        className="w-60 h-80 object-cover rounded-lg shadow-xl"
      />

      {/* Book Info */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">{book.title}</h1>
        <p className="text-lg text-gray-700 mt-2">by {book.author}</p>
        <p className="mt-4 text-green-600 font-bold text-xl">₹{book.price}</p>
        <p className="mt-4 text-gray-600">
          <b>Genre:</b> {book.genre}
        </p>
        <p className="text-gray-600">
          <b>Language:</b> {book.language}
        </p>

        {/* ✅ Show description */}
        <p className="mt-6 text-gray-700 leading-relaxed">
          📖 {book.description}
        </p>

        {/* Buttons */}
        <div className="mt-6 flex gap-4">
          <button
            onClick={handleAddToCart}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Add to Cart
          </button>
          <button className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
            Buy Now
          </button>
          <Link
            to="/all-books"
            className="px-6 py-2 bg-gray-300 rounded-lg hover:bg-gray-400"
          >
            Back to Books
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
