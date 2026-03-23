import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const { pathname } = useLocation();

  const linkClasses = (path) =>
    `block px-4 py-2 rounded hover:bg-indigo-100 ${
      pathname === path ? 'bg-indigo-100 font-semibold' : ''
    }`;

  return (
    <aside className="w-60 bg-gray-50 h-screen p-4 border-r hidden md:block">
      <nav className="space-y-2">
        <Link to="/dashboard" className={linkClasses('/dashboard')}>📊 Dashboard</Link>
        <Link to="/upload" className={linkClasses('/upload')}>📤 Upload Book</Link>
        <Link to="/users" className={linkClasses('/users')}>👥 Manage Users</Link>
        <Link to="/settings" className={linkClasses('/settings')}>⚙️ Settings</Link>
      </nav>
    </aside>
  );
};

export default Sidebar;
