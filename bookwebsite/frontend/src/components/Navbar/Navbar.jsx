import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaGripLines } from "react-icons/fa6";
import SearchBar from "../SearchBar/SearchBar";

const Navbar = () => {
  const links = [
    { title: "Home", path: "/" },
    { title: "All Books", path: "/all-books" },
    { title: "Categories", path: "/categories" },
    { title: "Cart", path: "/cart" },
    { title: "Profile", path: "/profile" },
  ];

  const [mobileNav, setMobileNav] = useState(false);

  return (
    <>
      {/* Navbar */}
      <nav className="relative z-50 flex bg-yellow-50 text-blue-500 px-4 py-2 items-center justify-between shadow-md">
        {/* Logo */}
        <div className="flex items-center">
          <img className="h-10 me-4" src="bookwebsite/logo.png" alt="logo" />
          <h1 className="text-xl md:text-2xl font-semibold">FlipNext</h1>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-4">
          {links.map((item, i) => (
            <Link
              to={item.path}
              className="hover:text-blue-700 transition-all duration-300 text-base md:text-lg"
              key={i}
            >
              {item.title}
            </Link>
          ))}
        </div>
      <SearchBar/>
        {/* Desktop Buttons */}
        <div className="hidden md:flex gap-4">
          <Link
            to="/LogIn"
            className="px-4 md:px-6 py-2 text-sm md:text-lg border-2 border-blue-500 text-blue-500 rounded hover:bg-blue-500 hover:text-white transition-all duration-300"
          >
            Log In
          </Link>
          <Link
            to="/SignUp"
            className="px-4 md:px-6 py-2 bg-blue-500 text-white rounded hover:bg-white hover:text-blue-500 border border-blue-500 transition-all duration-300"
          >
            Sign Up
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-black text-2xl hover:text-blue-400"
          onClick={() => setMobileNav(!mobileNav)}
        >
          <FaGripLines />
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 left-0 w-full h-full bg-blue-500 z-40 flex flex-col items-center justify-center transform ${
          mobileNav ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 ease-in-out`}
      >
        {links.map((item, i) => (
          <Link
            to={item.path}
            className="text-white text-xl font-semibold hover:text-yellow-300 mb-6 transition-all duration-300"
            key={i}
            onClick={() => setMobileNav(false)}
          >
            {item.title}
          </Link>
        ))}
        <Link
          to="/LogIn"
          className="px-6 py-2 mb-4 text-lg border-2 border-white text-white rounded hover:bg-white hover:text-blue-500 transition-all duration-300"
          onClick={() => setMobileNav(false)}
        >
          Log In
        </Link>
        <Link
          to="/SignUp"
          className="px-6 py-2 bg-white text-blue-500 rounded hover:bg-blue-500 hover:text-white border border-white transition-all duration-300"
          onClick={() => setMobileNav(false)}
        >
          Sign Up
        </Link>
        <button
          className="absolute top-6 right-6 text-white text-3xl"
          onClick={() => setMobileNav(false)}
        >
          ✕
        </button>
      </div>
    </>
  );
};

export default Navbar;



