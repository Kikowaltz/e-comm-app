import React from 'react';
import { Outlet, Link } from 'react-router-dom'; // Make sure Outlet is imported

export default function TopNav() {
  return (
    <>
      {/* Your top bar navigation wrapper */}
        <div className="w-full bg-gray-200 px-12 py-1.5 flex items-center justify-between">
            <div className="flex items-center">
            {/* Logo element here */}
            </div>

            {/* Updated links to use React Router Link instead of <a> tags */}
            <nav className="flex items-center space-x-3 text-[9px] sm:text-[12px] font-medium text-black">
                <Link to="/" className="hover:text-gray-600">Go To Store</Link>
                    <span className="text-gray-400">|</span>
                <Link to="/about" className="hover:text-gray-600">About Us</Link>
                    <span className="text-gray-400">|</span>
                <Link to="/contact" className="hover:text-gray-600">Contact Us</Link> 
            </nav>
        </div>

      {/* 🌟 CRITICAL: This renders your child components (Login / Register) underneath the header */}
      <Outlet />
    </>
  );
}
