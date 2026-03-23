import React, { useState } from "react";
import { Link } from "react-router-dom"; // ✅ Import Link

const books = [
  { id: 1, title: "The Alchemist", author: "Paulo Coelho", price: 350, genre: "Fiction", language: "English", image: "https://m.media-amazon.com/images/I/71aFt4+OTOL.jpg", description:"The Alchemist is a philosophical novel about Santiago, a young Andalusian shepherd who dreams of discovering a hidden treasure near the pyramids of Egypt..." },
  { id: 2, title: "1984", author: "George Orwell", price: 299, genre: "Fiction", language: "English", image: "https://m.media-amazon.com/images/I/71kxa1-0mfL.jpg", description:"1984 is a dystopian novel set in a totalitarian state ruled by Big Brother..." },
  { id: 3, title: "Pride and Prejudice", author: "Jane Austen", price: 399, genre: "Fiction", language: "English", image: "https://m.media-amazon.com/images/I/81aNAVOPUfL._SY522_.jpg", description:"Pride and Prejudice is a timeless romantic novel centered on Elizabeth Bennet..." },
  { id: 4, title: "The Great Gatsby", author: "F. Scott Fitzgerald", price: 450, genre: "Fiction", language: "English", image: "https://m.media-amazon.com/images/I/81af+MCATTL.jpg", description:"The Great Gatsby is a novel set in the Roaring Twenties, capturing the glamour and decay of America’s Jazz Age..." },
  { id: 5, title: "गोदान (Godaan)", author: "Munshi Premchand", price: 299, genre: "Fiction", language: "Hindi", image: "https://m.media-amazon.com/images/I/71PD8fsvUQL._SY522_.jpg", description:"Godaan is one of Munshi Premchand’s greatest Hindi novels, portraying the struggles of Indian peasants under poverty and social injustice..." },
  { id: 6, title: "Wings of Fire", author: "A. P. J. Abdul Kalam", price: 320, genre: "Biography", language: "English", image: "https://m.media-amazon.com/images/I/41t1xxDE2TL._SY445_SX342_ControlCacheEqualizer_.jpg", description:"Wings of Fire is the inspiring autobiography of Dr. A.P.J. Abdul Kalam..." },
  { id: 7, title: "रामचरितमानस (Ramcharitmanas)", author: "Tulsidas", price: 500, genre: "Poetry", language: "Hindi", image: "https://m.media-amazon.com/images/I/91y46ttZCwL._SY342_.jpg", description:"Ramcharitmanas, written by the poet-saint Tulsidas, is a revered Hindi epic narrating the life and virtues of Lord Rama..." },
  { id: 8, title: "Ikigai", author: "Héctor García & Francesc Miralles", price: 299, genre: "Self-Help", language: "English", image: "https://m.media-amazon.com/images/I/814L+vq01mL.jpg", description:"Ikigai explores the Japanese philosophy of finding one’s purpose in life..." },
  { id: 9, title: "Midnight’s Children", author: "Salman Rushdie", price: 450, genre: "Fiction", language: "English", image: "https://m.media-amazon.com/images/I/41oBObxdT2L._SY445_SX342_ControlCacheEqualizer_.jpg", description:"Midnight’s Children is a Booker Prize-winning novel by Salman Rushdie..." },
  { id: 10, title: "महाभारत (Mahabharata)", author: "Ved Vyasa", price: 650, genre: "Mythology", language: "Hindi", image: "https://m.media-amazon.com/images/I/71QLqMw+dwL._SY522_.jpg", description:"Mahabharata is one of the world’s greatest epics, attributed to the sage Vyasa..." },
];

const AllBooks = () => {
  const [price, setPrice] = useState(500);
  const [selectedGenres, setSelectedGenres] = useState([]);
  const [language, setLanguage] = useState("");
  const [filteredBooks, setFilteredBooks] = useState(books);

  // Handle genre selection
  const handleGenreChange = (genre) => {
    if (selectedGenres.includes(genre)) {
      setSelectedGenres(selectedGenres.filter((g) => g !== genre));
    } else {
      setSelectedGenres([...selectedGenres, genre]);
    }
  };

  // Filter books based on criteria
  const handleFilter = () => {
    let results = books.filter((book) => book.price <= price);
    if (selectedGenres.length > 0) {
      results = results.filter((book) => selectedGenres.includes(book.genre));
    }
    if (language) {
      results = results.filter((book) => book.language === language);
    }
    setFilteredBooks(results);
  };

  const resetFilters = () => {
    setPrice(500);
    setSelectedGenres([]);
    setLanguage("");
    setFilteredBooks(books);
  };

  // Add book to cart in localStorage
  const handleAddToCart = (book) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    // Prevent duplicates
    if (!cart.find((item) => item.id === book.id)) {
      cart.push(book);
      localStorage.setItem("cart", JSON.stringify(cart));
      alert(`${book.title} added to cart!`);
    } else {
      alert(`${book.title} is already in your cart.`);
    }
  };

  return (
    <div className="p-10 bg-yellow-50 text-gray-800 grid grid-cols-4 gap-6">
      {/* Sidebar Filters */}
      <div className="col-span-1 bg-white p-4 rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold mb-4">Refine Your Search</h2>
        <div className="space-y-2">
          {["Fiction", "Non-fiction", "Mystery", "Biography", "Self-Help", "Poetry", "Mythology"].map((genre) => (
            <label key={genre} className="block">
              <input
                type="checkbox"
                className="mr-2"
                checked={selectedGenres.includes(genre)}
                onChange={() => handleGenreChange(genre)}
              />
              {genre}
            </label>
          ))}

          <div className="mt-4">
            <label className="block font-bold">Price Range: ₹{price}</label>
            <input
              type="range"
              min="0"
              max="1000"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div className="mt-4">
            <label className="block font-bold">Language:</label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full p-2 border rounded-lg"
            >
              <option value="">All</option>
              <option>English</option>
              <option>Hindi</option>
            </select>
          </div>

          <div className="mt-4 flex gap-2">
            <button
              onClick={handleFilter}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Search
            </button>
            <button
              onClick={resetFilters}
              className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400"
            >
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* Books Grid */}
      <div className="col-span-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {filteredBooks.map((book) => (
          <div
            key={book.id}
            className="bg-white p-4 rounded-xl shadow-lg transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl flex flex-col items-center cursor-pointer"
          >
            <Link to={`/books/${book.id}`} className="w-full text-center">
              <img
                src={book.image}
                alt={book.title}
                className="w-32 h-48 object-cover rounded-lg shadow-md"
              />
              <div className="mt-4">
                <h2 className="text-lg font-bold text-black">{book.title}</h2>
                <p className="text-gray-600">by {book.author}</p>
                <p className="text-green-600 font-bold mt-2">₹{book.price}</p>
              </div>
            </Link>
            <button
              onClick={() => handleAddToCart(book)}
              className="mt-4 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllBooks;
export { books };
