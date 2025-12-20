import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { NavLink } from "react-router";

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

  const getNavLinkClass = (isActive) => {
    const baseClass = "font-semibold cursor-pointer transition-colors duration-300";
    const activeClass = "text-green-600";
    const inactiveClass = isScrolled ? "text-gray-700 hover:text-green-600" : "text-gray-700 hover:text-green-400";
    
    return `${baseClass} ${isActive ? activeClass : inactiveClass}`;
  };

  return (
    <div className="relative w-full h-[96vh]">
      {/* Banner Image */}
      <img
        src="https://i.ibb.co/20zv30CQ/41702f03-5fef-45ad-8cca-83608fb0095f.jpg"
        alt="Banner"
        className="w-full h-full object-cover"
      />

      <nav 
        className={`fixed top-0 bg-white left-0 w-full px-6 py-4 flex justify-between items-center transition-all duration-300 z-50 ${
          isScrolled 
            ? " shadow-lg" 
            : "bg-transparent"
        }`}
      >
        {/* Logo */}
        <div className="flex items-center gap-2">
          <NavLink to="/" className={`font-bold text-2xl uppercase ${
            isScrolled ? "text-green-600" : "text-green-600"
          }`}>
            Daulatpur High School
          </NavLink>
        </div>

        {/* Menu Links - Desktop */}
        <ul className="hidden md:flex items-center gap-6 uppercase">
          <li>
            <NavLink 
              to="/" 
              end
              className={({ isActive }) => getNavLinkClass(isActive)}
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/about" 
              className={({ isActive }) => getNavLinkClass(isActive)}
            >
              About
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/teachers" 
              className={({ isActive }) => getNavLinkClass(isActive)}
            >
              Teachers
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/contact" 
              className={({ isActive }) => getNavLinkClass(isActive)}
            >
              Contact
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/gallery" 
              className={({ isActive }) => getNavLinkClass(isActive)}
            >
              Gallery
            </NavLink>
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
            {isOpen ? <X className="w-8 h-8 text-gray-700" /> : <Menu className="w-8 h-8 text-gray-700" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="fixed top-20 left-0 w-full bg-white shadow-lg flex flex-col items-center gap-4 py-4 md:hidden transition-all duration-300 z-40">
          <NavLink 
            to="/" 
            end
            onClick={() => setIsOpen(false)}
            className={({ isActive }) => 
              `list-none py-2 px-4 rounded-lg transition-all duration-300 ${
                isActive 
                  ? 'bg-green-600 text-white font-bold' 
                  : 'text-gray-800 hover:text-green-600 hover:bg-green-50'
              }`
            }
          >
            Home
          </NavLink>
          <NavLink 
            to="/about" 
            onClick={() => setIsOpen(false)}
            className={({ isActive }) => 
              `list-none py-2 px-4 rounded-lg transition-all duration-300 ${
                isActive 
                  ? 'bg-green-600 text-white font-bold' 
                  : 'text-gray-800 hover:text-green-600 hover:bg-green-50'
              }`
            }
          >
            About
          </NavLink>
          <NavLink 
            to="/teachers" 
            onClick={() => setIsOpen(false)}
            className={({ isActive }) => 
              `list-none py-2 px-4 rounded-lg transition-all duration-300 ${
                isActive 
                  ? 'bg-green-600 text-white font-bold' 
                  : 'text-gray-800 hover:text-green-600 hover:bg-green-50'
              }`
            }
          >
            Teachers
          </NavLink>
          <NavLink 
            to="/contact" 
            onClick={() => setIsOpen(false)}
            className={({ isActive }) => 
              `list-none py-2 px-4 rounded-lg transition-all duration-300 ${
                isActive 
                  ? 'bg-green-600 text-white font-bold' 
                  : 'text-gray-800 hover:text-green-600 hover:bg-green-50'
              }`
            }
          >
            Contact
          </NavLink>
          <NavLink 
            to="/gallery" 
            onClick={() => setIsOpen(false)}
            className={({ isActive }) => 
              `list-none py-2 px-4 rounded-lg transition-all duration-300 ${
                isActive 
                  ? 'bg-green-600 text-white font-bold' 
                  : 'text-gray-800 hover:text-green-600 hover:bg-green-50'
              }`
            }
          >
            Gallery
          </NavLink>
        </div>
      )}
    </div>
  );
}

export default Header;