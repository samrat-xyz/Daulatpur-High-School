import React, { useContext, useState, useEffect } from "react";
import {
  User,
  Settings,
  LogOut,
  Home,
  Users,
  Phone,
  Images,
} from "lucide-react";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../../context/AuthContext.";

function Navbar() {
  const { user, login, logout } = useContext(AuthContext);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Optional: Add shadow on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { path: "/", label: "HOME"},
    { path: "/about", label: "ABOUT" },
    { path: "/teachers", label: "TEACHERS" },
    { path: "/contact", label: "CONTACT"  },
    { path: "/gallery", label: "GALLERY"  },
  ];

  const handleLogin = () => {
    console.log("Login clicked");
    if (login) login();
  };

  const handleLogout = () => {
    console.log("Logout clicked");
    if (logout) logout();
  };

  return (
    <>
      {/* Add padding-top to the main content to avoid content hiding under fixed navbar */}
      <style>
        {`
          body {
            padding-top: 76px; /* Adjust based on your navbar height */
          }
          @media (max-width: 1023px) {
            body {
              padding-top: 76px;
            }
          }
        `}
      </style>

      <nav className={`navbar bg-base-100 px-4 py-3 fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'shadow-lg' : 'shadow-sm'}`}>
        {/* Left side - Hamburger Menu & Logo */}
        <div className="flex-1 flex items-center gap-4">
          {/* Hamburger Menu Button - Mobile Only */}
          <div className="lg:hidden">
            <button
              className="btn btn-ghost btn-circle"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 512 512"
                >
                  <polygon points="400 145.49 366.51 112 256 222.51 145.49 112 112 145.49 222.51 256 112 366.51 145.49 400 256 289.49 366.51 400 400 366.51 289.49 256 400 145.49" />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 512 512"
                >
                  <path d="M64,384H448V341.33H64Zm0-106.67H448V234.67H64ZM64,128v42.67H448V128Z" />
                </svg>
              )}
            </button>
          </div>

          {/* Logo */}
          <NavLink to="/" className="text-lg md:text-3xl font-bold text-green-600">
            দৌলতপুর উচ্চ বিদ্যালয়
          </NavLink>
        </div>

        {/* Center - Desktop Menu Links with Icons */}
        <div className="hidden lg:flex">
          <ul className="menu menu-horizontal gap-2 text-[16px]">
            {navItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === "/"}
                  className={({ isActive }) =>
                    `flex items-center gap-2 ${
                      isActive ? "active font-semibold text-green-700" : ""
                    }`
                  }
                >
                  
                  <span>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Right side - Auth & User Controls */}
        <div className="flex-none gap-4">
          {/* Login/Signup buttons when logged out */}
          {!user ? (
            <div className="flex items-center gap-2">
              <Link to=''><button
                onClick={handleLogin}
                className="btn btn-outline btn-primary btn-md"
              >
                Login
              </button></Link>
              <Link to='/signup'><button className="btn btn-primary btn-md">Sign Up</button></Link>
            </div>
          ) : (
            <>
              {/* User Profile Dropdown */}
              <div className="dropdown dropdown-end">
                <div
                  tabIndex={0}
                  role="button"
                  className="btn btn-ghost btn-circle avatar"
                >
                  <div className="w-10 rounded-full ring ring-primary ring-offset-2 ring-offset-base-100">
                    <img
                      alt="User Profile"
                      src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                    />
                  </div>
                </div>
                <ul
                  tabIndex={0}
                  className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow"
                >
                  <li className="p-2 border-b">
                    <div className="flex items-center gap-3">
                      <div className="avatar">
                        <div className="w-10 rounded-full">
                          <img
                            src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                            alt="User"
                          />
                        </div>
                      </div>
                      <div>
                        <p className="font-bold">
                          {user.name || user.email || "John Doe"}
                        </p>
                        <p className="text-xs text-gray-500">
                          {user.role || "Student"}
                        </p>
                      </div>
                    </div>
                  </li>
                  <li>
                    <NavLink to="/profile" className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      Profile
                      <span className="badge badge-success badge-xs">New</span>
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/dashboard"
                      className="flex items-center gap-2"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                        />
                      </svg>
                      Dashboard
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="/settings" className="flex items-center gap-2">
                      <Settings className="w-4 h-4" />
                      Settings
                    </NavLink>
                  </li>
                  <li className="divider my-1"></li>
                  <li>
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-2 text-error"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </li>
                </ul>
              </div>
            </>
          )}
        </div>

        {/* Mobile Menu - Fixed positioned dropdown */}
        {isMenuOpen && (
          <div className="fixed top-[76px] left-0 right-0 bg-base-100 shadow-lg border-t z-40 h-[calc(100vh-76px)]">
            <div className="flex justify-center h-full overflow-y-auto">
              <ul className="menu p-4 w-full max-w-md">
                {navItems.map((item) => (
                  <li key={item.path}>
                    <NavLink
                      to={item.path}
                      end={item.path === "/"}
                      onClick={() => setIsMenuOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center gap-3 py-3 rounded-lg justify-center ${
                          isActive ? "active bg-green-50 text-green-700" : ""
                        }`
                      }
                    >
                      
                      <span>{item.label}</span>
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}

export default Navbar;