import React from "react";
import { Routes, Route } from "react-router-dom";
import Search from "./pages/Search";

import Home from "./pages/Home";
import AllBooks from "./pages/AllBooks";
import BookDetails from "./pages/BookDetails";  // ✅ Import BookDetails
import LogIn from "./pages/Login";
import SignUp from "./pages/SignUp";
import Cart from "./pages/Cart";
import Categories from "./pages/Categories";
import Profile from "./pages/Profile";
import Blogs from "./components/Blogs/Blogs";
import BlogDetail from "./components/BlogDetail/BlogDetail";

import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/all-books" element={<AllBooks />} />
        <Route path="/books/:id" element={<BookDetails />} /> 
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<LogIn />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/search" element={<Search />} />

        <Route path="/profile" element={<Profile />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/blogs/:id" element={<BlogDetail />} />
            <Route path="/profile" element={<Profile />} />

      </Routes>

      <Footer />
    </>
  );
}

export default App;
