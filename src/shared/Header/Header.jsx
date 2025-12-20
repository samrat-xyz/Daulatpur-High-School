import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router";

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative w-full h-screen">
      {/* Banner Image */}
      <img
        src="https://static.vecteezy.com/system/resources/previews/027/722/651/non_2x/illustration-school-lesson-teacher-in-class-with-students-stylized-banner-on-the-theme-of-education-back-to-school-generated-ai-photo.jpg"
        alt="Banner"
        className="w-full h-full object-cover"
      />

      <nav 
        className={`fixed top-0 left-0 w-full px-6 py-4 flex justify-between items-center transition-all duration-300 z-50 ${
          isScrolled 
            ? "bg-white shadow-lg" 
            : "bg-transparent"
        }`}
      >
        {/* Logo */}
        <div className="flex items-center gap-2">
          <p className={`font-bold text-2xl uppercase ${
            isScrolled ? "text-green-300" : "text-green-300"
          }`}>
            Daulatpur High School
          </p>
        </div>

        {/* Menu Links - Desktop */}
        <ul className="hidden md:flex items-center gap-6 uppercase">
          <li className={`hover:text-green-400 font-semibold cursor-pointer ${
            isScrolled ? "text-gray-700" : "text-white"
          }`}>
            <Link to='/'>Home</Link>
          </li>
          <li className={`hover:text-green-400 font-semibold cursor-pointer ${
            isScrolled ? "text-gray-700" : "text-white"
          }`}>
            <Link to='/about'>About</Link>
          </li>
          <li className={`hover:text-green-400 font-semibold cursor-pointer ${
            isScrolled ? "text-gray-700" : "text-white"
          }`}>
            <Link to='/teachers'>Teachers</Link>
          </li>
          <li className={`hover:text-green-400 font-semibold cursor-pointer ${
            isScrolled ? "text-gray-700" : "text-white"
          }`}>
            <Link to='/contact'>Contact</Link>
          </li>
          <li className={`hover:text-green-400 font-semibold cursor-pointer ${
            isScrolled ? "text-gray-700" : "text-white"
          }`}>
            <Link to='/gallery'>Gallery</Link>
          </li>
        </ul>


        {/* Hamburger - Mobile */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`focus:outline-none transition-transform duration-300 ${
              isScrolled ? "text-gray-800" : "text-white"
            }`}
          >
            {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="fixed top-16 left-0 w-full bg-white shadow-lg flex flex-col items-center gap-4 py-4 md:hidden transition-all duration-300 z-40">
          <li className="list-none hover:text-green-400 cursor-pointer text-gray-800 py-2">
            Home
          </li>
          <li className="list-none hover:text-green-400 cursor-pointer text-gray-800 py-2">
            About
          </li>
          <li className="list-none hover:text-green-400 cursor-pointer text-gray-800 py-2">
            Teachers
          </li>
          <li className="list-none hover:text-green-400 cursor-pointer text-gray-800 py-2">
            Contact
          </li>
          <li className="list-none hover:text-green-400 cursor-pointer text-gray-800 py-2">
            Gallery
          </li>
        </div>
      )}
    </div>
  );
}

export default Header;