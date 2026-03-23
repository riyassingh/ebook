import React from 'react';

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center sticky top-0 z-50">
      <h1 className="text-xl font-bold text-indigo-600">📚 eBook Admin</h1>
      <div className="space-x-4">
        <button className="text-sm px-3 py-1.5 rounded bg-indigo-600 text-white hover:bg-indigo-700">
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
