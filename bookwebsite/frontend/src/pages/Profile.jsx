import React, { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

const Profile = () => {
  const [booksPurchased] = useState(5);
  const [streak] = useState(10);

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  // 🔐 Protect route
  if (!token) {
    return <Navigate to="/login" />;
  }

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="p-6 text-center">
      <h2 className="text-3xl font-bold mb-6">Dashboard</h2>

      <div className="flex justify-center gap-6">
        <div className="bg-white p-6 rounded-lg shadow w-60">
          <h3 className="text-xl font-semibold mb-4">Books Purchased</h3>
          <p>{booksPurchased} books</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow w-60">
          <h3 className="text-xl font-semibold mb-4">Monthly Streak</h3>
          <p>{streak} days</p>
        </div>
      </div>

      <button
        onClick={handleLogout}
        className="mt-6 bg-red-500 text-white px-4 py-2 rounded"
      >
        Logout
      </button>
    </div>
  );
};

export default Profile;