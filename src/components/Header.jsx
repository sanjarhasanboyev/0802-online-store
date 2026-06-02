import React from "react";
import { Search, User, ShoppingBag, Link } from "lucide-react";
import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <header className="flex items-center justify-between px-8 py-4 bg-white shadow-sm">
      {/* Logo qismi */}
      <div className="text-2xl font-bold tracking-tight">
        3legant<span className="text-gray-400">.</span>
      </div>

      {/* Navigatsiya menyusi */}
      <nav className="flex gap-8 text-gray-600 font-medium">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `transition ${isActive ? "text-black" : "hover:text-black"}`
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/shop"
          className={({ isActive }) =>
            `transition ${isActive ? "text-black" : "hover:text-black"}`
          }
        >
          Shop
        </NavLink>
        <NavLink
          to="/product"
          className={({ isActive }) =>
            `transition ${isActive ? "text-black" : "hover:text-black"}`
          }
        >
          Product
        </NavLink>
        <NavLink
          to="/contact"
          className={({ isActive }) =>
            `transition ${isActive ? "text-black" : "hover:text-black"}`
          }
        >
          Contact Us
        </NavLink>
      </nav>

      {/* Ikonkalar qismi */}
      <div className="flex items-center gap-4 text-gray-700">
        <button className="hover:text-black">
          <Search size={24} />
        </button>
        <button className="hover:text-black">
          <User size={24} />
        </button>
        <button className="relative hover:text-black">
          <ShoppingBag size={24} />
          {/* Savatdagi mahsulotlar soni */}
          <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">
            2
          </span>
        </button>
      </div>
    </header>
  );
};

export default Header;
