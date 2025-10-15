import React, { useContext, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ShoppingCart, Search } from "lucide-react";
import { VscAccount } from "react-icons/vsc";
import { ShopContext } from "../context/ShopContext";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartCount] = useState(3);
  const {setShowSearch} = useContext(ShopContext);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Collection", path: "/collection" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="flex items-center justify-between px-6 py-4 font-medium relative">
      {/* Logo */}
      <Link to="/" className="text-2xl font-bold text-gray-800">
        Veloria
      </Link>

      {/* Desktop Menu */}
      <ul className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <li key={link.name}>
            <NavLink
              to={link.path}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 ${
                  isActive
                    ? "text-orange-600 border-b-2 border-orange-600"
                    : "text-gray-700"
                }`
              }
            >
              <p>{link.name}</p>
            </NavLink>
          </li>
        ))}
      </ul>

      {/* Icons + Buttons */}
      <div className="flex items-center gap-5">
        {/* Search Icon */}
        <button onClick={() => setShowSearch(true)} className="p-2 rounded-full hover:bg-gray-100 text-gray-700 hover:text-orange-600">
          <Search size={22} />
        </button>

        {/* Cart */}
        <div className="relative">
          <button className="p-2 rounded-full hover:bg-gray-100 text-gray-700 hover:text-orange-600 flex items-center transition">
            <ShoppingCart size={22} />
            <span className="ml-1">Cart</span>
          </button>
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-2 bg-orange-500 text-white text-xs px-1.5 py-0.5 rounded-full">
              {cartCount}
            </span>
          )}
        </div>

        {/* Account */}
        <div className="text-xl rounded-full hover:text-orange-600 group relative">
          <VscAccount />
          <div className="hidden group-hover:flex absolute right-0 top-10 flex-col gap-2 w-36 py-3 px-5 bg-slate-100 text-gray-500 rounded">
            <p className="cursor-pointer hover:text-black">My Profile</p>
            <p className="cursor-pointer hover:text-black">Orders</p>
            <p className="cursor-pointer hover:text-black">Logout</p>
          </div>
        </div>
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="md:hidden text-gray-700"
      >
        {menuOpen ? <X size={26} /> : <Menu size={26} />}
      </button>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="absolute top-16 left-0 w-full bg-white shadow-md p-5 flex flex-col gap-5 md:hidden z-20">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `block text-lg ${
                  isActive ? "text-orange-600" : "text-gray-800"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

          {/* Mobile Login */}
          <button className="bg-orange-500 text-white px-5 py-2 rounded-full hover:bg-orange-600">
            Login
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
