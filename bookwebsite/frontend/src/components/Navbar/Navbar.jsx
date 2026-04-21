import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaGripLines } from "react-icons/fa6";
import SearchBar from "../SearchBar/SearchBar";

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const links = [
    { title: "Home", path: "/" },
    { title: "All Books", path: "/all-books" },
    { title: "Categories", path: "/categories" },
    { title: "Cart", path: "/cart" },
  ];

  const [mobileNav, setMobileNav] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  // 🔥 SEARCH FUNCTION (NEW)
  const handleSearch = (query) => {
    if (!query) return;
    navigate(`/search?q=${query}`);
  };

  // 🔥 close dropdown on outside click
  useEffect(() => {
    const handleClick = () => setShowDropdown(false);
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
    window.location.reload();
  };

  return (
    <>
      <nav className="flex bg-yellow-50 px-4 py-2 justify-between items-center shadow-md">

        {/* Logo */}
        <h1 className="text-xl font-bold">FlipNext</h1>

        {/* Links */}
        <div className="hidden md:flex gap-4">
          {links.map((item, i) => (
            <Link key={i} to={item.path}>
              {item.title}
            </Link>
          ))}
        </div>

        {/* 🔥 UPDATED HERE */}
        <SearchBar onSearch={handleSearch} />

        {/* Right side */}
        <div className="hidden md:flex gap-4 items-center">

          {!token ? (
            <>
              <Link to="/login" className="border px-4 py-2 rounded">
                Log In
              </Link>
              <Link to="/signup" className="bg-blue-500 text-white px-4 py-2 rounded">
                Sign Up
              </Link>
            </>
          ) : (
            <div
              className="relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowDropdown(!showDropdown);
                }}
                className="bg-blue-500 text-white px-4 py-2 rounded"
              >
                👤 Profile
              </button>

              {showDropdown && (
                <div className="absolute right-0 mt-2 w-40 bg-white shadow rounded">

                  <button
                    onClick={() => {
                      setShowDropdown(false);
                      navigate("/profile");
                    }}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    My Account
                  </button>

                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    Logout
                  </button>

                </div>
              )}
            </div>
          )}
        </div>

        {/* Mobile */}
        <button
          className="md:hidden"
          onClick={() => setMobileNav(!mobileNav)}
        >
          <FaGripLines />
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileNav && (
        <div className="bg-blue-500 text-white p-4 flex flex-col gap-4">
          {links.map((item, i) => (
            <Link key={i} to={item.path}>
              {item.title}
            </Link>
          ))}

          {!token ? (
            <>
              <Link to="/login">Login</Link>
              <Link to="/signup">Signup</Link>
            </>
          ) : (
            <>
              <Link to="/profile">My Account</Link>
              <button onClick={handleLogout}>Logout</button>
            </>
          )}
        </div>
      )}
    </>
  );
};

export default Navbar;