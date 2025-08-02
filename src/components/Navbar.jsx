import React, { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";


const Navbar = ({ cartCount, onCartClick }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full bg-[#e7e0d3] shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Left links */}
        <div className="hidden md:flex items-center gap-6">
          <a
            href="/"
            className="text-base font-semibold text-brown-800 hover:text-[#a67c52]"
          >
            MENU
          </a>
          <a
            href="/"
            className="text-base font-semibold text-brown-800 hover:text-[#a67c52]"
          >
            FOOD
          </a>
          <a
            href="/"
            className="text-base font-semibold text-brown-800 hover:text-[#a67c52]"
          >
            HISTORY
          </a>
        </div>

        {/* Logo */}
        <a href="/">
          <img
            src="./logo.png"
            alt="logo"
            className="h-12 w-12 object-contain"
          />
        </a>

        {/* Right links */}
        <div className="hidden md:flex items-center gap-6">
          <a
            href="/"
            className="text-base font-semibold text-brown-800 hover:text-[#a67c52]"
          >
            ACCOUNT
          </a>
          <a
            href="/"
            className="text-base font-semibold text-brown-800 hover:text-[#a67c52]"
          >
            BLOG
          </a>
          <button
            onClick={onCartClick}
            className="text-base font-semibold text-brown-800 hover:text-[#a67c52] transition-colors"
          >
            CART ({cartCount})
          </button>
        </div>

        {/* Hamburger icon */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-brown-800 text-2xl focus:outline-none"
        >
          <GiHamburgerMenu />
        </button>
      </nav>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-[#e7e0d3] px-4 pb-4 space-y-2">
          <a
            href="/"
            className="block text-base font-semibold text-brown-800 hover:text-[#a67c52]"
          >
            MENU
          </a>
          <a
            href="/"
            className="block text-base font-semibold text-brown-800 hover:text-[#a67c52]"
          >
            FOOD
          </a>
          <a
            href="/"
            className="block text-base font-semibold text-brown-800 hover:text-[#a67c52]"
          >
            HISTORY
          </a>
          <a
            href="/"
            className="block text-base font-semibold text-brown-800 hover:text-[#a67c52]"
          >
            ACCOUNT
          </a>
          <a
            href="/"
            className="block text-base font-semibold text-brown-800 hover:text-[#a67c52]"
          >
            BLOG
          </a>
          <button
            onClick={onCartClick}
            className="block text-base font-semibold text-brown-800 hover:text-[#a67c52]"
          >
            CART ({cartCount})
          </button>
        </div>
      )}
    </header>
  );
};

export default Navbar;
