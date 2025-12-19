import React, { useState } from "react";
import { Search, Menu, X } from "lucide-react";

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative w-full h-screen">
      {/* Banner Image */}
      <img
        src="https://i.ibb.co/d00Jtngg/main-slider-1-2.jpg"
        alt="Banner"
        className="w-full h-full object-cover"
      />

      {/* Navigation */}
      <nav className="absolute top-0 left-0 w-full px-6 py-4 flex justify-between items-center bg-transparent mt-8">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <p className="text-white font-bold text-2xl">Daulatpur High School</p>
        </div>

        {/* Menu Links - Desktop */}
        <ul className="hidden md:flex items-center gap-6 text-white">
          <li className="hover:text-green-400 font-semibold cursor-pointer">Home</li>
          <li className="hover:text-green-400 font-semibold cursor-pointer">About</li>
          <li className="hover:text-green-400 font-semibold cursor-pointer">Teachers</li>
          <li className="hover:text-green-400 font-semibold cursor-pointer">Contact</li>
        </ul>

        {/* Right Side - Desktop */}
        <div className="hidden md:flex items-center gap-4">
          {/* Search Input */}
          <div className="relative ">
            <input
              type="text"
              placeholder="Search..."
              className="pl-10 pr-4 py-2 rounded-full outline focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            <Search className="w-5 h-5 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        {/* Hamburger - Mobile */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white focus:outline-none transition-transform duration-300"
          >
            {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
          </button>
        </div>
      </nav>

        
      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-20 left-0 w-full  flex flex-col items-center gap-4 py-4 text-white md:hidden transition-all duration-300">
          <li className="list-none hover:text-green-400 cursor-pointer">Home</li>
          <li className="list-none hover:text-green-400 cursor-pointer">About</li>
          <li className="list-none hover:text-green-400 cursor-pointer">Teachers</li>
          <li className="list-none hover:text-green-400 cursor-pointer">Contact</li>
          
          
        </div>
      )}
      
    </div>
  );
}

export default Header;