import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import image1 from '../images/nike.svg.webp';
import image2 from '../images/adidas.svg.webp';
import image3 from '../images/jumpman.svg.webp';
import image4 from '../images/anta.svg.webp';
import image5 from '../images/li-ning.svg.webp';
import { useAuth } from '../context/AuthContext';


export default function TopNavHome() {
  const logos = [image1, image2, image3, image4, image5];
  const { user } = useAuth();
  const location = useLocation();
  
  const isContactPage = location.pathname === '/contact';
  const isAboutPage = location.pathname === '/about';

  return (
    <>
      {/* Your top bar navigation wrapper */}
      <div className="w-full bg-gray-100 px-10 sm:px-12 py-1 flex items-center justify-between select-none sticky top-0 z-10">
        
        {/* 3D Carousel Container */}
        <div className="flex items-center justify-center h-8 w-48 [perspective:400px] overflow-hidden mr-4">
          <div className="relative w-full h-full [transform-style:preserve-3d] animate-rotate-carousel">
            {logos.map((logo, index) => {
              // Calculate the degree offset for exactly 5 items (360 / 5 = 72)
              const degrees = index * 72;
              return (
                <div
                  key={`logo-${index}`}
                  className="absolute inset-0 flex items-center justify-center [backface-visibility:hidden]"
                  style={{
                    // Rotates each logo to its pie slice and pushes it outward in 3D space
                    transform: `rotateY(${degrees}deg) translateZ(80px)`,
                  }}
                >
                  <img 
                    src={logo} 
                    alt="Logo" 
                    className="h-4 w-auto object-contain"
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Links block */}
        <nav className="flex items-center justify-between space-x-1 sm:space-x-3 text-[9px] sm:text-[11px] font-semibold text-black">
          {(isContactPage || isAboutPage) && (
           <><Link to="/" className="hover:text-gray-600">Home</Link><span className="text-gray-400">|</span></>
              )}
          <Link to="/about" className="hover:text-gray-600">About Us</Link>
              <span className="text-gray-400">|</span>
          <Link to="/contact" className="hover:text-gray-600">Contact Us</Link> 
        </nav>
      </div>

      <Outlet />
    </>
  );
}
