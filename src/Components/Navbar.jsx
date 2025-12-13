import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navItems = [
    { title: "Home", link: "#" },
    { title: "About", link: "#about" },
    { title: "Services", link: "#services" },

    // ✅ OPTION 2: Google search with specific books
    {
      title: "Booklist",
      link:
        "https://www.google.com/search?q=Atomic+Habits+Deep+Work+The+Alchemist+Think+and+Grow+Rich",
      external: true,
    },

    { title: "Contact", link: "#contact" },
  ];

  return (
    <nav className="bg-gradient-to-r from-purple-600 via-purple-500 to-blue-600 p-4 fixed w-full top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center">
            <span className="text-white font-bold text-2xl tracking-wider hover:text-purple-200 transition-all duration-300">
              LiBrArY WaLlAh
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item, index) => (
              <a
                key={index}
                href={item.link}
                target={item.external ? "_blank" : "_self"}
                rel={item.external ? "noopener noreferrer" : ""}
                className="text-white hover:text-purple-200 transition duration-300 ease-in-out text-lg relative group"
              >
                {item.title}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="text-white focus:outline-none focus:ring-2 focus:ring-white rounded-lg p-2"
            >
              {isOpen ? (
                <FaTimes className="h-6 w-6" />
              ) : (
                <FaBars className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isOpen && (
          <div className="md:hidden backdrop-blur-lg bg-purple-600/90 rounded-lg mt-4 shadow-xl">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navItems.map((item, index) => (
                <a
                  key={index}
                  href={item.link}
                  target={item.external ? "_blank" : "_self"}
                  rel={item.external ? "noopener noreferrer" : ""}
                  className="text-white block px-3 py-2 rounded-md text-base font-medium hover:bg-white/10 transition duration-300 ease-in-out"
                >
                  {item.title}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
