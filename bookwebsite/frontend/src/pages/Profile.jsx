import React, { useState } from 'react';

const Profile = () => {
  const [booksPurchased, setBooksPurchased] = useState(5); // Example state for books purchased
  const [streak, setStreak] = useState(10); // Example state for streak

  return (
    <div className="p-6 text-center">
      <h2 className="text-3xl font-bold mb-6">Dashboard</h2>
      <div className="flex justify-center gap-6">
        <div className="bg-white p-6 rounded-lg shadow-lg w-60 hover:shadow-xl transition-shadow duration-300">
          <h3 className="text-xl font-semibold mb-4">Books Purchased</h3>
          <p className="text-gray-700">{booksPurchased} books</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-lg w-60 hover:shadow-xl transition-shadow duration-300">
          <h3 className="text-xl font-semibold mb-4">Monthly Streak</h3>
          <p className="text-gray-700">{streak} days</p>
        </div>
      </div>
    </div>
  );
};

export default Profile;
