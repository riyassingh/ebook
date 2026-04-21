import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { books } from "./AllBooks"; // 🔥 IMPORTANT (same data as AllBooks)

const Search = () => {
  const [results, setResults] = useState([]);

  // 🔥 get query from URL
  const query = new URLSearchParams(useLocation().search).get("q");

  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }

    // 🔥 filter books based on search
    const filtered = books.filter((book) =>
      book.title.toLowerCase().includes(query.toLowerCase().trim())
    );

    setResults(filtered);
  }, [query]);

  return (
    <div className="p-6 bg-yellow-50 min-h-screen">
      
      {/* Heading */}
      <h2 className="text-2xl font-bold mb-6">
        Results for:{" "}
        <span className="text-blue-600">{query}</span>
      </h2>

      {/* ❌ No results */}
      {results.length === 0 ? (
        <p className="text-gray-600">No books found</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          
          {/* ✅ Show books */}
          {results.map((book) => (
            <div
              key={book.id}
              className="bg-white p-4 rounded-xl shadow-lg hover:scale-105 transition"
            >
              <img
                src={book.image}
                alt={book.title}
                className="h-40 mx-auto mb-3"
              />

              <h3 className="font-bold text-lg text-center">
                {book.title}
              </h3>

              <p className="text-gray-600 text-center">
                {book.author}
              </p>

              <p className="text-green-600 font-bold text-center mt-2">
                ₹{book.price}
              </p>
            </div>
          ))}

        </div>
      )}
    </div>
  );
};

export default Search;