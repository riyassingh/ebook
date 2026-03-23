import React, { useEffect, useState } from "react";

const Cart = () => {
  const [cart, setCart] = useState([]);

  // Load cart items from localStorage when component mounts
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);
  }, []);

  // Remove item from cart
  const handleRemove = (id) => {
    const updatedCart = cart.filter((item) => item.id !== id);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  // Calculate total price
  const totalPrice = cart.reduce((acc, item) => acc + item.price, 0);

  if (cart.length === 0) {
    return (
      <div className="p-10 text-center">
        <h2 className="text-2xl font-bold text-gray-700">Your cart is empty 🛒</h2>
      </div>
    );
  }

  return (
    <div className="p-10 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Your Cart 🛒</h1>

      <div className="grid gap-6">
        {cart.map((book) => (
          <div
            key={book.id}
            className="flex items-center gap-6 bg-white p-4 rounded-lg shadow-md"
          >
            <img
              src={book.image}
              alt={book.title}
              className="w-24 h-32 object-cover rounded-md"
            />
            <div className="flex-1">
              <h2 className="text-xl font-bold">{book.title}</h2>
              <p className="text-gray-600">by {book.author}</p>
              <p className="text-green-600 font-semibold mt-2">₹{book.price}</p>
            </div>
            <button
              onClick={() => handleRemove(book.id)}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      {/* Total Section */}
      <div className="mt-8 text-right">
        <h2 className="text-2xl font-bold">Total: ₹{totalPrice}</h2>
        <button className="mt-4 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;
